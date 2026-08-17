const express = require('express');
const router = express.Router();
const Order = require('../models/Order');
const Cart = require('../models/Cart');
const Product = require('../models/Product');
const { verifyToken, verifyAdmin } = require('../middleware/auth');

// @route   POST /api/orders/create
// @desc    Tạo đơn hàng từ giỏ hàng
// @access  Private
router.post('/create', verifyToken, async (req, res) => {
    try {
        const { shippingAddress, paymentMethod } = req.body;

        if (!shippingAddress || !paymentMethod) {
            return res.status(400).json({ message: 'Vui lòng nhập địa chỉ và phương thức thanh toán' });
        }

        const cart = await Cart.findOne({ userId: req.user.user.id }).populate('items.productId');

        if (!cart || cart.items.length === 0) {
            return res.status(400).json({ message: 'Giỏ hàng trống' });
        }

        // Tạo đơn hàng
        const order = new Order({
            userId: req.user.user.id,
            items: cart.items.map(item => ({
                productId: item.productId._id,
                productName: item.productId.name,
                quantity: item.quantity,
                price: item.productId.price,
                size: item.size,
                color: item.color
            })),
            totalPrice: cart.totalPrice,
            shippingAddress,
            paymentMethod,
            status: 'pending'
        });

        await order.save();

        // Xóa giỏ hàng sau khi tạo đơn
        cart.items = [];
        cart.totalPrice = 0;
        await cart.save();

        res.status(201).json({ message: 'Tạo đơn hàng thành công', order });
    } catch (err) {
        console.error(err.message);
        res.status(500).json({ message: 'Lỗi Server' });
    }
});

// @route   GET /api/orders
// @desc    Lấy danh sách đơn hàng của người dùng
// @access  Private
router.get('/', verifyToken, async (req, res) => {
    try {
        const orders = await Order.find({ userId: req.user.user.id })
            .populate('items.productId')
            .sort({ createdAt: -1 });

        res.json(orders);
    } catch (err) {
        console.error(err.message);
        res.status(500).json({ message: 'Lỗi Server' });
    }
});

// @route   GET /api/orders/:id
// @desc    Lấy chi tiết đơn hàng
// @access  Private
router.get('/:id', verifyToken, async (req, res) => {
    try {
        const order = await Order.findById(req.params.id).populate('items.productId');

        if (!order) return res.status(404).json({ message: 'Đơn hàng không tìm thấy' });

        // Kiểm tra xem người dùng có quyền xem đơn này không
        if (order.userId.toString() !== req.user.user.id && req.user.user.role !== 'admin') {
            return res.status(403).json({ message: 'Bạn không có quyền xem đơn hàng này' });
        }

        res.json(order);
    } catch (err) {
        console.error(err.message);
        res.status(500).json({ message: 'Lỗi Server' });
    }
});

// @route   GET /api/orders/admin/all
// @desc    Lấy tất cả đơn hàng (Admin)
// @access  Private/Admin
router.get('/admin/all', verifyToken, verifyAdmin, async (req, res) => {
    try {
        const orders = await Order.find()
            .populate('userId', 'name email phone')
            .populate('items.productId', 'name price')
            .sort({ createdAt: -1 });

        const stats = {
            totalOrders: orders.length,
            totalRevenue: orders.reduce((sum, order) => sum + order.totalPrice, 0),
            pendingOrders: orders.filter(o => o.status === 'pending').length,
            shippedOrders: orders.filter(o => o.status === 'shipped').length,
            deliveredOrders: orders.filter(o => o.status === 'delivered').length
        };

        res.json({ orders, stats });
    } catch (err) {
        console.error(err.message);
        res.status(500).json({ message: 'Lỗi Server' });
    }
});

// @route   PUT /api/orders/:id/status
// @desc    Cập nhật trạng thái đơn hàng (Admin)
// @access  Private/Admin
router.put('/:id/status', verifyToken, verifyAdmin, async (req, res) => {
    try {
        const { status, paymentStatus } = req.body;

        let order = await Order.findById(req.params.id);
        if (!order) return res.status(404).json({ message: 'Đơn hàng không tìm thấy' });

        if (status) order.status = status;
        if (paymentStatus) order.paymentStatus = paymentStatus;
        order.updatedAt = new Date();

        await order.save();
        res.json({ message: 'Cập nhật trạng thái thành công', order });
    } catch (err) {
        console.error(err.message);
        res.status(500).json({ message: 'Lỗi Server' });
    }
});

// @route   DELETE /api/orders/:id
// @desc    Xóa đơn hàng (Admin)
// @access  Private/Admin
router.delete('/:id', verifyToken, verifyAdmin, async (req, res) => {
    try {
        const order = await Order.findByIdAndDelete(req.params.id);
        if (!order) return res.status(404).json({ message: 'Đơn hàng không tìm thấy' });

        res.json({ message: 'Xóa đơn hàng thành công' });
    } catch (err) {
        console.error(err.message);
        res.status(500).json({ message: 'Lỗi Server' });
    }
});

module.exports = router;

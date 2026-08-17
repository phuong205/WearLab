const express = require('express');
const router = express.Router();
const Cart = require('../models/Cart');
const Product = require('../models/Product');
const { verifyToken } = require('../middleware/auth');

// @route   GET /api/cart
// @desc    Lấy giỏ hàng của người dùng
// @access  Private
router.get('/', verifyToken, async (req, res) => {
    try {
        let cart = await Cart.findOne({ userId: req.user.user.id }).populate('items.productId');
        
        if (!cart) {
            cart = new Cart({ userId: req.user.user.id, items: [] });
            await cart.save();
        }

        res.json(cart);
    } catch (err) {
        console.error(err.message);
        res.status(500).json({ message: 'Lỗi Server' });
    }
});

// @route   POST /api/cart/add
// @desc    Thêm sản phẩm vào giỏ hàng
// @access  Private
router.post('/add', verifyToken, async (req, res) => {
    try {
        const { productId, quantity, size, color } = req.body;

        if (!productId || !quantity || !size || !color) {
            return res.status(400).json({ message: 'Vui lòng nhập đầy đủ thông tin' });
        }

        const product = await Product.findById(productId);
        if (!product) return res.status(404).json({ message: 'Sản phẩm không tìm thấy' });

        let cart = await Cart.findOne({ userId: req.user.user.id });

        if (!cart) {
            cart = new Cart({ userId: req.user.user.id, items: [] });
        }

        // Kiểm tra sản phẩm đã có trong giỏ chưa
        const existingItem = cart.items.find(
            item => item.productId.toString() === productId && item.size === size && item.color === color
        );

        if (existingItem) {
            existingItem.quantity += quantity;
        } else {
            cart.items.push({
                productId,
                quantity,
                size,
                color
            });
        }

        // Tính tổng giá
        let totalPrice = 0;
        for (let item of cart.items) {
            const prod = await Product.findById(item.productId);
            totalPrice += prod.price * item.quantity;
        }
        cart.totalPrice = totalPrice;

        await cart.save();
        res.json({ message: 'Thêm vào giỏ hàng thành công', cart });
    } catch (err) {
        console.error(err.message);
        res.status(500).json({ message: 'Lỗi Server' });
    }
});

// @route   PUT /api/cart/update/:itemId
// @desc    Cập nhật số lượng sản phẩm trong giỏ
// @access  Private
router.put('/update/:itemId', verifyToken, async (req, res) => {
    try {
        const { quantity } = req.body;

        if (!quantity || quantity < 1) {
            return res.status(400).json({ message: 'Số lượng không hợp lệ' });
        }

        let cart = await Cart.findOne({ userId: req.user.user.id });
        if (!cart) return res.status(404).json({ message: 'Giỏ hàng không tìm thấy' });

        const item = cart.items.id(req.params.itemId);
        if (!item) return res.status(404).json({ message: 'Sản phẩm không có trong giỏ' });

        item.quantity = quantity;

        // Tính lại tổng giá
        let totalPrice = 0;
        for (let itm of cart.items) {
            const prod = await Product.findById(itm.productId);
            totalPrice += prod.price * itm.quantity;
        }
        cart.totalPrice = totalPrice;

        await cart.save();
        res.json({ message: 'Cập nhật thành công', cart });
    } catch (err) {
        console.error(err.message);
        res.status(500).json({ message: 'Lỗi Server' });
    }
});

// @route   DELETE /api/cart/remove/:itemId
// @desc    Xóa sản phẩm khỏi giỏ hàng
// @access  Private
router.delete('/remove/:itemId', verifyToken, async (req, res) => {
    try {
        let cart = await Cart.findOne({ userId: req.user.user.id });
        if (!cart) return res.status(404).json({ message: 'Giỏ hàng không tìm thấy' });

        cart.items = cart.items.filter(item => item._id.toString() !== req.params.itemId);

        // Tính lại tổng giá
        let totalPrice = 0;
        for (let item of cart.items) {
            const prod = await Product.findById(item.productId);
            totalPrice += prod.price * item.quantity;
        }
        cart.totalPrice = totalPrice;

        await cart.save();
        res.json({ message: 'Xóa khỏi giỏ hàng thành công', cart });
    } catch (err) {
        console.error(err.message);
        res.status(500).json({ message: 'Lỗi Server' });
    }
});

// @route   DELETE /api/cart/clear
// @desc    Xóa toàn bộ giỏ hàng
// @access  Private
router.delete('/clear', verifyToken, async (req, res) => {
    try {
        let cart = await Cart.findOne({ userId: req.user.user.id });
        if (!cart) return res.status(404).json({ message: 'Giỏ hàng không tìm thấy' });

        cart.items = [];
        cart.totalPrice = 0;
        await cart.save();

        res.json({ message: 'Xóa giỏ hàng thành công', cart });
    } catch (err) {
        console.error(err.message);
        res.status(500).json({ message: 'Lỗi Server' });
    }
});

module.exports = router;

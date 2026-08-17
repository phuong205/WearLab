const express = require('express');
const router = express.Router();
const Product = require('../models/Product');
const { verifyToken, verifyAdmin } = require('../middleware/auth');

// @route   GET /api/products
// @desc    Lấy danh sách tất cả sản phẩm
// @access  Public
router.get('/', async (req, res) => {
    try {
        const { category, search, page = 1, limit = 12 } = req.query;
        let filter = {};

        if (category) filter.category = category;
        if (search) filter.name = { $regex: search, $options: 'i' };

        const products = await Product.find(filter)
            .limit(limit * 1)
            .skip((page - 1) * limit)
            .sort({ createdAt: -1 });

        const total = await Product.countDocuments(filter);

        res.json({
            products,
            total,
            totalPages: Math.ceil(total / limit),
            currentPage: page
        });
    } catch (err) {
        console.error(err.message);
        res.status(500).json({ message: 'Lỗi Server' });
    }
});

// @route   GET /api/products/:id
// @desc    Lấy chi tiết sản phẩm
// @access  Public
router.get('/:id', async (req, res) => {
    try {
        const product = await Product.findById(req.params.id);
        if (!product) return res.status(404).json({ message: 'Sản phẩm không tìm thấy' });
        res.json(product);
    } catch (err) {
        console.error(err.message);
        res.status(500).json({ message: 'Lỗi Server' });
    }
});

// @route   POST /api/products
// @desc    Tạo sản phẩm mới (Admin)
// @access  Private/Admin
router.post('/', verifyToken, verifyAdmin, async (req, res) => {
    try {
        const { name, description, price, image, category, size, color, stock } = req.body;

        if (!name || !description || !price || !image || !category || !size || !color) {
            return res.status(400).json({ message: 'Vui lòng nhập tất cả thông tin' });
        }

        const product = new Product({
            name,
            description,
            price,
            image,
            category,
            size,
            color,
            stock: stock || 0
        });

        await product.save();
        res.status(201).json({ message: 'Tạo sản phẩm thành công', product });
    } catch (err) {
        console.error(err.message);
        res.status(500).json({ message: 'Lỗi Server' });
    }
});

// @route   PUT /api/products/:id
// @desc    Cập nhật sản phẩm (Admin)
// @access  Private/Admin
router.put('/:id', verifyToken, verifyAdmin, async (req, res) => {
    try {
        let product = await Product.findById(req.params.id);
        if (!product) return res.status(404).json({ message: 'Sản phẩm không tìm thấy' });

        const { name, description, price, image, category, size, color, stock } = req.body;

        if (name) product.name = name;
        if (description) product.description = description;
        if (price) product.price = price;
        if (image) product.image = image;
        if (category) product.category = category;
        if (size) product.size = size;
        if (color) product.color = color;
        if (stock !== undefined) product.stock = stock;

        await product.save();
        res.json({ message: 'Cập nhật sản phẩm thành công', product });
    } catch (err) {
        console.error(err.message);
        res.status(500).json({ message: 'Lỗi Server' });
    }
});

// @route   DELETE /api/products/:id
// @desc    Xóa sản phẩm (Admin)
// @access  Private/Admin
router.delete('/:id', verifyToken, verifyAdmin, async (req, res) => {
    try {
        const product = await Product.findByIdAndDelete(req.params.id);
        if (!product) return res.status(404).json({ message: 'Sản phẩm không tìm thấy' });
        res.json({ message: 'Xóa sản phẩm thành công' });
    } catch (err) {
        console.error(err.message);
        res.status(500).json({ message: 'Lỗi Server' });
    }
});

// @route   POST /api/products/:id/reviews
// @desc    Thêm đánh giá sản phẩm
// @access  Private
router.post('/:id/reviews', verifyToken, async (req, res) => {
    try {
        const { rating, comment } = req.body;
        const product = await Product.findById(req.params.id);

        if (!product) return res.status(404).json({ message: 'Sản phẩm không tìm thấy' });

        const review = {
            userId: req.user.user.id,
            userName: req.body.userName || 'Anonymous',
            rating,
            comment
        };

        product.reviews.push(review);

        // Cập nhật rating trung bình
        const avgRating = product.reviews.reduce((acc, r) => acc + r.rating, 0) / product.reviews.length;
        product.rating = avgRating;

        await product.save();
        res.json({ message: 'Thêm đánh giá thành công', product });
    } catch (err) {
        console.error(err.message);
        res.status(500).json({ message: 'Lỗi Server' });
    }
});

module.exports = router;

// routes/auth.js

const express = require('express');
const router = express.Router();
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const User = require('../models/User');
const { verifyToken, verifyAdmin } = require('../middleware/auth');

const JWT_SECRET = process.env.JWT_SECRET || 'your_secret_key';

// @route   POST /api/auth/register
// @desc    Đăng ký người dùng mới
// @access  Public
router.post('/register', async (req, res) => {
    const { name, email, password } = req.body;

    try {
        if (!name || !email || !password) {
            return res.status(400).json({ message: 'Vui lòng nhập tất cả thông tin' });
        }

        let user = await User.findOne({ email });

        if (user) {
            return res.status(400).json({ message: 'Email đã được đăng ký.' });
        }

        user = new User({
            name,
            email,
            password
        });

        const salt = await bcrypt.genSalt(10);
        user.password = await bcrypt.hash(password, salt);

        await user.save();

        const payload = {
            user: {
                id: user.id,
                role: user.role
            }
        };

        jwt.sign(
            payload,
            JWT_SECRET,
            { expiresIn: '7d' },
            (err, token) => {
                if (err) throw err;
                res.status(201).json({
                    token,
                    user: {
                        id: user.id,
                        name: user.name,
                        email: user.email,
                        role: user.role
                    },
                    message: 'Đăng ký thành công'
                });
            }
        );

    } catch (err) {
        console.error(err.message);
        res.status(500).json({ message: 'Lỗi Server' });
    }
});

// @route   POST /api/auth/login
// @desc    Đăng nhập người dùng
// @access  Public
router.post('/login', async (req, res) => {
    const { email, password } = req.body;

    try {
        if (!email || !password) {
            return res.status(400).json({ message: 'Vui lòng nhập email và mật khẩu' });
        }

        let user = await User.findOne({ email });

        if (!user) {
            return res.status(400).json({ message: 'Email hoặc mật khẩu không đúng.' });
        }

        const isMatch = await bcrypt.compare(password, user.password);

        if (!isMatch) {
            return res.status(400).json({ message: 'Email hoặc mật khẩu không đúng.' });
        }

        const payload = {
            user: {
                id: user.id,
                role: user.role
            }
        };

        jwt.sign(
            payload,
            JWT_SECRET,
            { expiresIn: '7d' },
            (err, token) => {
                if (err) throw err;
                res.json({
                    token,
                    user: {
                        id: user.id,
                        name: user.name,
                        email: user.email,
                        role: user.role
                    },
                    message: 'Đăng nhập thành công'
                });
            }
        );

    } catch (err) {
        console.error(err.message);
        res.status(500).json({ message: 'Lỗi Server' });
    }
});

// @route   GET /api/auth/profile
// @desc    Lấy thông tin người dùng hiện tại
// @access  Private
router.get('/profile', verifyToken, async (req, res) => {
    try {
        const user = await User.findById(req.user.user.id).select('-password');
        res.json(user);
    } catch (err) {
        console.error(err.message);
        res.status(500).json({ message: 'Lỗi Server' });
    }
});

// @route   PUT /api/auth/profile
// @desc    Cập nhật thông tin người dùng
// @access  Private
router.put('/profile', verifyToken, async (req, res) => {
    try {
        const { name, phone, address, city, postalCode } = req.body;
        let user = await User.findById(req.user.user.id);

        if (name) user.name = name;
        if (phone) user.phone = phone;
        if (address) user.address = address;
        if (city) user.city = city;
        if (postalCode) user.postalCode = postalCode;

        await user.save();
        const userData = user.toObject();
        delete userData.password;
        res.json({ message: 'Cập nhật thành công', user: userData });
    } catch (err) {
        console.error(err.message);
        res.status(500).json({ message: 'Lỗi Server' });
    }
});

// @route   GET /api/auth/admin/users
// @desc    Lấy danh sách người dùng cho admin
// @access  Private/Admin
router.get('/admin/users', verifyToken, verifyAdmin, async (req, res) => {
    try {
        const users = await User.find({}).select('-password').sort({ createdAt: -1 });
        res.json(users);
    } catch (err) {
        console.error(err.message);
        res.status(500).json({ message: 'Lỗi Server' });
    }
});

// @route   PUT /api/auth/admin/users/:id/role
// @desc    Cập nhật vai trò người dùng (Admin)
// @access  Private/Admin
router.put('/admin/users/:id/role', verifyToken, verifyAdmin, async (req, res) => {
    try {
        const { role } = req.body;
        if (!['user', 'admin'].includes(role)) {
            return res.status(400).json({ message: 'Vai trò không hợp lệ' });
        }

        const user = await User.findById(req.params.id);
        if (!user) return res.status(404).json({ message: 'Người dùng không tồn tại' });

        user.role = role;
        await user.save();

        res.json({ message: 'Cập nhật vai trò thành công', user: { ...user.toObject(), password: undefined } });
    } catch (err) {
        console.error(err.message);
        res.status(500).json({ message: 'Lỗi Server' });
    }
});

module.exports = router;
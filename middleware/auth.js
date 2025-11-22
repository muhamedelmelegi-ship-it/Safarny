const jwt = require('jsonwebtoken');
const User = require('../models/User');

exports.authMiddleware = async (req, res, next) => {
    try {
        const token = req.headers.authorization?.split(' ')[1];

        if (!token) {
            return res.status(401).json({ error: 'لا يوجد توكن' });
        }

        const decoded = jwt.verify(token, process.env.JWT_SECRET || 'your-jwt-secret');
        const user = await User.findById(decoded.id).select('-password');

        if (!user) {
            return res.status(404).json({ error: 'المستخدم غير موجود' });
        }

        req.user = user;
        next();
    } catch (error) {
        res.status(401).json({ error: 'توكن غير صالح' });
    }
};

exports.isAdmin = (req, res, next) => {
    if (req.user.role !== 'admin') {
        return res.status(403).json({ error: 'يتطلب صلاحيات المسؤول' });
    }
    next();
};

exports.isCompany = (req, res, next) => {
    if (req.user.role !== 'company' && req.user.role !== 'admin') {
        return res.status(403).json({ error: 'يتطلب صلاحيات الشركة' });
    }
    next();
};
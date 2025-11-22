const express = require('express');
const router = express.Router();
const Company = require('../models/Company');

// Get All Companies
router.get('/', async (req, res) => {
    try {
        const { search, page = 1, limit = 12 } = req.query;

        const query = { isActive: true };

        if (search) {
            query.$or = [
                { 'name.ar': { $regex: search, $options: 'i' } },
                { 'name.en': { $regex: search, $options: 'i' } }
            ];
        }

        const companies = await Company.find(query)
            .populate('trips')
            .limit(limit * 1)
            .skip((page - 1) * limit)
            .sort('-rating');

        const count = await Company.countDocuments(query);

        res.json({
            success: true,
            companies,
            totalPages: Math.ceil(count / limit),
            currentPage: page,
            total: count
        });
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});

// Get Single Company
router.get('/:id', async (req, res) => {
    try {
        const company = await Company.findById(req.params.id)
            .populate('trips')
            .populate('userId', 'name email');

        if (!company) {
            return res.status(404).json({ error: 'الشركة غير موجودة' });
        }

        res.json({ success: true, company });
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});

// Create Company
router.post('/', async (req, res) => {
    try {
        const company = await Company.create(req.body);
        res.status(201).json({ success: true, company });
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});

// Update Company
router.put('/:id', async (req, res) => {
    try {
        const company = await Company.findByIdAndUpdate(
            req.params.id,
            req.body,
            { new: true, runValidators: true }
        );

        if (!company) {
            return res.status(404).json({ error: 'الشركة غير موجودة' });
        }

        res.json({ success: true, company });
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});

module.exports = router;
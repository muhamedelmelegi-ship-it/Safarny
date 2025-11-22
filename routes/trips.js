const express = require('express');
const router = express.Router();
const Trip = require('../models/Trip');

// Get All Trips with Filters
router.get('/', async (req, res) => {
    try {
        const {
            governorate,
            city,
            minPrice,
            maxPrice,
            category,
            search,
            page = 1,
            limit = 12,
            sort = '-createdAt'
        } = req.query;

        const query = { isActive: true };

        if (governorate) query.governorate = governorate;
        if (city) query['city.ar'] = city;
        if (category) query.category = category;
        if (minPrice || maxPrice) {
            query.price = {};
            if (minPrice) query.price.$gte = Number(minPrice);
            if (maxPrice) query.price.$lte = Number(maxPrice);
        }
        if (search) {
            query.$or = [
                { 'title.ar': { $regex: search, $options: 'i' } },
                { 'title.en': { $regex: search, $options: 'i' } },
                { 'description.ar': { $regex: search, $options: 'i' } },
                { 'description.en': { $regex: search, $options: 'i' } }
            ];
        }

        const trips = await Trip.find(query)
            .populate('companyId', 'name rating reviewCount')
            .sort(sort)
            .limit(limit * 1)
            .skip((page - 1) * limit);

        const count = await Trip.countDocuments(query);

        res.json({
            success: true,
            trips,
            totalPages: Math.ceil(count / limit),
            currentPage: page,
            total: count
        });
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});

// Get Single Trip
router.get('/:id', async (req, res) => {
    try {
        const trip = await Trip.findById(req.params.id)
            .populate('companyId', 'name description phone email rating reviewCount');

        if (!trip) {
            return res.status(404).json({ error: 'الرحلة غير موجودة' });
        }

        res.json({ success: true, trip });
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});

// Create Trip
router.post('/', async (req, res) => {
    try {
        const trip = await Trip.create(req.body);
        res.status(201).json({ success: true, trip });
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});

// Update Trip
router.put('/:id', async (req, res) => {
    try {
        const updatedTrip = await Trip.findByIdAndUpdate(
            req.params.id,
            { ...req.body, updatedAt: Date.now() },
            { new: true }
        );

        if (!updatedTrip) {
            return res.status(404).json({ error: 'الرحلة غير موجودة' });
        }

        res.json({ success: true, trip: updatedTrip });
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});

// Delete Trip
router.delete('/:id', async (req, res) => {
    try {
        const trip = await Trip.findByIdAndDelete(req.params.id);

        if (!trip) {
            return res.status(404).json({ error: 'الرحلة غير موجودة' });
        }

        res.json({ success: true, message: 'تم حذف الرحلة بنجاح' });
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});

module.exports = router;
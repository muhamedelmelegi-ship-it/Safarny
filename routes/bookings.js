const express = require('express');
const router = express.Router();
const Booking = require('../models/Booking');
const Trip = require('../models/Trip');

// Create Booking
router.post('/', async (req, res) => {
    try {
        const {
            userId,
            tripId,
            selectedDate,
            numberOfTravelers,
            travelers,
            contactInfo,
            specialRequests
        } = req.body;

        const trip = await Trip.findById(tripId).populate('companyId');

        if (!trip) {
            return res.status(404).json({ error: 'الرحلة غير موجودة' });
        }

        // Check availability
        const dateSlot = trip.availableDates.find(d =>
            new Date(d.date).toISOString() === new Date(selectedDate).toISOString()
        );

        if (!dateSlot || dateSlot.availableSeats - dateSlot.bookedSeats < numberOfTravelers) {
            return res.status(400).json({ error: 'لا توجد مقاعد كافية متاحة' });
        }

        const totalPrice = trip.discountPrice
            ? trip.discountPrice * numberOfTravelers
            : trip.price * numberOfTravelers;

        const booking = await Booking.create({
            userId,
            tripId,
            companyId: trip.companyId._id,
            selectedDate,
            numberOfTravelers,
            travelers,
            totalPrice,
            currency: trip.currency,
            contactInfo,
            specialRequests
        });

        // Update trip availability
        dateSlot.bookedSeats += numberOfTravelers;
        await trip.save();

        res.status(201).json({ success: true, booking });
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});

// Get All Bookings for a User
router.get('/user/:userId', async (req, res) => {
    try {
        const bookings = await Booking.find({ userId: req.params.userId })
            .populate('tripId', 'title images price')
            .populate('companyId', 'name phone email')
            .sort('-createdAt');

        res.json({ success: true, bookings });
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});

// Get Single Booking
router.get('/:id', async (req, res) => {
    try {
        const booking = await Booking.findById(req.params.id)
            .populate('tripId')
            .populate('companyId')
            .populate('userId', 'name email phone');

        if (!booking) {
            return res.status(404).json({ error: 'الحجز غير موجود' });
        }

        res.json({ success: true, booking });
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});

// Update Booking Status
router.put('/:id/status', async (req, res) => {
    try {
        const { status } = req.body;

        const booking = await Booking.findByIdAndUpdate(
            req.params.id,
            { status, updatedAt: Date.now() },
            { new: true }
        );

        if (!booking) {
            return res.status(404).json({ error: 'الحجز غير موجود' });
        }

        res.json({ success: true, booking });
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});

// Cancel Booking
router.post('/:id/cancel', async (req, res) => {
    try {
        const { cancellationReason } = req.body;
        const booking = await Booking.findById(req.params.id);

        if (!booking) {
            return res.status(404).json({ error: 'الحجز غير موجود' });
        }

        if (booking.status === 'cancelled') {
            return res.status(400).json({ error: 'الحجز ملغي بالفعل' });
        }

        booking.status = 'cancelled';
        booking.cancellationReason = cancellationReason;
        booking.updatedAt = Date.now();
        await booking.save();

        // Update trip availability
        const trip = await Trip.findById(booking.tripId);
        const dateSlot = trip.availableDates.find(d =>
            new Date(d.date).toISOString() === new Date(booking.selectedDate).toISOString()
        );
        if (dateSlot) {
            dateSlot.bookedSeats -= booking.numberOfTravelers;
            await trip.save();
        }

        res.json({ success: true, booking });
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});

module.exports = router;
const mongoose = require('mongoose');

const bookingSchema = new mongoose.Schema({
    userId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
    tripId: { type: mongoose.Schema.Types.ObjectId, ref: 'Trip', required: true },
    companyId: { type: mongoose.Schema.Types.ObjectId, ref: 'Company', required: true },
    bookingNumber: { type: String, unique: true, },
    selectedDate: { type: Date, required: true },
    numberOfTravelers: { type: Number, required: true, min: 1 },
    travelers: [{
        name: { type: String, required: true },
        age: { type: Number, required: true },
        passportNumber: String,
        nationality: String
    }],
    totalPrice: { type: Number, required: true },
    currency: { type: String, default: 'EGP' },
    status: {
        type: String,
        enum: ['pending', 'confirmed', 'cancelled', 'completed', 'refunded'],
        default: 'pending'
    },
    paymentStatus: {
        type: String,
        enum: ['pending', 'paid', 'failed', 'refunded'],
        default: 'pending'
    },
    paymentMethod: { type: String },
    paymentId: { type: String },
    specialRequests: { type: String },
    contactInfo: {
        phone: { type: String, required: true },
        email: { type: String, required: true },
        emergencyContact: String
    },
    cancellationReason: String,
    refundAmount: Number,
    createdAt: { type: Date, default: Date.now },
    updatedAt: { type: Date, default: Date.now }
});

bookingSchema.pre('save', async function (next) {
    if (!this.bookingNumber) {
        this.bookingNumber = 'BK' + Date.now() + Math.random().toString(36).substr(2, 9).toUpperCase();
    }
    next();
});

module.exports = mongoose.model('Booking', bookingSchema);
const mongoose = require('mongoose');

const tripSchema = new mongoose.Schema({
    companyId: { type: mongoose.Schema.Types.ObjectId, ref: 'Company', required: true },
    title: {
        ar: { type: String, required: true },
        en: { type: String, required: true }
    },
    description: {
        ar: { type: String, required: true },
        en: { type: String, required: true }
    },
    governorate: { type: String, required: true },
    city: {
        ar: { type: String, required: true },
        en: { type: String, required: true }
    },
    duration: { type: Number, required: true },
    price: { type: Number, required: true },
    discountPrice: { type: Number },
    currency: { type: String, default: 'EGP' },
    maxParticipants: { type: Number, required: true },
    minParticipants: { type: Number, default: 1 },
    images: [{ type: String }],
    includes: {
        ar: [String],
        en: [String]
    },
    excludes: {
        ar: [String],
        en: [String]
    },
    availableDates: [{
        date: { type: Date, required: true },
        availableSeats: { type: Number, required: true },
        bookedSeats: { type: Number, default: 0 }
    }],
    itinerary: [{
        day: Number,
        title: { ar: String, en: String },
        description: { ar: String, en: String }
    }],
    rating: { type: Number, default: 0, min: 0, max: 5 },
    reviewCount: { type: Number, default: 0 },
    isActive: { type: Boolean, default: true },
    isFeatured: { type: Boolean, default: false },
    category: { type: String, enum: ['adventure', 'cultural', 'beach', 'desert', 'cruise', 'religious'], required: true },
    createdAt: { type: Date, default: Date.now },
    updatedAt: { type: Date, default: Date.now }
});

tripSchema.index({ governorate: 1, city: 1 });
tripSchema.index({ price: 1 });
tripSchema.index({ rating: -1 });

module.exports = mongoose.model('Trip', tripSchema);
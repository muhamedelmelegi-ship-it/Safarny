const mongoose = require('mongoose');

const companySchema = new mongoose.Schema({
    userId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
    name: {
        ar: { type: String, required: true },
        en: { type: String, required: true }
    },
    description: {
        ar: { type: String, required: true },
        en: { type: String, required: true }
    },
    logo: { type: String },
    phone: { type: String, required: true },
    email: { type: String, required: true },
    website: { type: String },
    address: { type: String },
    licenseNumber: { type: String, required: true },
    rating: { type: Number, default: 0, min: 0, max: 5 },
    reviewCount: { type: Number, default: 0 },
    isVerified: { type: Boolean, default: false },
    isActive: { type: Boolean, default: true },
    socialMedia: {
        facebook: String,
        instagram: String,
        twitter: String
    },
    trips: [{ type: mongoose.Schema.Types.ObjectId, ref: 'Trip' }],
    createdAt: { type: Date, default: Date.now }
});

module.exports = mongoose.model('Company', companySchema);
const mongoose = require('mongoose');
require('dotenv').config();
const User = require('../models/User');
const Company = require('../models/Company');
const Trip = require('../models/Trip');

const seedData = async () => {
    try {
        await mongoose.connect(process.env.MONGODB_URI);
        console.log('✅ Connected to MongoDB');

        // Clear existing data
        await User.deleteMany({});
        await Company.deleteMany({});
        await Trip.deleteMany({});
        console.log('🗑️  Cleared old data');

        // Create sample users
        const users = await User.create([
            {
                name: 'أحمد محمد',
                email: 'ahmed@example.com',
                password: 'password123',
                phone: '+201001234567',
                role: 'user'
            },
            {
                name: 'Safari Travel',
                email: 'safari@example.com',
                password: 'password123',
                phone: '+201007654321',
                role: 'company'
            },
            {
                name: 'Nile Cruise Co',
                email: 'nile@example.com',
                password: 'password123',
                phone: '+201009876543',
                role: 'company'
            }
        ]);
        console.log('👥 Created users');

        // Create sample companies
        const companies = await Company.create([
            {
                userId: users[1]._id,
                name: { ar: 'سفاري للسياحة', en: 'Safari Travel' },
                description: {
                    ar: 'شركة رائدة في تنظيم الرحلات السياحية بمصر منذ 15 عام',
                    en: 'Leading company in organizing tourist trips in Egypt for 15 years'
                },
                phone: '+201007654321',
                email: 'info@safaritravel.com',
                licenseNumber: 'LIC123456',
                rating: 4.8,
                reviewCount: 245,
                isVerified: true
            },
            {
                userId: users[2]._id,
                name: { ar: 'نيل كروز', en: 'Nile Cruise' },
                description: {
                    ar: 'متخصصون في رحلات النيل والرحلات البحرية الفاخرة',
                    en: 'Specialists in Nile cruises and luxury sea trips'
                },
                phone: '+201009876543',
                email: 'contact@nilecruise.com',
                licenseNumber: 'LIC789012',
                rating: 4.6,
                reviewCount: 189,
                isVerified: true
            }
        ]);
        console.log('🏢 Created companies');

        // Create sample trips
        await Trip.create([
            {
                companyId: companies[0]._id,
                title: { ar: 'رحلة دهب 3 أيام', en: '3-Day Dahab Trip' },
                description: {
                    ar: 'استمتع بجمال البحر الأحمر والغوص والمغامرات الصحراوية',
                    en: 'Enjoy the beauty of Red Sea, diving and desert adventures'
                },
                governorate: 'south-sinai',
                city: { ar: 'دهب', en: 'Dahab' },
                duration: 3,
                price: 2500,
                currency: 'EGP',
                maxParticipants: 20,
                category: 'beach',
                images: ['https://images.unsplash.com/photo-1539768942893-daf53e448371?w=800'],
                includes: {
                    ar: ['إقامة 3 ليالي', 'وجبات', 'رحلة غوص', 'مواصلات'],
                    en: ['3 nights accommodation', 'Meals', 'Diving trip', 'Transportation']
                },
                availableDates: [
                    { date: new Date('2024-12-15'), availableSeats: 20 },
                    { date: new Date('2024-12-22'), availableSeats: 20 },
                    { date: new Date('2024-12-29'), availableSeats: 20 }
                ],
                rating: 4.7,
                reviewCount: 89,
                isActive: true
            },
            {
                companyId: companies[1]._id,
                title: { ar: 'كروز النيل الفاخر 5 أيام', en: '5-Day Luxury Nile Cruise' },
                description: {
                    ar: 'رحلة سياحية فاخرة على متن كروز النيل من الأقصر لأسوان',
                    en: 'Luxury cruise journey on the Nile from Luxor to Aswan'
                },
                governorate: 'luxor',
                city: { ar: 'الأقصر', en: 'Luxor' },
                duration: 5,
                price: 4500,
                currency: 'EGP',
                maxParticipants: 30,
                category: 'cruise',
                images: ['https://images.unsplash.com/photo-1568322445389-f64ac2515020?w=800'],
                includes: {
                    ar: ['إقامة فاخرة', 'جميع الوجبات', 'جولات سياحية', 'مرشد سياحي'],
                    en: ['Luxury accommodation', 'All meals', 'Sightseeing tours', 'Tour guide']
                },
                availableDates: [
                    { date: new Date('2024-12-10'), availableSeats: 30 },
                    { date: new Date('2024-12-17'), availableSeats: 30 },
                    { date: new Date('2024-12-24'), availableSeats: 30 }
                ],
                rating: 4.9,
                reviewCount: 156,
                isActive: true
            },
            {
                companyId: companies[0]._id,
                title: { ar: 'مغامرة الغردقة 4 أيام', en: '4-Day Hurghada Adventure' },
                description: {
                    ar: 'غوص، سنوركلينج، وجولات الجزر المذهلة',
                    en: 'Diving, snorkeling, and amazing island tours'
                },
                governorate: 'red-sea',
                city: { ar: 'الغردقة', en: 'Hurghada' },
                duration: 4,
                price: 3200,
                currency: 'EGP',
                maxParticipants: 25,
                category: 'beach',
                images: ['https://images.unsplash.com/photo-1583037189850-1921ae7c6c22?w=800'],
                includes: {
                    ar: ['إقامة 4 ليالي', 'وجبات', 'رحلات بحرية', 'معدات غوص'],
                    en: ['4 nights stay', 'Meals', 'Boat trips', 'Diving equipment']
                },
                availableDates: [
                    { date: new Date('2024-12-12'), availableSeats: 25 },
                    { date: new Date('2024-12-19'), availableSeats: 25 },
                    { date: new Date('2024-12-26'), availableSeats: 25 }
                ],
                rating: 4.6,
                reviewCount: 203,
                isActive: true
            },
            {
                companyId: companies[0]._id,
                title: { ar: 'رحلة شرم الشيخ المميزة', en: 'Premium Sharm El Sheikh' },
                description: {
                    ar: 'إقامة فاخرة مع أنشطة مائية متنوعة',
                    en: 'Luxury stay with diverse water activities'
                },
                governorate: 'south-sinai',
                city: { ar: 'شرم الشيخ', en: 'Sharm El Sheikh' },
                duration: 4,
                price: 3800,
                currency: 'EGP',
                maxParticipants: 20,
                category: 'beach',
                images: ['https://images.unsplash.com/photo-1546551708-4b84461c4b6f?w=800'],
                includes: {
                    ar: ['إقامة فاخرة', 'جميع الوجبات', 'أنشطة مائية', 'رحلات سياحية'],
                    en: ['Luxury accommodation', 'All meals', 'Water activities', 'Tours']
                },
                availableDates: [
                    { date: new Date('2024-12-14'), availableSeats: 20 },
                    { date: new Date('2024-12-21'), availableSeats: 20 },
                    { date: new Date('2024-12-28'), availableSeats: 20 }
                ],
                rating: 4.8,
                reviewCount: 178,
                isActive: true
            }
        ]);
        console.log('✈️  Created trips');

        console.log('\n🎉 Database seeded successfully!');
        console.log('\n📊 Summary:');
        console.log(`- Users: ${users.length}`);
        console.log(`- Companies: ${companies.length}`);
        console.log(`- Trips: 4`);
        console.log('\n🔐 Test Login:');
        console.log('Email: ahmed@example.com');
        console.log('Password: password123');

        process.exit(0);
    } catch (error) {
        console.error('❌ Seeding error:', error);
        process.exit(1);
    }
};

seedData();
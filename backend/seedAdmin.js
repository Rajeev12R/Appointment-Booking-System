import dotenv from 'dotenv';
import mongoose from 'mongoose';
import connectDB from './config/db.js';
import User from './models/User.js';

// Load environment variables
dotenv.config();

const seedAdmin = async () => {
    try {
        await connectDB();

        const email = 'admin@gmail.com';
        const password = 'admin123';

        // Check if admin already exists
        let admin = await User.findOne({ email }).select('+password');

        if (admin) {
            // If user exists but is not admin, update role
            if (admin.role !== 'admin') {
                admin.role = 'admin';
            }
            // Always reset password to the known one for seeding
            admin.password = password;
            await admin.save();
            console.log('Admin user updated:', email);
        } else {
            // Create new admin
            admin = await User.create({
                name: 'Admin',
                email,
                password,
                phone: '0000000000',
                address: 'Admin Address',
                role: 'admin',
            });
            console.log('Admin user created:', email);
        }

        console.log('Done.');
        process.exit(0);
    } catch (error) {
        console.error('Error seeding admin user:', error.message);
        process.exit(1);
    }
};

seedAdmin();



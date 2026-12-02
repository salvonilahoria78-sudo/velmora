

import dns from "node:dns";

dns.setServers(["8.8.8.8", "8.8.4.4"]);

import mongoose from "mongoose";
import dotenv from "dotenv";
import User from "../models/user.js";
import bcrypt from "bcryptjs";

dotenv.config();

const adminSeeder = async () => {
    try {
        // MongoDB connection
        await mongoose.connect(process.env.MONGO_URI);
        console.log("MongoDB connected successfully");

        // Check whether admin already exists
        const existingAdmin = await User.findOne({
            email: "admin@velmora.com"
        });

        if (existingAdmin) {
            console.log("Admin already exists");
            return;
        }

        // Hash admin password
        const hashedPassword = await bcrypt.hash("Admin@123", 10);

        // Create admin account
        await User.create({
            name: "Admin",
            email: "admin@velmora.com",
            password: hashedPassword,
            role: "admin",
            isEmailVerified: true
        });

        console.log("Admin created successfully");

    } catch (error) {
        console.error("Seeder error:", error.message);

    } finally {
        // Close MongoDB connection
        await mongoose.disconnect();
    }
};

adminSeeder();
import User from "../models/user.js";
import bcrypt from "bcryptjs";
import { sendEmail } from "../emails/sendEmail.js"; export const registerUser = async (req, res) => {
    try {
        const { name, email, password, gender, favoriteBeautyCategories } = req.body;

        // 1. Check all fields
        if (!name || !email || !password || !gender || !favoriteBeautyCategories) {
            return res.status(400).json({
                message: "All fields are required"
            });
        }

        // 2. Check password length
        if (password.length < 6) {
            return res.status(400).json({
                message: "Password must be at least 6 characters long"
            });
        }

        // 3. Check email already exists
        const userAlreadyExists = await User.findOne({ email });

        if (userAlreadyExists) {
            return res.status(400).json({
                message: "Email already exists"
            });
        }

        // 4. Hash password
        const salt = await bcrypt.genSalt(10);
        const hashedPassword = await bcrypt.hash(password, salt);

        // 5. Create new user
        const newUser = new User({
            name,
            email,
            password: hashedPassword,
            gender,
            favoriteBeautyCategories
        });
        // Generate 6-digita OTP
        const otp = Math.floor(100000 + Math.random() * 900000).toString();

        // Set OTP expiry to 5 minutes
        newUser.emailOTP = otp;
        newUser.emailOTPExpiry = new Date(Date.now() + 5 * 60 * 1000);

        // 6. Save user in MongoDB
        await newUser.save();
        // Send OTP email
        try {
            await sendEmail(
                newUser.email,
                "Verify Your Velmora Email",
                `Hi ${newUser.name},

Welcome to Velmora!

Your email verification OTP is: ${otp}

This OTP will expire in 5 minutes.

Please use this code to verify your email.`
            );
        } catch (emailError) {
            console.error("OTP email failed:", emailError.message);
        }

        // 7. Send response
        res.status(201).json({
            message: "User registered successfully",
            user: {
                name: newUser.name,
                email: newUser.email
            }
        });

    } catch (error) {
        res.status(500).json({
            message: "Registration failed",
            error: error.message
        });
    }
};
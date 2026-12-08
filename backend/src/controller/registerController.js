
import User from "../models/user.js";
import bcrypt from "bcryptjs";
import { sendEmail } from "../emails/sendEmail.js";

export const registerUser = async (req, res) => {
    try {
        const {
            name,
            email,
            password,
            gender,
            favoriteBeautyCategories
        } = req.body;

        // 1. Normalize email
        const emailValue = email?.trim().toLowerCase();

        // 2. Check all required fields
        if (
            !name ||
            !emailValue ||
            !password ||
            !gender ||
            !favoriteBeautyCategories
        ) {
            return res.status(400).json({
                message: "All fields are required"
            });
        }

        // 3. Check password length
        if (password.length < 6) {
            return res.status(400).json({
                message: "Password must be at least 6 characters long"
            });
        }

        // 4. Check existing user
        const existingUser = await User.findOne({
            email: emailValue
        });

        // If email is already verified
        if (existingUser?.isEmailVerified) {
            return res.status(400).json({
                message: "Email already exists. Please login."
            });
        }

        // Generate OTP
        const otp = Math.floor(
            100000 + Math.random() * 900000
        ).toString();

        const otpExpiry = new Date(
            Date.now() + 5 * 60 * 1000
        );

        let user;

        // 5. If unverified user already exists
        if (existingUser) {

            const salt = await bcrypt.genSalt(10);
            const hashedPassword = await bcrypt.hash(password, salt);

            existingUser.name = name;
            existingUser.password = hashedPassword;
            existingUser.gender = gender;
            existingUser.favoriteBeautyCategories =
                favoriteBeautyCategories;

            existingUser.emailOTP = otp;
            existingUser.emailOTPExpiry = otpExpiry;

            user = await existingUser.save();

        } else {

            // 6. Create new user
            const salt = await bcrypt.genSalt(10);
            const hashedPassword = await bcrypt.hash(password, salt);

            user = new User({
                name,
                email: emailValue,
                password: hashedPassword,
                gender,
                favoriteBeautyCategories,
                emailOTP: otp,
                emailOTPExpiry: otpExpiry
            });

            await user.save();
         

        }

        // 7. Send OTP email
        try {
            await sendEmail(
                user.email,
                "Verify Your Velmora Email",
                `Hi ${user.name},

Welcome to Velmora!

Your email verification OTP is: ${otp}

This OTP will expire in 5 minutes.

Please use this code to verify your email.`
            );

        } catch (emailError) {
            console.error("OTP email failed:", emailError.message);

            return res.status(500).json({
                message: "Account saved, but OTP email could not be sent. Please try registering again to resend OTP."
            });
        }

        // 8. Success response
        return res.status(201).json({
            message: existingUser
                ? "New OTP sent to your email. Please verify your email."
                : "User registered successfully. Please verify your email.",
            user: {
                name: user.name,
                email: user.email
            }
        });

    } catch (error) {
        console.error("Registration Error:", error);

        return res.status(500).json({
            message: "Registration failed",
            error: error.message
        });
    }
};

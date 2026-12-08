
import User from "../models/user.js";
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";

export const loginUser = async (req, res) => {
    
       console.log("LOGIN CONTROLLER HIT");
    

    try {
        const emailValue = req.body.email?.trim().toLowerCase();
        const { password } = req.body;
        console.log("Email received:", emailValue);
console.log("Password received:", password ? "YES" : "NO");

        // 1. Check email and password
        if (!emailValue || !password) {
            return res.status(400).json({
                message: "Email and password are required"
            });
        }

        // 2. Find user by email
        const user = await User.findOne({ email: emailValue });
        console.log("User found:", !!user);

        if (!user) {
            return res.status(404).json({
                message: "User not found"
            });
        }

        // 3. Check email verification
        if (!user.isEmailVerified) {
            return res.status(403).json({
                message: "Please verify your email before logging in"
            });
        }

        // 4. Compare password
        const isMatch = await bcrypt.compare(
            password,
            user.password
        );

        if (!isMatch) {
            return res.status(401).json({
                message: "Password does not match"
            });
        }

        // 5. Generate JWT token
        const token = jwt.sign(
            { id: user._id, role: user.role },
            process.env.JWT_SECRET,
            { expiresIn: "24h" }
        );

        // 6. Login successful
        return res.status(200).json({
            message: "Login successful",
            token,
            user: {
                _id: user._id,
                name: user.name,
                email: user.email,
                role: user.role
            }
        });

    } catch (error) {
        console.error("Login Error:", error);

        return res.status(500).json({
            message: "Login failed",
            error: error.message
        });
    }
};

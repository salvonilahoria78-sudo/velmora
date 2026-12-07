import User from "../models/user.js";
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";
export const loginUser = async (req, res) => {
    try {
       const emailValue = req.body.email?.trim().toLowerCase();
const { password } = req.body;


        // 1. Check email and password
        if (!email || !password) {
            return res.status(400).json({
                message: "Email and password are required"
            });
        }

        // 2. Find user by email
      const user = await User.findOne({ email: emailValue });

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
        // 3. Compare password
        const isMatch = await bcrypt.compare(
            password,
            user.password
        );

        // Password does not match
        if (!isMatch) {
            return res.status(401).json({
                message: "Password does not match"
            });
        }

        // 4. Login successful
        const token = jwt.sign(
            { id: user._id, role: user.role },
            process.env.JWT_SECRET,
            { expiresIn: "24h" }
        );
      
        res.status(200).json({
            message: "Login successful",
            token,
            user: {
                _id : user._id,
                name: user.name,
                email: user.email,
                role: user.role
            }
        });

    } catch (error) {
        res.status(500).json({
            message: "Login failed",
            error: error.message
        });
    }
};
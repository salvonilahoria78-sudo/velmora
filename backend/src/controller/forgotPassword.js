import crypto from "node:crypto";
import User from "../models/user.js";
import { sendEmail } from "../emails/sendEmail.js";
import bcrypt from "bcryptjs";
export const forgotPassword = async (req, res) => {
    try {
        const { email } = req.body;

        if (!email) {
            return res.status(400).json({
                message: "Email is required"
            });
        }

        const user = await User.findOne({ email });

        if (!user) {
            return res.status(200).json({
                message: "If an account exists with this email, a reset link will be sent."
            });
        }
        const resetToken = crypto.randomBytes(32).toString("hex");

        const hashedToken = crypto
            .createHash("sha256")
            .update(resetToken)
            .digest("hex");

        user.resetPasswordToken = hashedToken;
        user.resetPasswordExpiry = Date.now() + 15 * 60 * 1000;

        await user.save();
        const resetUrl = `${process.env.FRONTEND_URL}/reset-password/${resetToken}`;

        await sendEmail(
            user.email,
            "Velmora - Reset Your Password",
            `Hello ${user.name || "User"},

We received a request to reset your password.

Click the link below to reset your password:
${resetUrl}

This link will expire in 15 minutes.

If you did not request this, you can ignore this email.`
        );
        return res.status(200).json({
            message: "If an account exists with this email, a reset link will be sent."
        });

    } catch (error) {
        return res.status(500).json({
            message: "Something went wrong"
        });
    }
};
export const resetPassword = async (req, res) => {
    try {
        const { token } = req.params;
        const { password } = req.body;

        if (!password) {
            return res.status(400).json({
                message: "New password is required"
            });
        }

        if (password.length < 6) {
            return res.status(400).json({
                message: "Password must be at least 6 characters long"
            });
        }
        const hashedToken = crypto
            .createHash("sha256")
            .update(token)
            .digest("hex");

        const user = await User.findOne({
            resetPasswordToken: hashedToken,
            resetPasswordExpiry: { $gt: Date.now() }
        });

        if (!user) {
            return res.status(400).json({
                message: "Invalid or expired reset link"
            });
        }
        user.password = await bcrypt.hash(password, 10);

        user.resetPasswordToken = null;
        user.resetPasswordExpiry = null;

        await user.save();

        return res.status(200).json({
            message: "Password reset successfully. Please log in with your new password."
        });
    } catch (error) {
        return res.status(500).json({
            message: "Something went wrong"
        });
    }
};
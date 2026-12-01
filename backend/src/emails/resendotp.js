import User from "../models/user.js";
import { sendEmail } from "./sendEmail.js";
export const resendEmailOTP = async (req, res) => {
    try {
        const { email } = req.body;

        // Check email
        if (!email) {
            return res.status(400).json({
                message: "Email is required"
            });
        }

        // Find user
        const user = await User.findOne({ email });

        if (!user) {
            return res.status(404).json({
                message: "User not found. Please register first."
            });
        }

        // Check if email is already verified
        if (user.isEmailVerified) {
            return res.status(400).json({
                message: "Email is already verified"
            });
        }

        // Generate a new OTP
        const otp = Math.floor(
            100000 + Math.random() * 900000
        ).toString();

        // Save new OTP with 5-minute expiry
        user.emailOTP = otp;
        user.emailOTPExpiry = new Date(
            Date.now() + 5 * 60 * 1000
        );

        await user.save();

        // Send new OTP email
        await sendEmail(
            user.email,
            "Your New Velmora Verification OTP",
            `Hi ${user.name},

Here is your new Velmora email verification OTP:

${otp}

This OTP will expire in 5 minutes.

If you did not request this code, you can ignore this email.`
        );

        return res.status(200).json({
            message: "A new OTP has been sent successfully!"
        });

    } catch (error) {
        console.error("Resend OTP error:", error.message);

        return res.status(500).json({
            message: "Failed to resend OTP. Please try again."
        });
    }
};
import User from "../models/user.js";
export const verifyEmailOTP = async (req, res) => {
    try {
        const { email, otp } = req.body;

        // 1. Check required fields
        if (!email || !otp) {
            return res.status(400).json({
                message: "Email and OTP are required"
            });
        }

        // 2. Find user
        const user = await User.findOne({ email });

        if (!user) {
            return res.status(404).json({
                message: "User not found"
            });
        }

        // 3. Check if email is already verified
        if (user.isEmailVerified) {
            return res.status(400).json({
                message: "Email is already verified"
            });
        }

        // 4. Check OTP
        if (user.emailOTP !== otp) {
            return res.status(400).json({
                message: "Invalid OTP"
            });
        }

        // 5. Check OTP expiry
        if (!user.emailOTPExpiry || user.emailOTPExpiry < new Date()) {
            return res.status(400).json({
                message: "OTP has expired. Please request a new OTP."
            });
        }

        // 6. Mark email as verified
        user.isEmailVerified = true;
        user.emailOTP = null;
        user.emailOTPExpiry = null;

        await user.save();

        return res.status(200).json({
            message: "Email verified successfully!"
        });

    } catch (error) {
        return res.status(500).json({
            message: "Email verification failed",
            error: error.message
        });
    }
};
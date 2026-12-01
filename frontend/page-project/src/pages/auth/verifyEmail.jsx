import { useState } from "react";
import axios from "axios";
import { useLocation, useNavigate } from "react-router-dom";
import { toast } from "react-toastify";

function VerifyEmail() {
    const api = import.meta.env.VITE_API_URL;
    const [otp, setOtp] = useState("");
    const location = useLocation();
    const navigate = useNavigate();
    const email = location.state?.email;

    const handleVerify = async (e) => {
        e.preventDefault();

        if (otp.length !== 6) {
            toast.error("Please enter a 6-digit OTP");
            return;
        }

        if (!email) {
            toast.error("Email not found. Please register again.");
            navigate("/register");
            return;
        }

        try {
            const response = await axios.post(
                `${api}/api/users/verify-email`,
                {
                    email: email,
                    otp: otp
                }
            );

            toast.success(response.data.message);

            navigate("/login");

        } catch (error) {
            toast.error(
                error.response?.data?.message || "OTP verification failed!"
            );
        }
    };
    const handleResendOTP = async () => {
        if (!email) {
            toast.error("Email not found. Please register again.");
            navigate("/register");
            return;
        }

        try {
            const response = await axios.post(
                `${api}/api/users/resend-otp`,
                { email }
            );

            toast.success(response.data.message);
        } catch (error) {
            toast.error(
                error.response?.data?.message ||
                "Failed to resend OTP!"
            );
        }
    };

    return (
        <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-violet-100 via-white to-purple-200 px-4">

            <div className="w-full max-w-md rounded-2xl bg-white p-8 shadow-xl">

                <div className="mb-6 text-center">
                    <div className="mb-4 text-5xl">💌</div>

                    <h1 className="text-3xl font-bold text-[#272757]">
                        Verify Your Email
                    </h1>

                    <p className="mt-3 text-sm text-gray-500">
                        We've sent a 6-digit verification code to your email address.
                    </p>
                </div>

                <form onSubmit={handleVerify}>

                    <label className="mb-2 block font-medium text-gray-700">
                        Enter OTP
                    </label>

                    <input
                        type="text"
                        value={otp}
                        onChange={(e) =>
                            setOtp(e.target.value.replace(/\D/g, "").slice(0, 6))
                        }
                        placeholder="Enter 6-digit OTP"
                        maxLength={6}
                        inputMode="numeric"
                        className="w-full rounded-lg border border-gray-300 px-4 py-3 text-center text-xl tracking-[0.5em] outline-none focus:border-violet-500 focus:ring-2 focus:ring-violet-200"
                    />

                    <button
                        type="submit"
                        className="mt-6 w-full rounded-lg bg-violet-500 py-3 font-semibold text-white transition hover:bg-violet-800"
                    >
                        Verify Email
                    </button>

                </form>

                <p className="mt-5 text-center text-sm text-gray-500">
                    Didn't receive the code?{" "}
                    <button
                        type="button"
                        onClick={handleResendOTP}
                        className="font-semibold text-violet-700 hover:underline"
                    >
                        Resend OTP
                    </button>
                </p>

            </div>
        </div>
    );
}

export default VerifyEmail;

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

        // Check if already verified
        if (user.isEmailVerified) {
            return res.status(400).json({
                message: "Email is already verified"
            });
        }

        // Generate new 6-digit OTP
        const otp = Math.floor(
            100000 + Math.random() * 900000
        ).toString();

        // Set OTP expiry to 5 minutes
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
import { useState } from "react";
import { Link } from "react-router-dom";
import { FaEnvelope } from "react-icons/fa";
import { toast } from "react-toastify";
import axios from "axios";
import BackToHome from "../../components/common/backtohome";

function ForgotPassword() {
    const api = import.meta.env.VITE_API_URL;
    const [email, setEmail] = useState("");
    const [loading, setLoading] = useState(false);
    const [emailSent, setEmailSent] = useState(false);

    const handleSubmit = async (e) => {
        e.preventDefault();

        if (!email.trim()) {
            toast.error("Please enter your email");
            return;
        }

        try {
            setLoading(true);
            setEmailSent(false);

            await axios.post(
                `${api}/api/users/forgot-password`,
                { email: email.trim() },
                { timeout: 15000 }
            );

            toast.success(
                "Reset link sent! Please check your email."
            );

            setEmailSent(true);
        } catch (error) {
            console.error("Forgot Password Error:", error);

            if (error.code === "ECONNABORTED") {
                toast.error(
                    "Request timed out. Please try again."
                );
            } else {
                toast.error(
                    error.response?.data?.message ||
                    "Failed to send reset link. Please try again."
                );
            }
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="min-h-screen bg-slate-50 flex items-center justify-center px-4 py-12">
            <div className="w-full max-w-md">

                <BackToHome />

                <div className="text-center mb-8">
                    <h1 className="text-3xl font-extrabold text-slate-900">
                        Forgot Password?
                    </h1>

                    <p className="mt-3 text-sm text-slate-500">
                        Enter your registered email address to reset your password.
                    </p>
                </div>

                <div className="bg-white p-6 sm:p-8 rounded-3xl shadow-xl border border-purple-100">

                    <form
                        onSubmit={handleSubmit}
                        className="space-y-5"
                    >

                        <div>
                            <label className="block text-sm font-semibold text-slate-700 mb-2">
                                Email Address
                                <span className="text-red-500">*</span>
                            </label>

                            <div className="relative">
                                <FaEnvelope
                                    className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400"
                                    size={14}
                                />

                                <input
                                    type="email"
                                    name="email"
                                    placeholder="Enter your registered email"
                                    value={email}
                                    onChange={(e) => {
                                        setEmail(e.target.value);
                                        setEmailSent(false);
                                    }}
                                    className="w-full pl-10 pr-4 py-3 bg-slate-50 border border-slate-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-purple-200 focus:border-violet-500"
                                    required
                                />
                            </div>
                        </div>

                        <button
                            type="submit"
                            disabled={loading}
                            className="w-full py-3 bg-gradient-to-r from-violet-600 to-purple-600 text-white font-bold rounded-xl text-sm disabled:opacity-70 disabled:cursor-not-allowed"
                        >
                            {loading
                                ? "Sending..."
                                : emailSent
                                    ? "Reset Link Sent!"
                                    : "Send Reset Link"}
                        </button>

                        <div className="text-center">
                            <Link
                                to="/login"
                                className="text-sm font-semibold text-violet-600 hover:text-violet-700"
                            >
                                Back to Login
                            </Link>
                        </div>

                    </form>
                </div>
            </div>
        </div>
    );
}

export default ForgotPassword;
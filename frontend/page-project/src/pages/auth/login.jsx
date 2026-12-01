
import { useState } from "react";
import axios from "axios";
import { useNavigate, Link } from "react-router-dom";
import {
    FaEye,
    FaEyeSlash,
    FaEnvelope,
    FaLock
} from "react-icons/fa";

import BackToHome from "../../components/common/backtohome";
import { toast } from "react-toastify";

function Login() {
    const api = import.meta.env.VITE_API_URL;
    const navigate = useNavigate();

    const [formData, setFormData] = useState({
        email: "",
        password: ""
    });

    const [errors, setErrors] = useState({});
    const [loading, setLoading] = useState(false);
    const [showPassword, setShowPassword] = useState(false);

    const handleChange = (e) => {
        const { name, value } = e.target;

        setFormData({
            ...formData,
            [name]: value
        });
    };

    const handleLogin = async (e) => {
        e.preventDefault();

        let newErrors = {};

        if (!formData.email) {
            newErrors.email = "Enter your email";
        }

        if (!formData.password) {
            newErrors.password = "Enter your password";
        }

        setErrors(newErrors);

        if (Object.keys(newErrors).length > 0) {
            return;
        }

        try {
            setLoading(true);

            const startTime = Date.now();

            const response = await axios.post(
                `${api}/api/users/login`,
                {
                    email: formData.email,
                    password: formData.password
                }
            );

            const elapsedTime = Date.now() - startTime;

            if (elapsedTime < 1000) {
                await new Promise(resolve =>
                    setTimeout(resolve, 1000 - elapsedTime)
                );
            }

            console.log(response.data);

            const user = response.data.user;

            localStorage.setItem("token", response.data.token);

            localStorage.setItem(
                "loggedInUser",
                JSON.stringify({
                    _id: user._id,
                    name: user.name,
                    email: user.email,
                    role: user.role
                })
            );

            window.dispatchEvent(new Event("authChange"));

            toast.success("Login Successful!");

            if (user.role === "admin") {
                navigate("/admin-dashboard");
            } else {
                navigate("/");
            }

            setFormData({
                email: "",
                password: ""
            });

            setErrors({});

        } catch (error) {
            console.log(error);

            toast.error(
                error.response?.data?.message ||
                "Login failed!"
            );

        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="relative flex min-h-screen flex-col items-center justify-center overflow-hidden bg-[#FFF7FA] px-4 py-12 sm:px-6 lg:px-8">

            {/* Background Glow */}
            <div className="pointer-events-none absolute -left-20 top-10 h-80 w-80 rounded-full bg-[#FCE7F3] opacity-70 blur-[100px]"></div>

            <div className="pointer-events-none absolute -bottom-20 -right-10 h-96 w-96 rounded-full bg-[#F3E8FF] opacity-70 blur-[110px]"></div>

            <div className="relative z-10 w-full max-w-md">

                {/* Back To Home */}
                <BackToHome />

                {/* Brand Header */}
                <div className="mb-9 text-center">

                    <Link
                        to="/"
                        className="group inline-flex items-center gap-3"
                    >
                        <span className="flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-br from-[#A04478] to-[#8651A8] text-3xl font-black text-white shadow-lg shadow-[#A04478]/20 transition duration-300 group-hover:scale-105">
                            V
                        </span>

                        <div className="text-left">

                            <span className="block bg-gradient-to-r from-[#783B68] to-[#A04478] bg-clip-text text-3xl font-black tracking-tight text-transparent">
                                Velmora
                            </span>

                            <span className="-mt-1 block text-[10px] font-semibold uppercase tracking-[0.25em] text-[#A17A95]">
                                Lifestyle Store
                            </span>

                        </div>
                    </Link>

                    <h2 className="mt-8 text-3xl font-extrabold tracking-tight text-[#512B49]">
                        Welcome Back!
                    </h2>

                    <p className="mt-2 text-sm text-[#8A6A80]">
                        Sign in to continue your shopping journey.
                    </p>

                    <div className="mx-auto mt-4 h-1 w-16 rounded-full bg-gradient-to-r from-[#A04478] to-[#8651A8]"></div>

                </div>

                {/* Login Card */}
                <div className="rounded-3xl border border-[#F0D6E5] bg-white px-6 py-9 shadow-xl shadow-[#A04478]/5 sm:px-10">

                    <form
                        onSubmit={handleLogin}
                        className="space-y-6"
                    >

                        {/* Email Field */}
                        <div>

                            <label className="mb-2 block text-sm font-semibold text-[#512B49]">
                                Email Address
                                <span className="text-red-500">*</span>
                            </label>

                            <div className="relative">

                                <div className="pointer-events-none absolute inset-y-0 left-0 flex items-center pl-4 text-[#A17A95]">
                                    <FaEnvelope size={15} />
                                </div>

                                <input
                                    type="email"
                                    name="email"
                                    placeholder="Enter your email"
                                    value={formData.email}
                                    onChange={handleChange}
                                    className={`w-full rounded-xl border bg-[#FFF7FA] py-3.5 pl-11 pr-4 text-sm text-[#512B49] placeholder-[#B99BAE] outline-none transition-all focus:bg-white focus:ring-2 ${
                                        errors.email
                                            ? "border-rose-400 focus:border-rose-400 focus:ring-rose-100"
                                            : "border-[#F0D6E5] focus:border-[#A04478] focus:ring-[#FCE7F3]"
                                    }`}
                                />

                            </div>

                            {errors.email && (
                                <p className="mt-2 flex items-center gap-1 text-xs font-medium text-rose-500">
                                    ⚠️ {errors.email}
                                </p>
                            )}

                        </div>

                        {/* Password Field */}
                        <div>

                            <label className="mb-2 block text-sm font-semibold text-[#512B49]">
                                Password
                                <span className="text-red-500">*</span>
                            </label>

                            <div className="relative">

                                <div className="pointer-events-none absolute inset-y-0 left-0 flex items-center pl-4 text-[#A17A95]">
                                    <FaLock size={15} />
                                </div>

                                <input
                                    type={showPassword ? "text" : "password"}
                                    name="password"
                                    placeholder="Enter your password"
                                    value={formData.password}
                                    onChange={handleChange}
                                    className={`w-full rounded-xl border bg-[#FFF7FA] py-3.5 pl-11 pr-12 text-sm text-[#512B49] placeholder-[#B99BAE] outline-none transition-all focus:bg-white focus:ring-2 ${
                                        errors.password
                                            ? "border-rose-400 focus:border-rose-400 focus:ring-rose-100"
                                            : "border-[#F0D6E5] focus:border-[#A04478] focus:ring-[#FCE7F3]"
                                    }`}
                                />

                                <button
                                    type="button"
                                    onClick={() =>
                                        setShowPassword(!showPassword)
                                    }
                                    className="absolute inset-y-0 right-0 flex cursor-pointer items-center pr-4 text-[#A17A95] transition hover:text-[#A04478]"
                                    aria-label="Toggle password visibility"
                                >
                                    {showPassword
                                        ? <FaEye size={16} />
                                        : <FaEyeSlash size={16} />
                                    }
                                </button>

                            </div>

                            {errors.password && (
                                <p className="mt-2 flex items-center gap-1 text-xs font-medium text-rose-500">
                                    ⚠️ {errors.password}
                                </p>
                            )}

                        </div>

                        {/* Forgot Password */}
                        <div className="flex justify-end">

                            <Link
                                to="/forgot-password"
                                className="text-sm font-semibold text-[#A04478] transition hover:text-[#783B68]"
                            >
                                Forgot password?
                            </Link>

                        </div>

                        {/* Submit Button */}
                        <button
                            type="submit"
                            disabled={loading}
                            className="w-full cursor-pointer rounded-xl bg-gradient-to-r from-[#A04478] to-[#8651A8] px-4 py-3.5 text-sm font-bold text-white shadow-md shadow-[#A04478]/20 transition duration-300 hover:-translate-y-0.5 hover:shadow-lg disabled:cursor-not-allowed disabled:opacity-70"
                        >

                            {loading ? (

                                <span className="flex items-center justify-center gap-2">

                                    <span className="h-5 w-5 animate-spin rounded-full border-2 border-white border-t-transparent"></span>

                                    Please wait...

                                </span>

                            ) : (
                                "Sign In"
                            )}

                        </button>

                        {/* Register Link */}
                        <div className="border-t border-[#F0D6E5] pt-6 text-center">

                            <p className="text-sm text-[#8A6A80]">

                                Don't have an account?

                                <Link
                                    to="/register"
                                    className="ml-1 font-bold text-[#A04478] transition hover:text-[#783B68]"
                                >
                                    Register here
                                </Link>

                            </p>

                        </div>

                    </form>

                </div>

                {/* Bottom Text */}
                <p className="mt-7 text-center text-xs text-[#A17A95]">
                    Welcome to Velmora – Your Lifestyle Destination.
                </p>

            </div>

        </div>
    );
}

export default Login;

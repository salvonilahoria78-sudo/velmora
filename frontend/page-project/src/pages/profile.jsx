
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { CgProfile } from "react-icons/cg";

import {
    FaUser,
    FaShoppingBag,
    FaHeart,
    FaShoppingCart,
   
    FaSignOutAlt,
    FaChevronRight,
    FaEnvelope,
    FaEdit,
} from "react-icons/fa";
import { HiOutlineArrowLeft } from "react-icons/hi";
import LogoutPopup from "../components/LogoutPopup";

function Profile() {
    const navigate = useNavigate();

    const [showLogout, setShowLogout] = useState(false);

    const user = JSON.parse(localStorage.getItem("loggedInUser"));
    const isAdmin = user?.role === "admin";

    const handleLogout = () => {
        localStorage.removeItem("loggedInUser");
        localStorage.removeItem("wishlist");

        window.dispatchEvent(new Event("authChange"));

        setShowLogout(false);
        navigate("/login");
    };

    // Admin Check
    if (isAdmin) {
        return (
            <div className="flex min-h-screen items-center justify-center bg-[#FFF7FA] px-4">

                <div className="w-full max-w-md rounded-2xl border border-[#F0D6E5] bg-white p-8 text-center shadow-sm">

                    <CgProfile
                        size={75}
                        className="mx-auto mb-4 text-[#783B68]"
                    />

                    <h2 className="mb-4 text-2xl font-bold text-[#512B49]">
                        Admin Account
                    </h2>

                    <p className="mb-6 text-sm text-gray-500">
                        Manage your Velmora store from the admin dashboard.
                    </p>

                    <button
                        onClick={() => navigate("/admin-dashboard")}
                        className="rounded-lg bg-[#783B68] px-6 py-3 font-semibold text-white transition hover:bg-[#512B49]"
                    >
                        Back to Admin Dashboard
                    </button>

                </div>
            </div>
        );
    }

    // Login Check
    if (!user) {
        return (
            <div className="flex min-h-screen items-center justify-center bg-[#FFF7FA] px-4">

                <div className="w-full max-w-md rounded-2xl border border-[#F0D6E5] bg-white p-8 text-center shadow-sm">

                    <div className="mx-auto mb-5 flex h-24 w-24 items-center justify-center rounded-full bg-[#FCEBF4]">
                        <CgProfile
                            size={65}
                            className="text-[#783B68]"
                        />
                    </div>

                    <h2 className="text-2xl font-bold text-[#512B49]">
                        Welcome to Velmora
                    </h2>

                    <p className="mt-2 text-gray-500">
                        Please login to access your account.
                    </p>

                    <button
                        onClick={() => navigate("/login")}
                        className="mt-6 w-full rounded-lg bg-[#783B68] px-5 py-3 font-semibold text-white transition hover:bg-[#512B49]"
                    >
                        Login to Continue
                    </button>

                    <button
                        onClick={() => navigate("/")}
                        className="mt-4 text-sm text-gray-500 transition hover:text-[#783B68]"
                    >
                        Back to Home
                    </button>

                </div>
            </div>
        );
    }

    // Sidebar Options
    const menuItems = [
        {
            title: "My Profile",
            icon: FaUser,
            path: "/profile",
        },
        {
            title: "My Orders",
            icon: FaShoppingBag,
            path: "/my-orders",
        },
        {
            title: "My Wishlist",
            icon: FaHeart,
            path: "/wishlist",
        },
        {
            title: "My Cart",
            icon: FaShoppingCart,
            path: "/cart",
        },
       
    ];

    return (
        <div className="min-h-screen bg-[#FFF7FA] px-4 py-8 sm:px-6 lg:px-8">

            <div className="mx-auto max-w-7xl">

                {/* Back Button */}
                <button
                    onClick={() => navigate("/")}
                    className="mb-6 flex items-center gap-2 text-sm font-medium text-gray-500 transition hover:text-[#783B68]"
                >
                    <HiOutlineArrowLeft size={18} />
                    Continue Shopping
                </button>

                {/* Page Heading */}
                <div className="mb-8 border-b border-[#F0D6E5] pb-6">

                    <p className="mb-2 text-xs font-semibold uppercase tracking-[3px] text-[#B783B9]">
                        Welcome Back
                    </p>

                    <h1 className="text-3xl font-bold text-[#512B49] sm:text-4xl">
                        My Account
                    </h1>

                    <p className="mt-2 text-sm text-gray-500">
                        Manage your personal information and orders.
                    </p>

                </div>

                {/* Main Layout */}
                <div className="grid grid-cols-1 items-start gap-6 md:grid-cols-3 lg:grid-cols-4">

                    {/* Sidebar */}
                    <aside className="overflow-hidden rounded-2xl border border-[#F0D6E5] bg-white shadow-sm md:col-span-1">

                        {/* User Header */}
                        <div className="border-b border-[#F0D6E5] bg-gradient-to-br from-[#FCEBF4] to-white p-5">

                            <div className="flex items-center gap-3">

                                <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-full border border-[#EAC9DC] bg-white">
                                    <CgProfile
                                        size={38}
                                        className="text-[#783B68]"
                                    />
                                </div>

                                <div className="min-w-0">

                                    <p className="text-xs text-gray-500">
                                        Hello,
                                    </p>

                                    <h2 className="break-words font-bold text-[#512B49]">
                                        {user.name || "User"}
                                    </h2>

                                    <p className="break-all text-xs text-gray-500">
                                        {user.email}
                                    </p>

                                </div>

                            </div>

                        </div>

                        {/* Navigation */}
                        <nav className="p-3">

                            <p className="px-3 py-3 text-xs font-bold uppercase tracking-wider text-[#B783B9]">
                                My Account
                            </p>

                            {menuItems.map((item) => {
                                const Icon = item.icon;
                                const isActive = item.path === "/profile";

                                return (
                                    <button
                                        key={item.title}
                                        onClick={() => navigate(item.path)}
                                        className={`mb-1 flex w-full items-center gap-3 rounded-xl px-3 py-3 text-left text-sm transition-all duration-200 ${
                                            isActive
                                                ? "bg-[#FCEBF4] font-semibold text-[#783B68]"
                                                : "text-gray-600 hover:bg-[#FFF7FA] hover:text-[#783B68]"
                                        }`}
                                    >

                                        <Icon size={17} />

                                        <span className="flex-1">
                                            {item.title}
                                        </span>

                                        <FaChevronRight
                                            size={11}
                                            className={isActive ? "text-[#783B68]" : "text-gray-400"}
                                        />

                                    </button>
                                );
                            })}

                            <hr className="my-3 border-[#F0D6E5]" />

                            <button
                                onClick={() => setShowLogout(true)}
                                className="flex w-full items-center gap-3 rounded-xl px-3 py-3 text-sm font-medium text-red-500 transition hover:bg-rose-50"
                            >
                                <FaSignOutAlt size={17} />

                                <span>Logout</span>
                            </button>

                        </nav>

                    </aside>

                    {/* Profile Content */}
                    <main className="space-y-6 md:col-span-2 lg:col-span-3">

                        {/* Personal Information */}
                        <div className="rounded-2xl border border-[#F0D6E5] bg-white p-6 shadow-sm sm:p-8">

                            <div className="flex flex-col justify-between gap-4 border-b border-[#F0D6E5] pb-5 sm:flex-row sm:items-center">

                                <div>

                                    <p className="mb-1 text-xs font-semibold uppercase tracking-wider text-[#B783B9]">
                                        Account Details
                                    </p>

                                    <h2 className="text-xl font-bold text-[#512B49]">
                                        Personal Information
                                    </h2>

                                    <p className="mt-1 text-sm text-gray-500">
                                        Your account details.
                                    </p>

                                </div>

                                <span className="w-fit rounded-full border border-green-100 bg-green-50 px-4 py-2 text-xs font-semibold text-green-700">
                                    ● Active Account
                                </span>

                            </div>

                            {/* Profile Details */}
                            <div className="mt-7 flex flex-col items-start gap-5 rounded-xl bg-[#FFF7FA] p-5 sm:flex-row sm:items-center">

                                <div className="flex h-20 w-20 shrink-0 items-center justify-center rounded-full border border-[#EAC9DC] bg-white">
                                    <CgProfile
                                        size={55}
                                        className="text-[#783B68]"
                                    />
                                </div>

                                <div>

                                    <h3 className="text-xl font-bold text-[#512B49]">
                                        {user.name || "Velmora User"}
                                    </h3>

                                    <p className="mt-1 text-sm text-gray-500">
                                        Velmora Customer
                                    </p>

                                    <span className="mt-3 inline-block rounded-full bg-[#FCEBF4] px-3 py-1 text-xs font-medium text-[#783B68]">
                                        Member
                                    </span>

                                </div>

                            </div>

                            {/* Information Fields */}
                            <div className="mt-8 grid grid-cols-1 gap-5 sm:grid-cols-2">

                                <div className="rounded-xl border border-[#F0D6E5] p-5 transition hover:border-[#D9A6C5]">

                                    <div className="mb-3 flex items-center gap-2 text-sm text-gray-500">
                                        <FaUser className="text-[#783B68]" />
                                        Full Name
                                    </div>

                                    <p className="break-words font-semibold text-[#512B49]">
                                        {user.name || "Not provided"}
                                    </p>

                                </div>

                                <div className="rounded-xl border border-[#F0D6E5] p-5 transition hover:border-[#D9A6C5]">

                                    <div className="mb-3 flex items-center gap-2 text-sm text-gray-500">
                                        <FaEnvelope className="text-[#783B68]" />
                                        Email Address
                                    </div>

                                    <p className="break-all font-semibold text-[#512B49]">
                                        {user.email || "Not provided"}
                                    </p>

                                </div>

                            </div>

                            {/* Edit Information */}
                            <div className="mt-6 rounded-xl border border-[#F0D6E5] bg-[#FFF7FA] p-5">

                                <div className="flex items-start gap-3">

                                    <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-[#FCEBF4]">
                                        <FaEdit className="text-[#783B68]" />
                                    </div>

                                    <div>

                                        <h3 className="text-sm font-semibold text-[#512B49]">
                                            Need to update your details?
                                        </h3>

                                        <p className="mt-1 text-sm leading-5 text-gray-500">
                                            Profile editing can be added to let you update your name and other account information.
                                        </p>

                                    </div>

                                </div>

                            </div>

                        </div>

                        {/* Shopping Shortcuts */}
                        <div className="rounded-2xl border border-[#F0D6E5] bg-white p-6 shadow-sm sm:p-8">

                            <p className="mb-1 text-xs font-semibold uppercase tracking-wider text-[#B783B9]">
                                Your Shopping
                            </p>

                            <h2 className="text-xl font-bold text-[#512B49]">
                                My Shopping
                            </h2>

                            <p className="mt-1 text-sm text-gray-500">
                                Quickly access your shopping sections.
                            </p>

                            <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-3">

                                {/* Orders */}
                                <button
                                    onClick={() => navigate("/my-orders")}
                                    className="group rounded-xl border border-[#F0D6E5] p-5 text-left transition-all duration-200 hover:-translate-y-1 hover:border-[#D9A6C5] hover:bg-[#FFF7FA]"
                                >

                                    <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-[#FCEBF4]">
                                        <FaShoppingBag
                                            size={22}
                                            className="text-[#783B68]"
                                        />
                                    </div>

                                    <h3 className="mt-4 font-semibold text-[#512B49]">
                                        My Orders
                                    </h3>

                                    <p className="mt-1 text-xs text-gray-500">
                                        Track your orders
                                    </p>

                                    <FaChevronRight
                                        size={12}
                                        className="mt-4 text-[#B783B9] transition group-hover:translate-x-1"
                                    />

                                </button>

                                {/* Wishlist */}
                                <button
                                    onClick={() => navigate("/wishlist")}
                                    className="group rounded-xl border border-[#F0D6E5] p-5 text-left transition-all duration-200 hover:-translate-y-1 hover:border-[#D9A6C5] hover:bg-[#FFF7FA]"
                                >

                                    <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-[#FCEBF4]">
                                        <FaHeart
                                            size={22}
                                            className="text-[#B783B9]"
                                        />
                                    </div>

                                    <h3 className="mt-4 font-semibold text-[#512B49]">
                                        Wishlist
                                    </h3>

                                    <p className="mt-1 text-xs text-gray-500">
                                        View favourite items
                                    </p>

                                    <FaChevronRight
                                        size={12}
                                        className="mt-4 text-[#B783B9] transition group-hover:translate-x-1"
                                    />

                                </button>

                                {/* Cart */}
                                <button
                                    onClick={() => navigate("/cart")}
                                    className="group rounded-xl border border-[#F0D6E5] p-5 text-left transition-all duration-200 hover:-translate-y-1 hover:border-[#D9A6C5] hover:bg-[#FFF7FA]"
                                >

                                    <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-[#FCEBF4]">
                                        <FaShoppingCart
                                            size={22}
                                            className="text-[#783B68]"
                                        />
                                    </div>

                                    <h3 className="mt-4 font-semibold text-[#512B49]">
                                        My Cart
                                    </h3>

                                    <p className="mt-1 text-xs text-gray-500">
                                        View your cart
                                    </p>

                                    <FaChevronRight
                                        size={12}
                                        className="mt-4 text-[#B783B9] transition group-hover:translate-x-1"
                                    />

                                </button>

                            </div>

                        </div>

                    </main>

                </div>

                {/* Footer */}
                <div className="mt-10 border-t border-[#F0D6E5] py-6 text-center">

                    <p className="text-sm text-gray-400">
                        © Velmora. All rights reserved.
                    </p>

                </div>

            </div>

            {/* Logout Popup */}
            {showLogout && (
                <LogoutPopup
                    onCancel={() => setShowLogout(false)}
                    onConfirm={handleLogout}
                />
            )}

        </div>
    );
}

export default Profile;

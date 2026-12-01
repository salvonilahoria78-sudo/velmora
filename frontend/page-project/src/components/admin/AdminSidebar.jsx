import {
    FaSignOutAlt,
    FaTimes,
    FaChevronDown
} from "react-icons/fa";

import { useState } from "react";
import { useNavigate } from "react-router-dom";

function AdminSidebar({
    activePage,
    setActivePage,
    sidebarOpen,
    setSidebarOpen,
    menuItems,
    handleLogout,
}) {

    const navigate = useNavigate();

    const [policiesOpen, setpoliciesOpen] = useState(false);

    return (
        <>
            {/* Mobile Overlay */}
            {sidebarOpen && (
                <div
                    onClick={() => setSidebarOpen(false)}
                    className="fixed inset-0 z-40 bg-black/40 lg:hidden"
                />
            )}

            {/* Sidebar */}
            <aside
                className={`fixed inset-y-0 left-0 z-50 flex h-screen w-64 flex-col overflow-hidden bg-[#272757] text-white transition-transform duration-300 ${
                    sidebarOpen
                        ? "translate-x-0"
                        : "-translate-x-full"
                } lg:translate-x-0`}
            >

                {/* Logo Section */}
                <div className="flex h-20 shrink-0 items-center justify-between border-b border-white/10 px-6">

                    <div
                        onClick={() => navigate("/")}
                        className="flex cursor-pointer items-center gap-3"
                    >

                        <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-gradient-to-br from-fuchsia-500 to-violet-500 text-xl font-extrabold shadow-lg">
                            V
                        </div>

                        <div>
                            <h1 className="text-xl font-extrabold">
                                Velmora
                            </h1>

                            <p className="text-[10px] tracking-[3px] text-purple-200">
                                ADMIN PANEL
                            </p>
                        </div>

                    </div>

                    <button
                        onClick={() => setSidebarOpen(false)}
                        className="lg:hidden"
                        aria-label="Close sidebar"
                    >
                        <FaTimes size={22} />
                    </button>

                </div>

                {/* Menu Section - Scrollable */}
                <div className="min-h-0 flex-1 overflow-y-auto px-5 py-6">

                    <p className="mb-4 px-3 text-xs font-semibold uppercase tracking-widest text-purple-300">
                        Main Menu
                    </p>

                    <nav className="space-y-2">

                        {menuItems.map(({ name, icon: Icon }) => (

                            <div key={name}>

                                <button
                                    onClick={() => {

                                        if (name === "Policies") {

                                            setpoliciesOpen(!policiesOpen);

                                        } else {

                                            setActivePage(name);
                                            setSidebarOpen(false);

                                        }

                                    }}
                                    className={`flex w-full cursor-pointer items-center gap-3 rounded-xl px-4 py-3 text-left text-sm font-medium transition ${
                                        activePage === name ||
                                        (name === "Policies" && policiesOpen)
                                            ? "bg-gradient-to-r from-purple-500 to-fuchsia-500 text-white shadow-lg"
                                            : "text-purple-100 hover:bg-white/10 hover:text-white"
                                    }`}
                                >

                                    <Icon size={20} />

                                    <span className="flex-1 text-left">
                                        {name}
                                    </span>

                                    {name === "Policies" && (

                                        <FaChevronDown
                                            className={`transition-transform ${
                                                policiesOpen
                                                    ? "rotate-180"
                                                    : ""
                                            }`}
                                        />

                                    )}

                                    {activePage === name && (

                                        <span className="ml-auto h-2 w-2 rounded-full bg-white" />

                                    )}

                                </button>

                                {/* Policies Dropdown */}
                                {name === "Policies" && policiesOpen && (

                                    <div className="ml-8 mt-2 space-y-1">

                                        {[
                                            {
                                                label: "Return Policy",
                                                page: "ReturnPolicy"
                                            },
                                            {
                                                label: "Exchange Policy",
                                                page: "ExchangePolicy"
                                            },
                                            {
                                                label: "Privacy Policy",
                                                page: "PrivacyPolicy"
                                            },
                                            {
                                                label: "Shipping Policy",
                                                page: "ShippingPolicy"
                                            },

                                        ].map((policy) => (

                                            <button
                                                key={policy.page}
                                                onClick={() => {
                                                    setActivePage(policy.page);
                                                    setSidebarOpen(false);
                                                }}
                                                className={`w-full rounded-lg px-3 py-2 text-left text-sm transition ${
                                                    activePage === policy.page
                                                        ? "bg-gradient-to-r from-purple-500 to-fuchsia-500 text-white shadow-lg"
                                                        : "text-purple-100 hover:bg-white/10 hover:text-white"
                                                }`}
                                            >
                                                {policy.label}
                                            </button>

                                        ))}

                                    </div>

                                )}

                            </div>

                        ))}

                    </nav>

                </div>

                {/* Bottom Section - Always Visible */}
                <div className="shrink-0 border-t border-white/10 bg-[#272757] p-5">

                    {/* Administrator Profile */}
                    <div className="mb-4 rounded-xl border border-white/10 bg-white/5 p-4">

                        <div className="flex items-center gap-3">

                            <div className="flex h-10 w-10 items-center justify-center rounded-full bg-purple-400/30 font-bold">
                                A
                            </div>

                            <div className="min-w-0">

                                <p className="truncate text-sm font-semibold">
                                    Administrator
                                </p>

                                <p className="truncate text-xs text-purple-200">
                                    admin@velmora.com
                                </p>

                            </div>

                        </div>

                    </div>

                    {/* Logout Button */}
                    <button
                        onClick={handleLogout}
                        className="flex w-full items-center gap-3 rounded-xl bg-red-500/10 px-4 py-3 text-sm font-semibold text-purple-100 transition hover:bg-red-500 hover:text-white"
                    >

                        <FaSignOutAlt size={20} />

                        Logout

                    </button>

                </div>

            </aside>
        </>
    );
}

export default AdminSidebar;
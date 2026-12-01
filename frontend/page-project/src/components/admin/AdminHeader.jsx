
import {
    FaBars,
    FaBell,
    FaSearch,
} from "react-icons/fa";

function AdminHeader({
    activePage,
    setSidebarOpen,
    navigate,
}) {
    return (
        <header className="sticky top-0 z-30 flex h-20 items-center justify-between border-b border-slate-100 bg-white/95 px-4 backdrop-blur-md sm:px-7 lg:px-10">
            <div className="flex items-center gap-3">
                <button
                    onClick={() => setSidebarOpen(true)}
                    className="rounded-lg p-2 text-slate-600 hover:bg-purple-50 lg:hidden"
                    aria-label="Open sidebar"
                >
                    <FaBars size={23} />
                </button>

                <div>
                    <h1 className="text-xl font-bold text-slate-800 sm:text-2xl">
                        {activePage}
                    </h1>

                    <p className="hidden text-xs text-slate-500 sm:block">
                        Welcome back! Here's what's happening with your store.
                    </p>
                </div>
            </div>

            <div className="flex items-center gap-3 sm:gap-5">
                <button
                    onClick={() => navigate("/home")}
                    className="rounded-xl bg-purple-500 px-4 py-2.5 text-sm font-semibold text-white hover:bg-purple-800 cursor-pointer"
                >
                    View Website
                </button>

                <div className="hidden items-center gap-2 rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 md:flex">
                    <FaSearch size={17} className="text-slate-400" />

                    <input
                        type="text"
                        placeholder="Search..."
                        className="w-28 bg-transparent text-sm outline-none placeholder:text-slate-400"
                    />
                </div>

                <button
                    className="relative rounded-xl p-2.5 text-slate-500 transition hover:bg-purple-50 hover:text-purple-600"
                    aria-label="Notifications"
                >
                    <FaBell size={21} />
                </button>

                <div className="hidden h-10 w-10 items-center justify-center rounded-full bg-purple-100 font-bold text-purple-700 sm:flex">
                    A
                </div>
            </div>
        </header>
    );
}

export default AdminHeader;



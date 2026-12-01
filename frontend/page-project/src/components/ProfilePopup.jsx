import { Link } from "react-router-dom";
import { CgProfile } from "react-icons/cg";
import { FaTimes, FaSignOutAlt } from "react-icons/fa";

function ProfilePopup({ user, onClose, onLogout }) {

    return (
        <div
            className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/60 p-4 backdrop-blur-sm"
            onClick={onClose}
        >

            <div
                className="relative w-full max-w-sm rounded-3xl border border-purple-100 bg-white p-8 text-center shadow-2xl"
                onClick={(event) => event.stopPropagation()}
            >

                <button
                    onClick={onClose}
                    aria-label="Close profile popup"
                    className="absolute right-4 top-4 flex h-9 w-9 items-center justify-center rounded-full bg-slate-100 text-slate-500 transition hover:bg-slate-200"
                >
                    <FaTimes />
                </button>

                <div className="mx-auto mb-4 flex h-20 w-20 items-center justify-center rounded-3xl bg-gradient-to-tr from-violet-600 via-purple-600 to-pink-500 text-white shadow-lg">
                    <CgProfile size={48} />
                </div>

                {user ? (
                    <>
                        <h2 className="mb-1 break-words text-2xl font-bold text-slate-900">
                            {user.name}
                        </h2>

                        <p className="mb-6 break-all text-sm text-slate-500">
                            {user.email}
                        </p>

                        <div className="flex flex-col gap-3">

                            <Link
                                to="/profile"
                                onClick={onClose}
                                className="rounded-xl bg-gradient-to-r from-violet-600 to-purple-600 px-4 py-3.5 font-bold text-white transition hover:from-violet-700 hover:to-purple-700"
                            >
                                My Profile
                            </Link>

                            <button
                                onClick={onLogout}
                                className="flex items-center justify-center gap-2 rounded-xl bg-red-50 px-4 py-3.5 font-bold text-red-600 transition hover:bg-red-100"
                            >
                                <FaSignOutAlt />
                                Logout
                            </button>

                        </div>
                    </>
                ) : (
                    <>
                        <h2 className="mb-1 text-2xl font-bold text-slate-900">
                            Welcome to Velmora
                        </h2>

                        <p className="mb-6 text-sm text-slate-500">
                            Sign in or create an account to manage your orders.
                        </p>

                        <div className="flex flex-col gap-3">

                            <Link
                                to="/login"
                                onClick={onClose}
                                className="rounded-xl bg-gradient-to-r from-violet-600 to-purple-600 px-4 py-3.5 font-bold text-white transition hover:from-violet-700 hover:to-purple-700"
                            >
                                Sign In
                            </Link>

                            <Link
                                to="/register"
                                onClick={onClose}
                                className="rounded-xl border border-purple-200 bg-purple-50 px-4 py-3 font-semibold text-purple-700 transition hover:bg-purple-100"
                            >
                                Create Account
                            </Link>

                        </div>
                    </>
                )}

            </div>

        </div>
    );
}

export default ProfilePopup;
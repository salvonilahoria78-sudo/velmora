
function LogoutPopup({ onCancel, onConfirm }) {
    return (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-[#38291F]/50 px-4 backdrop-blur-sm">

            <div className="w-full max-w-sm rounded-2xl border border-[#E8DDD0] bg-white p-7 shadow-2xl">

                {/* Icon */}
                <div className="mx-auto mb-5 flex h-16 w-16 items-center justify-center rounded-full bg-[#F3EAE0]">

                    <svg
                        xmlns="http://www.w3.org/2000/svg"
                        fill="none"
                        viewBox="0 0 24 24"
                        strokeWidth={1.7}
                        stroke="currentColor"
                        className="h-8 w-8 text-[#80634F]"
                    >
                        <path
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            d="M15.75 9V5.25A2.25 2.25 0 0013.5 3h-6A2.25 2.25 0 005.25 5.25v13.5A2.25 2.25 0 007.5 21h6a2.25 2.25 0 002.25-2.25V15"
                        />
                        <path
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            d="M18 15l3-3m0 0l-3-3m3 3H9"
                        />
                    </svg>

                </div>

                {/* Heading */}
                <h2 className="text-center text-xl font-bold text-[#49382D]">
                    Ready to Leave?
                </h2>

                {/* Description */}
                <p className="mt-2 text-center text-sm leading-6 text-[#897C70]">
                    Are you sure you want to logout from your Velmora account?
                    You will need to login again to access your account.
                </p>

                {/* Buttons */}
                <div className="mt-7 flex justify-center gap-3">

                    <button
                        type="button"
                        onClick={onCancel}
                        className="rounded-lg border border-[#DCCBBB] px-5 py-2.5 text-sm font-semibold text-[#594238] transition hover:bg-[#F3EAE0]"
                    >
                        Cancel
                    </button>

                    <button
                        type="button"
                        onClick={onConfirm}
                        className="rounded-lg bg-[#594238] px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-[#38291F]"
                    >
                        Yes, Logout
                    </button>

                </div>

            </div>

        </div>
    );
}

export default LogoutPopup;

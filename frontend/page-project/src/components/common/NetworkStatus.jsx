import { useEffect, useState } from "react";
import { FaWifi, FaSyncAlt } from "react-icons/fa";

function NetworkStatus() {

    const [isOnline, setIsOnline] = useState(navigator.onLine);

    useEffect(() => {

        const handleOnline = () => setIsOnline(true);
        const handleOffline = () => setIsOnline(false);

        window.addEventListener("online", handleOnline);
        window.addEventListener("offline", handleOffline);

        return () => {
            window.removeEventListener("online", handleOnline);
            window.removeEventListener("offline", handleOffline);
        };

    }, []);

    const handleRetry = () => {
        window.location.reload();
    };

    if (isOnline) return null;

    return (

        <div className="fixed inset-0 z-[999999] flex items-center justify-center bg-[#FFF7FA] px-5 py-8">

            {/* Background Glow */}
            <div className="pointer-events-none absolute -left-20 top-10 h-80 w-80 rounded-full bg-[#FCE7F3] opacity-70 blur-[100px]"></div>

            <div className="pointer-events-none absolute -bottom-20 -right-10 h-96 w-96 rounded-full bg-[#F3E8FF] opacity-70 blur-[110px]"></div>

            {/* Offline Card */}
            <div className="relative w-full max-w-lg rounded-[32px] border border-[#F0D6E5] bg-white px-7 py-12 text-center shadow-2xl shadow-[#A04478]/10 sm:px-12">

                {/* Velmora Logo */}
                <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl bg-gradient-to-br from-[#A04478] to-[#8651A8] text-3xl font-black text-white shadow-lg shadow-[#A04478]/20">
                    V
                </div>

                <h1 className="mt-7 text-3xl font-extrabold text-[#512B49] sm:text-4xl">
                    No <span className="bg-gradient-to-r from-[#A04478] to-[#8651A8] bg-clip-text text-transparent">Internet!</span>
                </h1>

                <p className="mt-3 text-xs font-semibold tracking-[0.2em] text-[#A17A95]">
                    CONNECTION LOST
                </p>

                <div className="mt-9 rounded-2xl border border-[#F0D6E5] bg-[#FFF7FA] p-6 text-left">

                    <p className="mb-5 font-bold text-[#512B49]">
                        Please try:
                    </p>

                    <div className="space-y-5 text-sm text-[#8A6A80]">

                        <p className="flex items-center gap-3">
                            <FaWifi className="text-[#A04478]" />
                            Check your internet connection
                        </p>

                        <p className="flex items-center gap-3">
                            <FaWifi className="text-[#A04478]" />
                            Reconnect to your Wi-Fi
                        </p>

                        <p className="flex items-center gap-3">
                            <FaWifi className="text-[#A04478]" />
                            Check your network settings
                        </p>

                    </div>

                </div>

                {/* Retry Button */}
                <button
                    onClick={handleRetry}
                    className="mt-8 flex w-full cursor-pointer items-center justify-center gap-3 rounded-xl bg-gradient-to-r from-[#A04478] to-[#8651A8] px-5 py-4 text-sm font-bold tracking-widest text-white shadow-lg shadow-[#A04478]/20 transition duration-300 hover:-translate-y-1 hover:shadow-xl"
                >
                    <FaSyncAlt />
                    RETRY CONNECTION
                </button>

                <p className="mt-8 text-xs font-semibold tracking-[0.15em] text-[#A17A95]">
                    WAITING FOR NETWORK CONNECTION...
                </p>

                <p className="mt-4 text-sm font-medium text-[#A04478]">
                    Velmora – Beauty Begins Here
                </p>

            </div>

        </div>

    );
}

export default NetworkStatus;
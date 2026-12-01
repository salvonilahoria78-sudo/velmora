import { FaClock, FaCheckCircle } from "react-icons/fa";

function AdminFooter() {
return ( <footer className="mt-10 border-t border-slate-200 py-6"> <div className="flex flex-col items-center justify-between gap-4 text-xs text-slate-500 sm:flex-row">


            {/* Copyright */}
            <p className="text-center">
                © 2026 <span className="font-semibold text-purple-700">Velmora Lifestyle</span>.
                All rights reserved.
            </p>

            {/* Dashboard and Version */}
            <div className="flex flex-wrap items-center justify-center gap-3">
                <span className="flex items-center gap-1">
                    <FaClock size={13} />
                    Admin Dashboard
                </span>

                <span className="text-slate-300">|</span>

                <span>Version 1.0.0</span>
            </div>

            {/* System Status */}
            <div className="flex items-center gap-2 rounded-full bg-green-50 px-3 py-2 text-green-700">
                <FaCheckCircle size={14} />
                <span className="font-semibold">System Online</span>
            </div>

        </div>
    </footer>
);

}

export default AdminFooter;

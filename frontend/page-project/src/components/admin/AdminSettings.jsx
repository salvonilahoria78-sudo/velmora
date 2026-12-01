import { FaCog } from "react-icons/fa";

function AdminSettings() {
return ( <section className="rounded-2xl border border-slate-100 bg-white p-6 shadow-sm"> <FaCog size={38} className="text-purple-600" />


        <h2 className="mt-4 text-2xl font-bold text-slate-800">
            Settings
        </h2>

        <p className="mt-2 text-sm text-slate-500">
            Admin account and store settings can be added here later.
        </p>
    </section>
);


}

export default AdminSettings;

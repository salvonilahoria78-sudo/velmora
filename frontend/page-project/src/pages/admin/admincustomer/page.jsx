
import { useEffect, useState } from "react";
import axios from "axios";
import { FaUsers, FaEye, FaEnvelope, FaShoppingBag } from "react-icons/fa";
import { toast } from "react-toastify";
    const api = import.meta.env.VITE_API_URL;


function AdminCustomers() {

    const [customers, setCustomers] = useState([]);
    const [loading, setLoading] = useState(true);

    // Fetch customers from backend
    const fetchCustomers = async () => {
        try {
           const token = localStorage.getItem("token");

            const { data } = await axios.get(
            `${api}/api/admin/customers`,
                {
                    headers: {
                        Authorization: `Bearer ${token}`
                    }
                }
            );

            setCustomers(data.customers || []);

        } catch (error) {
            console.error("Customers fetch error:", error);

            toast.error(
                error.response?.data?.message || "Failed to load customers"
            );

        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchCustomers();
    }, []);

    return (
        <section className="rounded-2xl border border-slate-100 bg-white p-6 shadow-sm">

            {/* Heading */}
            <div className="mb-6 flex flex-wrap items-center justify-between gap-3">

                <div>
                    <h2 className="text-2xl font-bold text-slate-800">
                        Customer Management
                    </h2>

                    <p className="mt-1 text-sm text-slate-500">
                        Manage all your Velmora customers.
                    </p>
                </div>

                <div className="flex items-center gap-2 rounded-xl bg-pink-50 px-4 py-3">
                    <FaUsers className="text-pink-600" />

                    <span className="font-semibold text-pink-700">
                        Total: {customers.length}
                    </span>
                </div>

            </div>

            {/* Loading */}
            {loading ? (

                <div className="py-12 text-center text-slate-500">
                    Loading customers...
                </div>

            ) : customers.length === 0 ? (

                <div className="py-12 text-center">

                    <FaUsers className="mx-auto mb-3 text-4xl text-slate-300" />

                    <h3 className="text-lg font-semibold text-slate-700">
                        No customers yet
                    </h3>

                    <p className="mt-1 text-sm text-slate-500">
                        Registered customers will appear here.
                    </p>

                </div>

            ) : (

                <div className="overflow-x-auto">

                    <table className="w-full min-w-[700px] text-left">

                        <thead>
                            <tr className="border-b border-slate-100 bg-slate-50 text-sm text-slate-500">

                                <th className="px-4 py-4">Customer</th>

                                <th className="px-4 py-4">Email</th>

                                <th className="px-4 py-4">Registered Date</th>

                                <th className="px-4 py-4">Total Orders</th>

                            </tr>
                        </thead>

                        <tbody>

                            {customers.map((customer) => (

                                <tr
                                    key={customer._id}
                                    className="border-b border-slate-100 transition hover:bg-pink-50/40"
                                >

                                    {/* Customer Name */}
                                    <td className="px-4 py-4">

                                        <div className="flex items-center gap-3">

                                            <div className="flex h-10 w-10 items-center justify-center rounded-full bg-pink-100 font-bold text-pink-700">
                                                {customer.name?.charAt(0)?.toUpperCase() || "U"}
                                            </div>

                                            <span className="font-semibold text-slate-700">
                                                {customer.name || "Unknown"}
                                            </span>

                                        </div>

                                    </td>

                                    {/* Email */}
                                    <td className="px-4 py-4">

                                        <div className="flex items-center gap-2 text-sm text-slate-600">
                                            <FaEnvelope className="text-pink-400" />
                                            {customer.email}
                                        </div>

                                    </td>

                                    {/* Registration Date */}
                                    <td className="px-4 py-4 text-sm text-slate-600">

                                        {customer.createdAt
                                            ? new Date(customer.createdAt).toLocaleDateString("en-IN")
                                            : "N/A"}

                                    </td>

                                    {/* Total Orders */}
                                    <td className="px-4 py-4">

                                        <span className="inline-flex items-center gap-2 rounded-lg bg-purple-50 px-3 py-2 text-sm font-semibold text-purple-700">

                                            <FaShoppingBag />

                                            {customer.totalOrders || 0}

                                        </span>

                                    </td>

                                </tr>

                            ))}

                        </tbody>

                    </table>

                </div>

            )}

        </section>
    );
}

export default AdminCustomers;
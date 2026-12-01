
import { useEffect, useState } from "react";
import axios from "axios";
import { FaPlus, FaEdit, FaTrash } from "react-icons/fa";
import { useNavigate } from "react-router-dom";
import { toast } from "react-toastify";

const API = `${import.meta.env.VITE_API_URL}/api/coupons`;
const api = import.meta.env.VITE_API_URL;

function CouponPage() {
    const [coupons, setCoupons] = useState([]);
    const navigate = useNavigate();

    // GET ALL COUPONS
    const fetchCoupons = async () => {
        try {
            const res = await axios.get(API);
            setCoupons(res.data.coupons);
        } catch (error) {
            toast.error("Failed to fetch coupons");
        }
    };

    useEffect(() => {
        fetchCoupons();
    }, []);

    // DELETE COUPON
    const handleDelete = async (id) => {
        if (!window.confirm("Are you sure you want to delete this coupon?")) {
            return;
        }

        try {
            const res = await axios.delete(`${API}/${id}`);
            toast.success(res.data.message);
            fetchCoupons();
        } catch (error) {
            toast.error("Failed to delete coupon");
        }
    };

    return (
        <div className="p-6">

            {/* HEADER */}
            <div className="flex justify-between items-center mb-6">

                <div>
                    <h1 className="text-2xl font-bold text-[#272757]">
                        Coupon Management
                    </h1>

                    <p className="text-gray-500 text-sm mt-1">
                        Manage your store coupons
                    </p>
                </div>

                <button
                    onClick={() => navigate("/admin/add-coupon")}
                    className="flex items-center gap-2 bg-[#272757] text-white px-4 py-2 rounded-lg hover:bg-[#3b3b7a]"
                >
                    <FaPlus />
                    Add Coupon
                </button>

            </div>

            {/* COUPON TABLE */}
            <div className="bg-white rounded-xl shadow overflow-x-auto">

                <table className="w-full text-left">

                    <thead className="bg-[#272757] text-white">

                        <tr>
                            <th className="p-4">Coupon Code</th>
                            <th className="p-4">Coupon Type</th>
                            <th className="p-4">Customer Type</th>
                            <th className="p-4">Discount</th>
                            <th className="p-4">Usage Limit</th>
                            <th className="p-4">Status</th>
                            <th className="p-4">Actions</th>
                        </tr>

                    </thead>

                    <tbody>

                        {coupons.length === 0 ? (

                            <tr>
                                <td colSpan="7" className="text-center p-6 text-gray-500">
                                    No coupons found
                                </td>
                            </tr>

                        ) : (

                            coupons.map((coupon) => (

                                <tr key={coupon._id} className="border-b">

                                    <td className="p-4 font-semibold">
                                        {coupon.couponCode}
                                    </td>

                                    <td className="p-4">
                                        {coupon.couponType}
                                    </td>

                                    <td className="p-4">
                                        {coupon.customerType}
                                    </td>

                                    <td className="p-4">
                                        {coupon.discountType === "percentage"
                                            ? `${coupon.discountValue}%`
                                            : `₹${coupon.discountValue}`}
                                    </td>

                                    <td className="p-4">
                                        {coupon.usedCount}/{coupon.usageLimit}
                                    </td>

                                    <td className="p-4">
                                        <span className={`px-3 py-1 rounded-full text-sm ${
                                            coupon.isActive
                                                ? "bg-green-100 text-green-700"
                                                : "bg-red-100 text-red-700"
                                        }`}>
                                            {coupon.isActive ? "Active" : "Inactive"}
                                        </span>
                                    </td>

                                    <td className="p-4">

                                        <div className="flex gap-3">

                                            <button
                                                onClick={() => navigate("/admin/add-coupon", {
                                                    state: { coupon }
                                                })}
                                                className="text-blue-600"
                                            >
                                                <FaEdit />
                                            </button>

                                            <button
                                                onClick={() => handleDelete(coupon._id)}
                                                className="text-red-600"
                                            >
                                                <FaTrash />
                                            </button>

                                        </div>

                                    </td>

                                </tr>

                            ))

                        )}

                    </tbody>

                </table>

            </div>

        </div>
    );
}

export default CouponPage;


import { useEffect, useState } from "react";
import axios from "axios";
import { toast } from "react-toastify";

function DiscountPage({ onAddDiscount, onEditDiscount }) {
const [discounts, setDiscounts] = useState([]);
const [loading, setLoading] = useState(true);
const [error, setError] = useState("");
const api = import.meta.env.VITE_API_URL;

const API = `${api}/api/discounts`;

const fetchDiscounts = async () => {
    try {
        setLoading(true);

        const response = await axios.get(API);

        const data =
            response.data.discounts ??
            response.data.Discounts ??
            response.data;

        setDiscounts(Array.isArray(data) ? data : []);
        setError("");
    } catch (err) {
        console.error("Discount fetch error:", err);
        setError("Discounts could not be loaded.");
    } finally {
        setLoading(false);
    }
};

useEffect(() => {
    fetchDiscounts();
}, []);

// Delete discount
const handleDelete = async (id) => {
    const confirmed = window.confirm(
        "Kya aap is discount ko delete karna chahte hain?"
    );

    if (!confirmed) return;

    try {
        await axios.delete(`${API}/${id}`);

        toast.success("Discount successfully deleted!");
        await fetchDiscounts();
    } catch (err) {
        console.error("Delete error:", err);

        toast.error(
            err.response?.data?.message ||
            "Discount could not be deleted."
        );
    }
};

// Product name
const getProductName = (discount) => {
    if (
        discount.product &&
        typeof discount.product === "object"
    ) {
        return discount.product.name || "Product name unavailable";
    }

    return "Product name unavailable";
};

// Date aur time format
const formatDate = (date) => {
    if (!date) return "-";

    return new Date(date).toLocaleString("en-IN", {
        day: "2-digit",
        month: "2-digit",
        year: "numeric",
        hour: "2-digit",
        minute: "2-digit",
        hour12: true,
    });
};

if (loading) {
    return (
        <div className="flex min-h-64 flex-col items-center justify-center gap-3 text-gray-500">
            <div className="h-10 w-10 animate-spin rounded-full border-4 border-purple-100 border-t-purple-600"></div>
            <p>Loading discounts...</p>
        </div>
    );
}

return (
    <div className="w-full min-w-0 bg-gray-50 p-4 sm:p-6 lg:p-8">

        {/* Heading and Add button */}
        <div className="mb-7 flex flex-col justify-between gap-4 sm:flex-row sm:items-center">

            <div>
                <h2 className="text-2xl font-bold text-[#272757] sm:text-3xl">
                    Discount Management
                </h2>

                <p className="mt-2 text-sm text-gray-500">
                    Manage your product discounts here.
                </p>
            </div>

            <button
                type="button"
                onClick={onAddDiscount}
                className="inline-flex items-center justify-center gap-2 self-start rounded-lg bg-purple-600 px-5 py-3 text-sm font-semibold text-white shadow-sm transition hover:-translate-y-0.5 hover:bg-purple-700 hover:shadow-md sm:self-auto"
            >
                <span className="text-lg leading-none">+</span>
                Add Discount
            </button>
        </div>

        {/* Error message */}
        {error && (
            <div className="mb-5 flex flex-wrap items-center justify-between gap-3 rounded-lg border border-red-200 bg-red-50 p-4 text-sm text-red-700">
                <span>{error}</span>

                <button
                    type="button"
                    onClick={fetchDiscounts}
                    className="rounded-md bg-red-600 px-4 py-2 font-semibold text-white hover:bg-red-700"
                >
                    Retry
                </button>
            </div>
        )}

        {/* Summary card */}
        <div className="mb-6 grid grid-cols-1 gap-4 sm:grid-cols-2">

            <div className="rounded-xl border border-purple-100 bg-white p-5 shadow-sm">
                <p className="text-sm font-medium text-gray-500">
                    Total Discounts
                </p>

                <p className="mt-2 text-3xl font-bold text-[#272757]">
                    {discounts.length}
                </p>
            </div>

            <div className="rounded-xl border border-green-100 bg-white p-5 shadow-sm">
                <p className="text-sm font-medium text-gray-500">
                    Active Discounts
                </p>

                <p className="mt-2 text-3xl font-bold text-green-600">
                    {discounts.filter(
                        (discount) => discount.isActive
                    ).length}
                </p>
            </div>
        </div>

        {/* Table */}
        <div className="overflow-hidden rounded-xl border border-gray-200 bg-white shadow-sm">

            <div className="border-b border-gray-100 px-5 py-4 sm:px-6">
                <h3 className="font-semibold text-[#272757]">
                    All Discounts
                </h3>

                <p className="mt-1 text-xs text-gray-500">
                    View and manage your product promotions.
                </p>
            </div>

            <div className="w-full overflow-x-auto">
                <table className="w-full min-w-[850px] border-collapse text-left">

                    <thead className="bg-purple-50">
                        <tr>
                            <th className="px-5 py-4 text-xs font-bold uppercase tracking-wide text-purple-900">
                                Discount Name
                            </th>

                            <th className="px-5 py-4 text-xs font-bold uppercase tracking-wide text-purple-900">
                                Product
                            </th>

                            <th className="px-5 py-4 text-xs font-bold uppercase tracking-wide text-purple-900">
                                Percentage
                            </th>

                            <th className="px-5 py-4 text-xs font-bold uppercase tracking-wide text-purple-900">
                                Start Date
                            </th>

                            <th className="px-5 py-4 text-xs font-bold uppercase tracking-wide text-purple-900">
                                End Date
                            </th>

                            <th className="px-5 py-4 text-xs font-bold uppercase tracking-wide text-purple-900">
                                Status
                            </th>

                            <th className="px-5 py-4 text-xs font-bold uppercase tracking-wide text-purple-900">
                                Actions
                            </th>
                        </tr>
                    </thead>

                    <tbody className="divide-y divide-gray-100">

                        {discounts.length === 0 ? (
                            <tr>
                                <td
                                    colSpan="7"
                                    className="px-5 py-12 text-center text-sm text-gray-500"
                                >
                                    <p className="mb-2 text-3xl">🏷️</p>
                                    No discounts found.
                                </td>
                            </tr>
                        ) : (
                            discounts.map((discount) => (
                                <tr
                                    key={discount._id}
                                    className="transition hover:bg-purple-50/40"
                                >
                                    <td className="px-5 py-4 text-sm font-semibold text-[#272757]">
                                        {discount.name}
                                    </td>

                                    <td className="px-5 py-4 text-sm text-gray-600">
                                        {getProductName(discount)}
                                    </td>

                                    <td className="px-5 py-4">
                                        <span className="inline-flex rounded-md bg-purple-100 px-3 py-1.5 text-xs font-bold text-purple-700">
                                            {discount.percentage}% OFF
                                        </span>
                                    </td>

                                    <td className="whitespace-nowrap px-5 py-4 text-sm text-gray-600">
                                        {formatDate(discount.startDate)}
                                    </td>

                                    <td className="whitespace-nowrap px-5 py-4 text-sm text-gray-600">
                                        {formatDate(discount.endDate)}
                                    </td>

                                    <td className="px-5 py-4">
                                        <span
                                            className={
                                                discount.isActive
                                                    ? "inline-flex rounded-full bg-green-100 px-3 py-1.5 text-xs font-semibold text-green-700"
                                                    : "inline-flex rounded-full bg-gray-100 px-3 py-1.5 text-xs font-semibold text-gray-600"
                                            }
                                        >
                                            {discount.isActive
                                                ? "Active"
                                                : "Inactive"}
                                        </span>
                                    </td>

                                    <td className="px-5 py-4">
                                        <div className="flex items-center gap-2">

                                            <button
                                                type="button"
                                                onClick={() =>
                                                    onEditDiscount(discount)
                                                }
                                                className="rounded-md bg-purple-100 px-3 py-2 text-xs font-semibold text-purple-700 transition hover:bg-purple-200"
                                            >
                                                Edit
                                            </button>

                                            <button
                                                type="button"
                                                onClick={() =>
                                                    handleDelete(discount._id)
                                                }
                                                className="rounded-md bg-red-50 px-3 py-2 text-xs font-semibold text-red-600 transition hover:bg-red-100"
                                            >
                                                Delete
                                            </button>

                                        </div>
                                    </td>
                                </tr>
                            ))
                        )}

                    </tbody>
                </table>
            </div>

            <div className="border-t border-gray-100 bg-gray-50 px-5 py-3">
                <p className="text-xs text-gray-500">
                    Showing {discounts.length} discount(s)
                </p>
            </div>

        </div>
    </div>
);


}

export default DiscountPage;


import { useEffect, useState } from "react";
import axios from "axios";
import {
    FaShoppingCart, FaBox, FaUser, FaEye, FaTimes,
    FaMapMarkerAlt, FaPhone, FaCreditCard, FaTag
} from "react-icons/fa";
import { toast } from "react-toastify";

function AdminOrders() {
    const api = import.meta.env.VITE_API_URL;
    const [orders, setOrders] = useState([]);
    const [loading, setLoading] = useState(true);
    const [selectedOrder, setSelectedOrder] = useState(null);

    const fetchOrders = async () => {
        try {
            const token = localStorage.getItem("token");
            const { data } = await axios.get(`${api}/api/admin/orders`, {
                headers: { Authorization: `Bearer ${token}` }
            });
            setOrders(data.orders || []);
        } catch (error) {
            console.error(error);
            toast.error(error.response?.data?.message || "Failed to load orders");
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchOrders();
    }, []);

    const formatDate = date =>
        date ? new Date(date).toLocaleString("en-IN") : "N/A";

    // Amounts are stored in rupees, not paise
    const formatAmount = amount =>
        new Intl.NumberFormat("en-IN", {
            style: "currency",
            currency: "INR",
            minimumFractionDigits: 2
        }).format(Number(amount) || 0);

    const getStatusColor = status => ({
        pending: "bg-yellow-100 text-yellow-700",
        processing: "bg-blue-100 text-blue-700",
        shipped: "bg-purple-100 text-purple-700",
        delivered: "bg-green-100 text-green-700",
        cancelled: "bg-red-100 text-red-700",
        paid: "bg-green-100 text-green-700",
        failed: "bg-red-100 text-red-700"
    }[status] || "bg-slate-100 text-slate-600");

    return (
        <section className="rounded-2xl border border-slate-100 bg-white p-6 shadow-sm">
            <div className="mb-6 flex flex-wrap items-center justify-between gap-4">
                <div>
                    <h2 className="text-2xl font-bold text-slate-800">All Orders</h2>
                    <p className="mt-2 text-sm text-slate-500">Manage customer orders here.</p>
                </div>
                <div className="flex items-center gap-2 rounded-xl bg-pink-50 px-4 py-3">
                    <FaShoppingCart className="text-pink-600" />
                    <span className="font-semibold text-pink-700">Total Orders: {orders.length}</span>
                </div>
            </div>

            {loading ? (
                <div className="py-12 text-center text-slate-500">Loading orders...</div>
            ) : orders.length === 0 ? (
                <div className="py-12 text-center">
                    <FaShoppingCart className="mx-auto mb-3 text-4xl text-slate-300" />
                    <h3 className="text-lg font-semibold text-slate-700">No orders yet</h3>
                    <p className="mt-1 text-sm text-slate-500">Orders will appear here after customers place their orders.</p>
                </div>
            ) : (
                <div className="overflow-x-auto">
                    <table className="w-full min-w-[1100px] text-left">
                        <thead>
                            <tr className="border-b bg-slate-50 text-sm text-slate-500">
                                {["Order ID", "Customer", "Products", "Order Date", "Amount", "Payment", "Order Status", "Action"].map(item => (
                                    <th key={item} className="px-4 py-4">{item}</th>
                                ))}
                            </tr>
                        </thead>
                        <tbody>
                            {orders.map(order => (
                                <tr key={order._id} className="border-b border-slate-100 hover:bg-pink-50/40">
                                    <td className="px-4 py-4 font-semibold text-pink-700">
                                        {order.orderNumber || order._id?.slice(-8).toUpperCase()}
                                    </td>
                                    <td className="px-4 py-4">
                                        <div className="flex items-center gap-2">
                                            <FaUser className="text-slate-400" />
                                            <div>
                                                <p className="font-semibold text-slate-700">{order.user?.name || "Unknown"}</p>
                                                <p className="text-xs text-slate-500">{order.user?.email || "N/A"}</p>
                                            </div>
                                        </div>
                                    </td>
                                    <td className="px-4 py-4 text-sm text-slate-600">
                                        <FaBox className="mr-2 inline text-pink-400" />
                                        {order.products?.reduce((sum, item) => sum + Number(item.quantity || 0), 0) || 0} Items
                                    </td>
                                    <td className="px-4 py-4 text-sm text-slate-600">{formatDate(order.createdAt)}</td>
                                    <td className="px-4 py-4 font-semibold text-slate-700">{formatAmount(order.totalAmount)}</td>
                                    <td className="px-4 py-4">
                                        <span className={`rounded-lg px-3 py-2 text-xs font-semibold capitalize ${getStatusColor(order.paymentStatus)}`}>
                                            {order.paymentStatus}
                                        </span>
                                    </td>
                                    <td className="px-4 py-4">
                                        <span className={`rounded-lg px-3 py-2 text-xs font-semibold capitalize ${getStatusColor(order.orderStatus)}`}>
                                            {order.orderStatus}
                                        </span>
                                    </td>
                                    <td className="px-4 py-4">
                                        <button onClick={() => setSelectedOrder(order)} className="flex items-center gap-2 rounded-lg bg-pink-100 px-4 py-2 text-sm font-semibold text-pink-700 hover:bg-pink-200">
                                            <FaEye /> View
                                        </button>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            )}

            {selectedOrder && (
                <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4">
                    <div className="max-h-[90vh] w-full max-w-4xl overflow-y-auto rounded-2xl bg-white shadow-xl">
                        <div className="sticky top-0 flex items-center justify-between border-b bg-white p-5">
                            <div>
                                <h2 className="text-xl font-bold text-slate-800">Order Details</h2>
                                <p className="mt-1 text-sm text-pink-600">
                                    {selectedOrder.orderNumber || selectedOrder._id}
                                </p>
                            </div>
                            <button onClick={() => setSelectedOrder(null)} className="rounded-lg bg-slate-100 p-2 text-slate-600">
                                <FaTimes />
                            </button>
                        </div>

                        <div className="space-y-6 p-6">
                            <div className="rounded-xl border p-5">
                                <h3 className="mb-4 flex items-center gap-2 text-lg font-bold">
                                    <FaUser className="text-pink-500" /> Customer Details
                                </h3>
                                <div className="grid gap-3 sm:grid-cols-2">
                                    <p>Name: <b>{selectedOrder.user?.name || "N/A"}</b></p>
                                    <p>Email: <b>{selectedOrder.user?.email || "N/A"}</b></p>
                                    <p>Phone: <b>{selectedOrder.shippingAddress?.phone || "N/A"}</b></p>
                                    <p>Order Date: <b>{formatDate(selectedOrder.createdAt)}</b></p>
                                </div>
                            </div>

                            <div className="rounded-xl border p-5">
                                <h3 className="mb-4 flex items-center gap-2 text-lg font-bold">
                                    <FaBox className="text-pink-500" /> Purchased Products
                                </h3>
                                {selectedOrder.products?.length ? selectedOrder.products.map((item, index) => (
                                    <div key={item._id || index} className="flex flex-wrap items-center gap-4 border-b py-4 last:border-0">
                                        {item.product?.image && (
                                            <img src={item.product.image} alt={item.product.name} className="h-16 w-16 rounded-lg border object-cover" />
                                        )}
                                        <div className="flex-1">
                                            <p className="font-semibold">{item.product?.name || "Product"}</p>
                                            <p className="text-sm text-slate-500">Quantity: {item.quantity}</p>
                                        </div>
                                        <p>{formatAmount(item.price)}</p>
                                        <p className="font-bold text-pink-700">
                                            {formatAmount(Number(item.price) * Number(item.quantity))}
                                        </p>
                                    </div>
                                )) : (
                                    <p className="text-sm text-slate-500">Product details not available.</p>
                                )}
                            </div>

                            <div className="rounded-xl border p-5">
                                <h3 className="mb-4 flex items-center gap-2 text-lg font-bold">
                                    <FaMapMarkerAlt className="text-pink-500" /> Shipping Address
                                </h3>
                                <p className="font-semibold">{selectedOrder.shippingAddress?.name || "N/A"}</p>
                                <p className="mt-2 text-sm text-slate-600">{selectedOrder.shippingAddress?.address || "Address not available"}</p>
                                <p className="text-sm text-slate-600">
                                    {selectedOrder.shippingAddress?.city}
                                    {selectedOrder.shippingAddress?.state && `, ${selectedOrder.shippingAddress.state}`}
                                    {selectedOrder.shippingAddress?.pincode && ` - ${selectedOrder.shippingAddress.pincode}`}
                                </p>
                                <p className="mt-2 flex items-center gap-2 text-sm text-slate-600">
                                    <FaPhone /> {selectedOrder.shippingAddress?.phone || "N/A"}
                                </p>
                            </div>

                            <div className="rounded-xl border p-5">
                                <h3 className="mb-4 flex items-center gap-2 text-lg font-bold">
                                    <FaCreditCard className="text-pink-500" /> Payment Details
                                </h3>
                                <div className="grid gap-3 sm:grid-cols-2">
                                    <p>Payment Status: <b className="capitalize">{selectedOrder.paymentStatus}</b></p>
                                    <p>Payment ID: <b className="break-all">{selectedOrder.paymentIntentId || "Not available"}</b></p>
                                    <p>Order Status: <b className="capitalize">{selectedOrder.orderStatus}</b></p>
                                    <p>Currency: <b>{selectedOrder.currency?.toUpperCase() || "INR"}</b></p>
                                </div>
                            </div>

                            <div className="rounded-xl border p-5">
                                <h3 className="mb-4 flex items-center gap-2 text-lg font-bold">
                                    <FaTag className="text-pink-500" /> Coupon Details
                                </h3>
                                <p>Coupon Code: <b>{selectedOrder.couponCode || "No coupon used"}</b></p>
                                <p className="mt-2">
                                    Discount: <b className="text-green-600">{formatAmount(selectedOrder.discountAmount)}</b>
                                </p>
                            </div>

                            <div className="space-y-3 rounded-xl bg-pink-50 p-5">
                                <div className="flex justify-between">
                                    <span>Total Amount</span>
                                    <b>{formatAmount(selectedOrder.totalAmount)}</b>
                                </div>
                                <div className="flex justify-between">
                                    <span>Discount</span>
                                    <b className="text-green-600">-{formatAmount(selectedOrder.discountAmount)}</b>
                                </div>
                                <div className="flex justify-between border-t border-pink-200 pt-3">
                                    <span className="text-lg font-bold">Final Order Amount</span>
                                    <span className="text-2xl font-bold text-pink-700">
                                        {formatAmount(selectedOrder.finalAmount ?? (Number(selectedOrder.totalAmount || 0) - Number(selectedOrder.discountAmount || 0)))}
                                    </span>
                                </div>
                            </div>
                        </div>

                        <div className="border-t p-5 text-right">
                            <button onClick={() => setSelectedOrder(null)} className="rounded-lg bg-pink-600 px-6 py-2 font-semibold text-white hover:bg-pink-700">
                                Close
                            </button>
                        </div>
                    </div>
                </div>
            )}
        </section>
    );
}

export default AdminOrders;

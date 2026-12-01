
import { useEffect, useState } from "react";
import axios from "axios";
import BackButton from "../components/common/backbutton";

function MyOrders() {
    const api = import.meta.env.VITE_API_URL;

    const [orders, setOrders] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchOrders = async () => {
            try {
                const token = localStorage.getItem("token");

                const response = await axios.get(
                    `${api}/api/orders/my-orders`,
                    {
                        headers: {
                            Authorization: `Bearer ${token}`
                        }
                    }
                );

                setOrders(response.data.orders || []);

            } catch (error) {
                console.error("Orders fetch error:", error);
            } finally {
                setLoading(false);
            }
        };

        fetchOrders();
    }, []);

    if (loading) {
        return (
            <div className="text-center py-20">
                Loading your orders...
            </div>
        );
    }

    return (
        <div className="min-h-screen bg-[#FFF7FA] py-10 px-4">

            <div className="max-w-5xl mx-auto">
                <BackButton/>

                <h1 className="text-3xl font-bold text-[#512B49] mb-2">
                    My Orders
                </h1>

                <p className="text-gray-600 mb-8">
                    View your order history and payment details.
                </p>

                {orders.length === 0 ? (
                    <div className="bg-white rounded-xl p-8 text-center shadow-sm">
                        <h2 className="text-xl font-semibold text-[#512B49]">
                            No orders yet
                        </h2>

                        <p className="text-gray-500 mt-2">
                            Your orders will appear here.
                        </p>
                    </div>
                ) : (

                    <div className="space-y-6">

                        {orders.map((order) => (

                            <div
                                key={order._id}
                                className="bg-white rounded-xl shadow-sm p-5 border border-pink-100"
                            >

                                <div className="flex flex-wrap justify-between gap-4 mb-4">

                                    <div>
                                        <p className="font-semibold text-[#512B49]">
                                            Order: {order.orderNumber || order._id}
                                        </p>

                                        <p className="text-sm text-gray-500 mt-1">
                                            {new Date(order.createdAt).toLocaleDateString()}
                                        </p>
                                    </div>

                                    <div>
                                        <p className="text-sm">
                                            Payment:
                                            <span className="font-semibold ml-1">
                                                {order.paymentStatus}
                                            </span>
                                        </p>

                                        <p className="text-sm mt-1">
                                            Order Status:
                                            <span className="font-semibold ml-1">
                                                {order.orderStatus}
                                            </span>
                                        </p>
                                    </div>

                                </div>

                                <div className="border-t border-pink-100 pt-4 space-y-4">

                                    {order.products.map((item, index) => (

                                        <div
                                            key={item._id || index}
                                            className="flex gap-4 items-center"
                                        >

                                            {item.product?.image && (
                                                <img
                                                    src={item.product.image}
                                                    alt={item.product.name}
                                                    className="w-20 h-20 object-cover rounded-lg"
                                                />
                                            )}

                                            <div>
                                                <h3 className="font-semibold text-[#512B49]">
                                                    {item.product?.name || "Product"}
                                                </h3>

                                                <p className="text-sm text-gray-500">
                                                    Quantity: {item.quantity}
                                                </p>

                                                <p className="text-sm">
                                                    Price: ₹{item.price}
                                                </p>
                                            </div>

                                        </div>

                                    ))}

                                </div>

                                <div className="border-t border-pink-100 mt-4 pt-4">

                                    <p className="text-sm text-gray-600">
                                        Total Amount: ₹{order.totalAmount}
                                    </p>

                                    <p className="text-sm text-gray-600">
                                        Discount: ₹{order.discountAmount || 0}
                                    </p>

                                    <p className="font-bold text-lg text-[#512B49] mt-1">
                                        Final Amount: ₹{order.finalAmount}
                                    </p>

                                </div>

                            </div>

                        ))}

                    </div>
                )}

            </div>
        </div>
    );
}

export default MyOrders;

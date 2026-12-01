
import { useEffect, useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import axios from "axios";
import {
    FaShoppingBag,
    FaLock,
    FaArrowLeft
} from "react-icons/fa";
import { toast } from "react-toastify";
import Navbar from "../components/navbar";
import Footer from "../components/Footer";

function Checkout() {
    const api = import.meta.env.VITE_API_URL;
    const navigate = useNavigate();
    const location = useLocation();

    const [cartItems, setCartItems] = useState([]);
    const [loading, setLoading] = useState(true);
    const [paymentLoading, setPaymentLoading] = useState(false);

    const couponCode = location.state?.couponCode || null;

    // Calculate subtotal
    const subtotal = cartItems.reduce(
        (total, item) =>
            total +
            (Number(item.product?.price) || 0) *
            Number(item.quantity || 0),
        0
    );

    // Fetch cart
    const fetchCart = async () => {
        try {
            const loggedInUser = localStorage.getItem("loggedInUser");

            if (!loggedInUser) {
                navigate("/login");
                return;
            }

            const user = JSON.parse(loggedInUser);

            const response = await axios.get(
                `${api}/api/cart/get`,
                {
                    params: {
                        userId: user._id
                    }
                }
            );

            const products = response.data.cart?.products || [];

            setCartItems(products);

            if (products.length === 0) {
                toast.warning("Your cart is empty.");
                navigate("/cart");
            }

        } catch (error) {
            console.error("Checkout cart error:", error);
            toast.error("Unable to load cart.");

        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchCart();
    }, []);

    // Continue to Stripe Payment
    const handlePayment = async () => {
        const token = localStorage.getItem("token");
        const loggedInUser = localStorage.getItem("loggedInUser");

        if (!token || !loggedInUser) {
            toast.warning("Please login before payment.");
            navigate("/login");
            return;
        }

        if (cartItems.length === 0) {
            toast.warning("Your cart is empty.");
            navigate("/cart");
            return;
        }

        try {
            setPaymentLoading(true);

            // Convert cart products into backend format
            const items = cartItems.map((item) => ({
                productId: item.product?._id,
                quantity: Number(item.quantity)
            }));

            // Create Stripe Checkout Session
            const response = await axios.post(
                `${api}/api/payments/create-checkout-session`,
                {
                    items,
                    couponCode
                },
                {
                    headers: {
                        Authorization: `Bearer ${token}`
                    }
                }
            );

            if (!response.data.success || !response.data.url) {
                throw new Error(
                    response.data.message ||
                    "Unable to create payment session."
                );
            }

            // Redirect to Stripe Checkout
            window.location.href = response.data.url;

        } catch (error) {
            console.error(
                "Stripe checkout error:",
                error.response?.data || error.message
            );

            toast.error(
                error.response?.data?.message ||
                error.message ||
                "Unable to start payment."
            );

            setPaymentLoading(false);
        }
    };

    // Loading
    if (loading) {
        return (
            <div className="min-h-screen bg-[#FFF7FA]">
                <Navbar />

                <div className="flex min-h-[50vh] items-center justify-center">
                    <div className="h-11 w-11 animate-spin rounded-full border-4 border-[#FCE7F3] border-t-[#A04478]" />
                </div>

                <Footer />
            </div>
        );
    }

    return (
        <div className="min-h-screen bg-[#FFF7FA] text-[#512B49]">
            <Navbar />

            <section className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">

                {/* Back to Cart */}
                <button
                    onClick={() => navigate("/cart")}
                    className="mb-8 flex items-center gap-2 rounded-xl border border-[#F0D6E5] bg-white px-5 py-3 font-semibold text-[#783B68] hover:bg-[#FCE7F3]"
                >
                    <FaArrowLeft />
                    Back to Cart
                </button>

                {/* Heading */}
                <div className="mb-10 text-center">
                    <span className="rounded-full bg-[#FCE7F3] px-5 py-2 text-xs font-bold uppercase tracking-widest text-[#A04478]">
                        Secure Checkout
                    </span>

                    <h1 className="mt-5 text-3xl font-extrabold sm:text-5xl">
                        Complete Your Order
                    </h1>

                    <p className="mt-3 text-sm text-[#8A6A80]">
                        Just one more step to complete your order. 💗
                    </p>
                </div>

                <div className="grid grid-cols-1 gap-8 lg:grid-cols-3">

                    {/* Order Summary */}
                    <div className="h-fit rounded-3xl border border-[#F0D6E5] bg-gradient-to-br from-[#FCE7F3] to-[#F3E8FF] p-6 shadow-sm lg:col-span-3">

                        <div className="flex items-center gap-3">
                            <FaShoppingBag className="text-xl text-[#A04478]" />

                            <h2 className="text-xl font-extrabold">
                                Order Summary
                            </h2>
                        </div>

                        {/* Cart Products */}
                        <div className="mt-6 space-y-4">
                            {cartItems.map((item) => (
                                <div
                                    key={item.product?._id}
                                    className="flex items-center gap-3"
                                >
                                    {item.product?.image && (
                                        <img
                                            src={item.product.image}
                                            alt={item.product.name}
                                            className="h-16 w-16 rounded-xl bg-white object-contain p-2"
                                        />
                                    )}

                                    <div className="min-w-0 flex-1">
                                        <p className="truncate text-sm font-bold">
                                            {item.product?.name}
                                        </p>

                                        <p className="text-xs text-[#8A6A80]">
                                            Qty: {item.quantity}
                                        </p>
                                    </div>

                                    <b className="text-sm">
                                        ₹{Number(item.product?.price || 0) * item.quantity}
                                    </b>
                                </div>
                            ))}
                        </div>

                        <hr className="my-6 border-[#E8C5DA]" />

                        {/* Subtotal */}
                        <div className="flex justify-between">
                            <span>Subtotal</span>
                            <b>₹{subtotal.toFixed(2)}</b>
                        </div>

                        {/* Coupon */}
                        {couponCode && (
                            <div className="mt-4 rounded-xl bg-green-50 p-3 text-sm font-semibold text-green-700">
                                ✓ Coupon applied: {couponCode}

                                <p className="mt-1 text-xs font-normal">
                                    Discount will be calculated by the server.
                                </p>
                            </div>
                        )}

                        <hr className="my-6 border-[#E8C5DA]" />

                        <p className="text-xs leading-5 text-[#8A6A80]">
                            Your final payable amount, including any eligible coupon discount, will be calculated securely before payment.
                        </p>

                        {/* Payment Button */}
                        <button
                            onClick={handlePayment}
                            disabled={paymentLoading || cartItems.length === 0}
                            className="mt-6 flex w-full items-center justify-center gap-2 rounded-xl bg-[#A04478] px-4 py-4 font-bold text-white transition hover:bg-[#783B68] disabled:cursor-not-allowed disabled:opacity-60"
                        >
                            {paymentLoading ? (
                                "Redirecting to Stripe..."
                            ) : (
                                <>
                                    <FaLock />
                                    Continue to Payment
                                </>
                            )}
                        </button>

                        {/* Secure Payment */}
                        <div className="mt-5 flex items-center justify-center gap-2 text-xs text-[#8A6A80]">
                            <FaLock />
                            Secure payment powered by Stripe
                        </div>

                    </div>
                </div>
            </section>

            <Footer />
        </div>
    );
}

export default Checkout;

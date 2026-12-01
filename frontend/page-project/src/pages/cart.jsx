
import { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import axios from "axios";
import {
    FaTrash,
    FaMinus,
    FaPlus,
    FaShoppingBag
} from "react-icons/fa";
import { toast } from "react-toastify";
import Navbar from "../components/navbar";
import Footer from "../components/Footer";

function Cart() {
    const api = import.meta.env.VITE_API_URL;
    const navigate = useNavigate();
    const MAX_QUANTITY = 5;

    const [cartItems, setCartItems] = useState([]);
    const [comboItems, setComboItems] = useState([]);
    const [loading, setLoading] = useState(true);

    const [coupons, setCoupons] = useState([]);
    const [appliedCoupon, setAppliedCoupon] = useState(null);
    const [showCouponPopup, setShowCouponPopup] = useState(false);

    // TOTAL ITEMS
    const totalItems =
        cartItems.reduce((total, item) => total + item.quantity, 0) +
        comboItems.reduce((total, item) => total + item.quantity, 0);

    // TOTAL PRICE
    const totalPrice =
        cartItems.reduce(
            (total, item) =>
                total + Number(item.product?.price || 0) * item.quantity,
            0
        ) +
        comboItems.reduce(
            (total, item) =>
                total + Number(item.combo?.price || 0) * item.quantity,
            0
        );

    // COUPON VALIDATION
    const isCouponValid = (coupon) => {
        const min = Number(coupon.minOrderValue || 0);

        const max =
            coupon.maxOrderValue != null &&
            coupon.maxOrderValue !== ""
                ? Number(coupon.maxOrderValue)
                : Infinity;

        return totalPrice >= min && totalPrice <= max;
    };

    // COUPON DISCOUNT
    const discount = appliedCoupon
        ? Math.min(
            Math.round(
                appliedCoupon.discountType === "percentage"
                    ? (totalPrice * Number(appliedCoupon.discountValue)) / 100
                    : Number(appliedCoupon.discountValue)
            ),
            totalPrice
        )
        : 0;

    // FETCH CART
    const fetchCart = async () => {
        const loggedInUser = localStorage.getItem("loggedInUser");

        if (!loggedInUser) {
            setCartItems([]);
            setComboItems([]);
            setLoading(false);
            return;
        }

        try {
            const user = JSON.parse(loggedInUser);

            const response = await axios.get(`${api}/api/cart/get`, {
                params: {
                    userId: user._id
                }
            });

            setCartItems(response.data.cart?.products || []);
            setComboItems(response.data.cart?.combos || []);

        } catch (error) {
            console.error("Fetch cart error:", error);
            toast.error("Unable to load your cart.");
        } finally {
            setLoading(false);
        }
    };

    // FETCH COUPONS
    const fetchCoupons = async () => {
        try {
            const loggedInUser = localStorage.getItem("loggedInUser");
            const token = localStorage.getItem("token");

            if (!loggedInUser || !token) {
                setCoupons([]);
                return;
            }

            const user = JSON.parse(loggedInUser);

            if (!user?._id) {
                setCoupons([]);
                return;
            }

            const response = await axios.get(
                `${api}/api/coupons/available/${user._id}`,
                {
                    headers: {
                        Authorization: `Bearer ${token}`
                    }
                }
            );

            setCoupons(response.data.coupons || []);

        } catch (error) {
            console.error("Fetch coupons error:", error);
            setCoupons([]);
        }
    };

    // INITIAL LOAD + CART UPDATE LISTENER
    useEffect(() => {
        fetchCart();
        fetchCoupons();

        const handleCartUpdate = () => {
            fetchCart();
        };

        window.addEventListener("cartUpdated", handleCartUpdate);

        return () => {
            window.removeEventListener("cartUpdated", handleCartUpdate);
        };
    }, []);

    // UPDATE PRODUCT QUANTITY
    const updateQuantity = async (productId, quantity) => {
        if (quantity > MAX_QUANTITY) {
            toast.warning("You can add only 5 quantities of one product!");
            return;
        }

        if (quantity < 1) return;

        const loggedInUser = localStorage.getItem("loggedInUser");

        if (!loggedInUser) {
            navigate("/login");
            return;
        }

        try {
            const user = JSON.parse(loggedInUser);

            const response = await axios.put(`${api}/api/cart/update`, {
                userId: user._id,
                productId,
                quantity
            });

            toast.success(response.data.message || "Quantity updated!");

            await fetchCart();
            window.dispatchEvent(new Event("cartUpdated"));

        } catch (error) {
            toast.error(
                error.response?.data?.message || "Unable to update quantity."
            );
        }
    };

    // UPDATE COMBO QUANTITY
    const updateComboQuantity = async (comboId, quantity) => {
        if (quantity > MAX_QUANTITY) {
            toast.warning("You can add only 5 quantities of one combo!");
            return;
        }

        if (quantity < 1) return;

        const loggedInUser = localStorage.getItem("loggedInUser");

        if (!loggedInUser) {
            navigate("/login");
            return;
        }

        try {
            const user = JSON.parse(loggedInUser);

            const response = await axios.put(
                `${api}/api/cart/update-combo`,
                {
                    userId: user._id,
                    comboId,
                    quantity
                }
            );

            toast.success(response.data.message || "Combo quantity updated!");

            await fetchCart();
            window.dispatchEvent(new Event("cartUpdated"));

        } catch (error) {
            toast.error(
                error.response?.data?.message ||
                "Unable to update combo quantity."
            );
        }
    };

    // REMOVE PRODUCT
    const removeFromCart = async (productId) => {
        const loggedInUser = localStorage.getItem("loggedInUser");

        if (!loggedInUser) {
            navigate("/login");
            return;
        }

        try {
            const user = JSON.parse(loggedInUser);

            const response = await axios.delete(`${api}/api/cart/remove`, {
                data: {
                    userId: user._id,
                    productId
                }
            });

            toast.success(response.data.message || "Product removed!");

            await fetchCart();
            window.dispatchEvent(new Event("cartUpdated"));

        } catch (error) {
            toast.error(
                error.response?.data?.message || "Unable to remove product."
            );
        }
    };

    // REMOVE COMBO
    const removeComboFromCart = async (comboId) => {
        const loggedInUser = localStorage.getItem("loggedInUser");

        if (!loggedInUser) {
            navigate("/login");
            return;
        }

        try {
            const user = JSON.parse(loggedInUser);

            const response = await axios.delete(
                `${api}/api/cart/remove-combo`,
                {
                    data: {
                        userId: user._id,
                        comboId
                    }
                }
            );

            toast.success(response.data.message || "Combo removed!");

            await fetchCart();
            window.dispatchEvent(new Event("cartUpdated"));

        } catch (error) {
            toast.error(
                error.response?.data?.message || "Unable to remove combo."
            );
        }
    };

    // APPLY COUPON
    const applyCoupon = (coupon) => {
        if (appliedCoupon) {
            toast.warning("Only one coupon can be applied at a time.");
            return;
        }

        if (!isCouponValid(coupon)) {
            toast.error("Coupon is not valid for your cart value.");
            return;
        }

        setAppliedCoupon(coupon);
        setShowCouponPopup(true);
    };

    // REMOVE COUPON
    const removeCoupon = () => {
        setAppliedCoupon(null);
        toast.info("Coupon removed!");
    };

    // REMOVE INVALID COUPON WHEN CART VALUE CHANGES
    useEffect(() => {
        if (appliedCoupon && !isCouponValid(appliedCoupon)) {
            setAppliedCoupon(null);
            toast.info("Coupon removed because cart value changed.");
        }
    }, [totalPrice]);

    // CHECKOUT
    const handleCheckout = () => {
        const token = localStorage.getItem("token");

        if (!token) {
            toast.warning("Please login before checkout.");
            navigate("/login");
            return;
        }

        if (cartItems.length === 0 && comboItems.length === 0) {
            toast.warning("Your cart is empty.");
            return;
        }

        navigate("/checkout", {
            state: {
                couponCode: appliedCoupon?.couponCode || null
            }
        });
    };

    // LOADING SCREEN
    if (loading) {
        return (
            <div className="min-h-screen bg-[#FFF7FA]">
                <Navbar />

                <div className="flex min-h-[50vh] flex-col items-center justify-center">
                    <div className="mb-5 h-11 w-11 animate-spin rounded-full border-4 border-[#FCE7F3] border-t-[#A04478]" />

                    <p className="font-medium text-[#8A6A80]">
                        Loading your cart...
                    </p>
                </div>

                <Footer />
            </div>
        );
    }

    const isCartEmpty = cartItems.length === 0 && comboItems.length === 0;

    return (
        <div className="min-h-screen bg-[#FFF7FA] text-[#512B49]">
            <Navbar />

            {/* COUPON SUCCESS POPUP */}
            {showCouponPopup && appliedCoupon && (
                <div className="fixed inset-0 z-[9999] flex items-center justify-center bg-black/50 px-4">
                    <div className="relative w-full max-w-md rounded-3xl bg-white p-8 text-center shadow-2xl">

                        <button
                            onClick={() => setShowCouponPopup(false)}
                            className="absolute right-4 top-4 text-2xl text-gray-400"
                        >
                            &times;
                        </button>

                        <img
                            src="https://cdn.shopify.com/s/files/1/0620/1629/1045/files/open-box_1_1.png?v=1737975049"
                            alt="Coupon reward"
                            className="mx-auto mb-5 h-36 w-36 object-contain"
                        />

                        <h2 className="text-3xl font-extrabold text-[#A04478]">
                            Awesome!
                        </h2>

                        <h3 className="mt-4 text-2xl font-extrabold text-green-600">
                            ₹{discount.toFixed(0)} Saved
                        </h3>

                        <p className="mt-3 text-gray-600">
                            Your <b>'{appliedCoupon.couponCode}'</b> coupon has
                            been successfully applied!
                        </p>

                        <p className="mt-3 font-semibold text-[#A04478]">
                            Yay, thanks! 💗
                        </p>

                        <button
                            onClick={() => setShowCouponPopup(false)}
                            className="mt-7 w-full rounded-xl bg-[#A04478] py-3 font-bold text-white hover:bg-[#783B68]"
                        >
                            Continue Shopping
                        </button>
                    </div>
                </div>
            )}

            <section className="mx-auto min-h-[60vh] max-w-7xl px-4 py-12 sm:px-6 lg:px-8">

                {/* BACK BUTTON */}
                <button
                    onClick={() => navigate("/products")}
                    className="mb-8 rounded-xl border border-[#F0D6E5] bg-white px-5 py-3 font-semibold text-[#783B68] hover:bg-[#FCE7F3]"
                >
                    ← Back to Shopping
                </button>

                {/* HEADING */}
                <div className="mb-10 text-center">
                    <span className="rounded-full bg-[#FCE7F3] px-5 py-2 text-xs font-bold uppercase tracking-widest text-[#A04478]">
                        Your Shopping Bag
                    </span>

                    <h1 className="mt-5 text-3xl font-extrabold sm:text-5xl">
                        My Shopping Cart
                    </h1>

                    <p className="mt-3 text-sm text-[#8A6A80]">
                        Your favourite picks, all in one place. 💗
                    </p>

                    <div className="mx-auto mt-5 h-1.5 w-24 rounded-full bg-gradient-to-r from-pink-400 to-purple-500" />
                </div>

                {/* LOGIN CHECK */}
                {!localStorage.getItem("loggedInUser") ? (
                    <div className="mx-auto mt-12 max-w-xl rounded-3xl bg-white px-6 py-14 text-center shadow-sm">
                        <FaShoppingBag className="mx-auto text-4xl text-[#A04478]" />

                        <h2 className="mt-6 text-2xl font-bold">
                            Please Login
                        </h2>

                        <p className="mt-3 text-[#8A6A80]">
                            Login to view and manage your shopping cart.
                        </p>

                        <button
                            onClick={() => navigate("/login")}
                            className="mt-7 rounded-xl bg-[#A04478] px-8 py-3 font-semibold text-white"
                        >
                            Login Now
                        </button>
                    </div>

                ) : isCartEmpty ? (

                    /* EMPTY CART */
                    <div className="mx-auto mt-12 max-w-xl rounded-3xl bg-white px-6 py-14 text-center shadow-sm">
                        <FaShoppingBag className="mx-auto text-4xl text-[#A04478]" />

                        <h2 className="mt-6 text-2xl font-bold">
                            Your Cart is Empty
                        </h2>

                        <p className="mt-3 text-[#8A6A80]">
                            Looks like you haven't added anything yet.
                        </p>

                        <Link
                            to="/products"
                            className="mt-7 inline-block rounded-xl bg-[#A04478] px-8 py-3 font-semibold text-white"
                        >
                            Continue Shopping
                        </Link>
                    </div>

                ) : (

                    <>
                        {/* AVAILABLE COUPONS */}
                        <div className="mt-8">
                            <div className="mb-5 flex items-center justify-between">
                                <h2 className="text-xl font-bold">
                                    Available Coupons 🎟️
                                </h2>

                                <Link
                                    to="/coupons"
                                    className="text-sm font-semibold text-[#A04478] hover:underline"
                                >
                                    View All Coupons →
                                </Link>
                            </div>

                            {coupons.length > 0 ? (
                                <div className="flex gap-4 overflow-x-auto pb-4">
                                    {coupons.map(coupon => {
                                        const valid = isCouponValid(coupon);
                                        const isApplied = appliedCoupon?._id === coupon._id;
                                        const anotherCouponApplied = appliedCoupon && !isApplied;

                                        const minAmount = Number(coupon.minOrderValue || 0);
                                        const maxAmount =
                                            coupon.maxOrderValue != null
                                                ? Number(coupon.maxOrderValue)
                                                : Infinity;

                                        const remainingAmount = Math.max(0, minAmount - totalPrice);
                                        const exceedsMaximum = totalPrice > maxAmount;

                                        return (
                                            <div
                                                key={coupon._id}
                                                className="flex min-w-[280px] flex-col justify-between rounded-2xl border border-[#F0D6E5] bg-white p-5 shadow-sm"
                                            >
                                                <div>
                                                    <div className="flex items-center justify-between gap-2">
                                                        <span className="font-bold text-[#A04478]">
                                                            {coupon.discountType === "percentage"
                                                                ? `${coupon.discountValue}% OFF`
                                                                : `₹${coupon.discountValue} OFF`}
                                                        </span>

                                                        <span className="rounded-full bg-[#FCE7F3] px-3 py-1 text-xs text-[#A04478]">
                                                            {coupon.couponCode}
                                                        </span>
                                                    </div>

                                                    <p className="mt-3 text-sm text-gray-500">
                                                        {minAmount > 0
                                                            ? `On orders above ₹${minAmount}`
                                                            : "Special offer for you"}
                                                    </p>

                                                    {coupon.maxOrderValue != null && (
                                                        <p className="mt-1 text-xs text-gray-500">
                                                            Maximum order value: ₹{coupon.maxOrderValue}
                                                        </p>
                                                    )}

                                                    {coupon.festivalName && (
                                                        <p className="mt-2 text-xs text-[#A04478]">
                                                            🎉 {coupon.festivalName}
                                                        </p>
                                                    )}

                                                    {!valid && remainingAmount > 0 && (
                                                        <p className="mt-3 text-xs font-semibold text-rose-500">
                                                            Shop ₹{remainingAmount} more to unlock!
                                                        </p>
                                                    )}

                                                    {!valid && exceedsMaximum && (
                                                        <p className="mt-3 text-xs font-semibold text-rose-500">
                                                            Your cart exceeds this coupon's maximum order value.
                                                        </p>
                                                    )}

                                                    {valid && !isApplied && !anotherCouponApplied && (
                                                        <p className="mt-3 text-xs font-semibold text-green-600">
                                                            ✓ Coupon available for your order
                                                        </p>
                                                    )}

                                                    {anotherCouponApplied && (
                                                        <p className="mt-3 text-xs font-semibold text-gray-500">
                                                            Remove the applied coupon to use this one.
                                                        </p>
                                                    )}
                                                </div>

                                                <button
                                                    type="button"
                                                    onClick={() => {
                                                        if (isApplied) {
                                                            removeCoupon();
                                                        } else if (!anotherCouponApplied && valid) {
                                                            applyCoupon(coupon);
                                                        }
                                                    }}
                                                    disabled={!isApplied && (!valid || !!anotherCouponApplied)}
                                                    className={`mt-4 flex w-full items-center justify-center gap-2 rounded-xl py-2 font-semibold transition ${
                                                        isApplied
                                                            ? "border border-rose-400 bg-rose-50 text-rose-600 hover:bg-rose-100"
                                                            : !valid || anotherCouponApplied
                                                                ? "cursor-not-allowed bg-gray-200 text-gray-400"
                                                                : "bg-[#A04478] text-white hover:bg-[#783B68]"
                                                    }`}
                                                >
                                                    {isApplied ? (
                                                        <>
                                                            <FaTrash />
                                                            Remove Coupon
                                                        </>
                                                    ) : !valid || anotherCouponApplied ? (
                                                        "🔒 Apply"
                                                    ) : (
                                                        "Apply"
                                                    )}
                                                </button>
                                            </div>
                                        );
                                    })}
                                </div>
                            ) : (
                                <p className="rounded-xl bg-white p-5 text-center text-gray-500">
                                    No coupons available right now.
                                </p>
                            )}
                        </div>

                        {/* CART ITEMS + ORDER SUMMARY */}
                        <div className="mt-10 grid grid-cols-1 gap-8 lg:grid-cols-3">

                            {/* PRODUCTS AND COMBOS */}
                            <div className="space-y-5 lg:col-span-2">

                                {/* PRODUCT ITEMS */}
                                {cartItems.map(item => {
                                    const product = item.product;

                                    if (!product) return null;

                                    return (
                                        <div
                                            key={product._id}
                                            className="flex flex-col gap-5 rounded-3xl border border-[#F0D6E5] bg-white p-5 shadow-sm sm:flex-row"
                                        >
                                            {product.image ? (
                                                <img
                                                    src={product.image}
                                                    alt={product.name}
                                                    className="h-44 w-full rounded-2xl bg-[#FFF7FA] object-contain p-3 sm:w-36"
                                                />
                                            ) : (
                                                <div className="flex h-44 w-full items-center justify-center rounded-2xl bg-[#FCE7F3] sm:w-36">
                                                    No Image
                                                </div>
                                            )}

                                            <div className="flex flex-1 flex-col justify-between">
                                                <div>
                                                    <span className="text-xs font-semibold text-[#A04478]">
                                                        PRODUCT
                                                    </span>

                                                    <h2 className="mt-1 text-lg font-bold">
                                                        {product.name}
                                                    </h2>

                                                    <p className="mt-3 text-xl font-extrabold text-[#A04478]">
                                                        ₹{product.price}
                                                    </p>

                                                    <p className="mt-2 text-sm text-[#A17A95]">
                                                        Quantity: {item.quantity}
                                                    </p>
                                                </div>

                                                <div className="mt-5 flex flex-wrap items-center justify-between gap-4">
                                                    <div className="flex items-center gap-5 rounded-xl border border-[#F0D6E5] bg-[#FFF7FA] px-4 py-3">
                                                        <button
                                                            disabled={item.quantity <= 1}
                                                            onClick={() =>
                                                                updateQuantity(product._id, item.quantity - 1)
                                                            }
                                                            className="text-[#A04478] disabled:text-gray-300"
                                                        >
                                                            <FaMinus />
                                                        </button>

                                                        <span className="font-bold">
                                                            {item.quantity}
                                                        </span>

                                                        <button
                                                            disabled={item.quantity >= MAX_QUANTITY}
                                                            onClick={() =>
                                                                updateQuantity(product._id, item.quantity + 1)
                                                            }
                                                            className="text-[#A04478] disabled:text-gray-300"
                                                        >
                                                            <FaPlus />
                                                        </button>
                                                    </div>

                                                    <button
                                                        onClick={() => removeFromCart(product._id)}
                                                        className="flex items-center gap-2 rounded-lg px-3 py-2 text-sm font-semibold text-rose-500 hover:bg-rose-50"
                                                    >
                                                        <FaTrash />
                                                        Remove
                                                    </button>
                                                </div>
                                            </div>
                                        </div>
                                    );
                                })}

                                {/* COMBO ITEMS */}
                                {comboItems.map(item => {
                                    const combo = item.combo;

                                    if (!combo) return null;

                                    return (
                                        <div
                                            key={combo._id}
                                            className="flex flex-col gap-5 rounded-3xl border border-[#F0D6E5] bg-white p-5 shadow-sm sm:flex-row"
                                        >
                                            {combo.image ? (
                                                <img
                                                    src={combo.image}
                                                    alt={combo.name}
                                                    className="h-44 w-full rounded-2xl bg-[#FFF7FA] object-contain p-3 sm:w-36"
                                                />
                                            ) : (
                                                <div className="flex h-44 w-full items-center justify-center rounded-2xl bg-[#FCE7F3] sm:w-36">
                                                    No Image
                                                </div>
                                            )}

                                            <div className="flex flex-1 flex-col justify-between">
                                                <div>
                                                    <span className="text-xs font-semibold text-[#A04478]">
                                                        VELMORA BEAUTY COMBO
                                                    </span>

                                                    <h2 className="mt-1 text-lg font-bold">
                                                        {combo.name}
                                                    </h2>

                                                    <p className="mt-3 text-xl font-extrabold text-[#A04478]">
                                                        ₹{combo.price}
                                                    </p>

                                                    <p className="mt-2 text-sm text-[#A17A95]">
                                                        Quantity: {item.quantity}
                                                    </p>
                                                </div>

                                                <div className="mt-5 flex flex-wrap items-center justify-between gap-4">
                                                    <div className="flex items-center gap-5 rounded-xl border border-[#F0D6E5] bg-[#FFF7FA] px-4 py-3">
                                                        <button
                                                            disabled={item.quantity <= 1}
                                                            onClick={() =>
                                                                updateComboQuantity(combo._id, item.quantity - 1)
                                                            }
                                                            className="text-[#A04478] disabled:text-gray-300"
                                                        >
                                                            <FaMinus />
                                                        </button>

                                                        <span className="font-bold">
                                                            {item.quantity}
                                                        </span>

                                                        <button
                                                            disabled={item.quantity >= MAX_QUANTITY}
                                                            onClick={() =>
                                                                updateComboQuantity(combo._id, item.quantity + 1)
                                                            }
                                                            className="text-[#A04478] disabled:text-gray-300"
                                                        >
                                                            <FaPlus />
                                                        </button>
                                                    </div>

                                                    <button
                                                        onClick={() => removeComboFromCart(combo._id)}
                                                        className="flex items-center gap-2 rounded-lg px-3 py-2 text-sm font-semibold text-rose-500 hover:bg-rose-50"
                                                    >
                                                        <FaTrash />
                                                        Remove
                                                    </button>
                                                </div>
                                            </div>
                                        </div>
                                    );
                                })}
                            </div>

                            {/* ORDER SUMMARY */}
                            <div className="h-fit rounded-3xl border border-[#F0D6E5] bg-gradient-to-br from-[#FCE7F3] to-[#F3E8FF] p-6 shadow-sm lg:sticky lg:top-24">
                                <div className="flex items-center gap-3">
                                    <FaShoppingBag className="text-[#A04478]" />

                                    <h2 className="text-xl font-extrabold">
                                        Order Summary
                                    </h2>
                                </div>

                                <div className="mt-7 flex justify-between">
                                    <span>Total Items</span>
                                    <b>{totalItems}</b>
                                </div>

                                <div className="mt-5 flex justify-between">
                                    <span>Subtotal</span>
                                    <b>₹{totalPrice.toFixed(2)}</b>
                                </div>

                                {appliedCoupon && (
                                    <div className="mt-4 flex justify-between text-green-600">
                                        <span>
                                            Discount ({appliedCoupon.couponCode})
                                        </span>

                                        <b>-₹{discount.toFixed(2)}</b>
                                    </div>
                                )}

                                <div className="mt-5 flex justify-between">
                                    <span>Shipping</span>

                                    <span className="text-[#A04478]">
                                        Calculated at checkout
                                    </span>
                                </div>

                                <hr className="my-6 border-[#E8C5DA]" />

                                <div className="flex justify-between text-xl font-extrabold">
                                    <span>Total</span>

                                    <span className="text-[#A04478]">
                                        ₹{(totalPrice - discount).toFixed(2)}
                                    </span>
                                </div>

                                <button
                                    onClick={handleCheckout}
                                    className="mt-7 w-full cursor-pointer rounded-xl bg-[#A04478] px-4 py-4 font-bold text-white transition hover:bg-[#783B68]"
                                >
                                    Proceed to Checkout
                                </button>

                                <Link
                                    to="/products"
                                    className="mt-5 block text-center text-sm font-semibold text-[#783B68] hover:underline"
                                >
                                    Continue Shopping →
                                </Link>

                                <p className="mt-6 text-center text-xs text-[#A17A95]">
                                    Thank you for shopping with Velmora 💗
                                </p>
                            </div>
                        </div>
                    </>
                )}
            </section>

            <Footer />
        </div>
    );
}

export default Cart;


import { useEffect, useState } from "react";
import { Link, useSearchParams } from "react-router-dom";

import {
    FaCheckCircle,
    FaBoxOpen,
    FaShoppingBag,
    FaHome,
    FaShieldAlt,
    FaClock,
    FaTimesCircle
} from "react-icons/fa";

function PaymentSuccess() {

    const api = import.meta.env.VITE_API_URL;

    const [searchParams] = useSearchParams();

    const orderId = searchParams.get("orderId");
    const sessionId = searchParams.get("session_id");

    const [paymentStatus, setPaymentStatus] = useState("checking");
    const [orderStatus, setOrderStatus] = useState("pending");

    const [message, setMessage] = useState(
        "Please wait while we verify your payment."
    );

    const confettiColors = [
        "#FF69B4",
        "#A65B88",
        "#FFD700",
        "#9370DB",
        "#FF8C69",
        "#7CDBA5",
        "#FFB6C1"
    ];

    // ==================================
    // VERIFY PAYMENT
    // ==================================

    useEffect(() => {

        if (!orderId || !sessionId) {
            setPaymentStatus("error");
            setMessage("Payment details are missing.");
            return;
        }

        const token = localStorage.getItem("token");

        if (!token) {
            setPaymentStatus("error");
            setMessage("Please login to check your order.");
            return;
        }

        let attempts = 0;
        let timer;
        let cancelled = false;

        const verifyPayment = async () => {

            if (cancelled) return;

            try {

                const response = await fetch(
                    `${api}/api/payments/verify-payment`,
                    {
                        method: "POST",

                        headers: {
                            Authorization: `Bearer ${token}`,
                            "Content-Type": "application/json"
                        },

                        body: JSON.stringify({
                            sessionId,
                            orderId
                        })
                    }
                );

                const data = await response.json();

                if (!response.ok || !data.success) {
                    throw new Error(
                        data.message || "Payment verification failed"
                    );
                }

                if (cancelled) return;

                // ==================================
                // PAYMENT SUCCESSFUL
                // ==================================

                if (data.paymentStatus === "paid") {

                    setPaymentStatus("paid");

                    setOrderStatus(data.orderStatus);

                    setMessage(
                        "Your payment has been successfully verified!"
                    );

                    // Refresh cart in other components
                    window.dispatchEvent(
                        new Event("cartUpdated")
                    );

                    return;
                }

                // ==================================
                // PAYMENT FAILED
                // ==================================

                if (data.paymentStatus === "failed") {

                    setPaymentStatus("failed");

                    setMessage(
                        "Your payment could not be completed."
                    );

                    return;
                }

                // ==================================
                // PAYMENT PENDING
                // ==================================

                setPaymentStatus("checking");

                setMessage(
                    "Your payment is being verified. Please wait..."
                );

                attempts++;

                if (attempts < 30) {

                    timer = setTimeout(
                        verifyPayment,
                        2000
                    );

                } else {

                    setPaymentStatus("pending");

                    setMessage(
                        "Payment verification is taking longer than expected."
                    );

                }

            } catch (error) {

                console.error("Verification error:", error);

                if (!cancelled) {

                    setPaymentStatus("error");

                    setMessage(error.message);

                }

            }

        };

        verifyPayment();

        return () => {

            cancelled = true;

            clearTimeout(timer);

        };

    }, [orderId, sessionId, api]);


    // ==================================
    // PAYMENT STATUS CONDITIONS
    // ==================================

    const isPaid = paymentStatus === "paid";
    const isFailed = paymentStatus === "failed";
    const isChecking = paymentStatus === "checking";
    const isPending = paymentStatus === "pending";
    const isError = paymentStatus === "error";


    return (

        <div className="relative min-h-screen overflow-hidden bg-gradient-to-br from-[#FFF7FA] via-[#FFF0F6] to-[#F9E8F3] flex items-center justify-center px-4 py-8">

            {/* CONFETTI */}

            {isPaid && (

                <div className="absolute inset-0 pointer-events-none overflow-hidden">

                    {Array.from({ length: 50 }).map((_, index) => (

                        <span
                            key={index}
                            className="absolute top-[-20px] w-2 h-3 rounded-sm animate-confetti"
                            style={{
                                left: `${index * 2}%`,
                                backgroundColor: confettiColors[index % confettiColors.length],
                                animationDelay: `${index * 0.08}s`,
                                animationDuration: `${3 + (index % 4)}s`
                            }}
                        />

                    ))}

                </div>

            )}


            {/* PARTY DECORATION */}

            {isPaid && (

                <>
                    <div className="absolute top-8 left-5 md:left-20 text-4xl animate-bounce">
                        🎉
                    </div>

                    <div className="absolute top-8 right-5 md:right-20 text-4xl animate-bounce">
                        🎊
                    </div>

                    <div className="absolute bottom-8 left-8 text-3xl animate-pulse">
                        🎈
                    </div>

                    <div className="absolute bottom-8 right-8 text-3xl animate-pulse">
                        ✨
                    </div>
                </>

            )}


            {/* MAIN CARD */}

            <div className="relative z-10 max-w-md w-full">

                <div className="bg-white rounded-3xl shadow-xl shadow-pink-200/70 overflow-hidden border border-pink-100">

                    {/* TOP SECTION */}

                    <div className="bg-gradient-to-r from-[#A65B88] to-[#783B68] px-5 py-7 text-center">

                        <div className="flex justify-center mb-3">

                            <div className="bg-white/20 rounded-full p-4">

                                {isPaid && (
                                    <FaCheckCircle className="text-white text-5xl animate-success" />
                                )}

                                {(isChecking || isPending) && (
                                    <FaClock className="text-white text-5xl animate-pulse" />
                                )}

                                {(isFailed || isError) && (
                                    <FaTimesCircle className="text-white text-5xl" />
                                )}

                            </div>

                        </div>


                        <h1 className="text-2xl md:text-3xl font-bold text-white">

                            {isPaid && "Payment Successful!"}

                            {isChecking && "Verifying Payment..."}

                            {isPending && "Payment Verification Pending"}

                            {isFailed && "Payment Failed"}

                            {isError && "Verification Error"}

                        </h1>


                        <p className="text-pink-100 mt-2 text-sm">
                            {message}
                        </p>

                    </div>


                    {/* CARD CONTENT */}

                    <div className="px-5 py-6 md:px-7 text-center">

                        <div className="text-3xl mb-2">
                            {isPaid ? "🎊 🎉 🎊" : "💗"}
                        </div>


                        <h2 className="text-xl font-bold text-[#45263F]">

                            {isPaid
                                ? "Your Beauty Journey Begins!"
                                : "Thank You for Choosing Velmora!"
                            }

                        </h2>


                        <p className="text-gray-500 mt-2 text-sm leading-6">

                            {isPaid
                                ? "Your payment has been confirmed. We are now preparing your beauty products."
                                : "Thank you for shopping with Velmora. Your order information is being checked."
                            }

                        </p>


                        {/* ORDER DETAILS */}

                        <div className="mt-5 bg-[#FFF7FA] border border-pink-100 rounded-xl p-4">

                            <div className="flex items-center justify-center gap-3">

                                <FaBoxOpen className="text-2xl text-[#A65B88]" />

                                <div className="text-left">

                                    <p className="font-semibold text-[#45263F] text-sm">
                                        Order Status
                                    </p>

                                    <p className="text-xs text-[#A65B88] font-medium mt-1">

                                        {isPaid
                                            ? orderStatus
                                            : isFailed
                                                ? "Payment Failed"
                                                : isError
                                                    ? "Unable to Verify"
                                                    : "Payment Verification Pending"
                                        }

                                    </p>

                                </div>

                            </div>


                            {orderId && (

                                <div className="mt-4 pt-3 border-t border-pink-100">

                                    <p className="text-xs text-gray-500">
                                        Order ID
                                    </p>

                                    <p className="text-sm font-semibold text-[#783B68] break-all mt-1">
                                        {orderId}
                                    </p>

                                </div>

                            )}

                        </div>


                        {/* SECURITY MESSAGE */}

                        <div className="flex items-center justify-center gap-2 mt-4 text-xs text-gray-500">

                            <FaShieldAlt className="text-[#A65B88]" />

                            <span>
                                Secure payment processing
                            </span>

                        </div>


                        {/* BUTTONS */}

                        <div className="flex flex-col sm:flex-row gap-3 mt-6">

                            <Link
                                to="/Products"
                                className="flex-1 flex items-center justify-center gap-2 bg-gradient-to-r from-[#A65B88] to-[#783B68] hover:from-[#783B68] hover:to-[#65345F] text-white py-3 px-4 rounded-xl text-sm font-semibold shadow-md hover:shadow-lg transition duration-300"
                            >
                                <FaShoppingBag />
                                Continue Shopping
                            </Link>


                            <Link
                                to="/"
                                className="flex-1 flex items-center justify-center gap-2 border-2 border-[#A65B88] text-[#783B68] hover:bg-[#FFF0F6] py-3 px-4 rounded-xl text-sm font-semibold transition duration-300"
                            >
                                <FaHome />
                                Back to Home
                            </Link>

                        </div>

                    </div>

                </div>


                {/* FOOTER */}

                <p className="text-center text-[#A65B88] text-xs mt-5 font-medium tracking-wide">
                    ♡ Thank you for choosing VELMORA ♡
                </p>

            </div>


            {/* ANIMATION CSS */}

            <style>
                {`

                    @keyframes confettiFall {

                        0% {
                            transform: translateY(-20px) rotate(0deg);
                            opacity: 1;
                        }

                        100% {
                            transform: translateY(110vh) rotate(720deg);
                            opacity: 0;
                        }

                    }

                    .animate-confetti {
                        animation-name: confettiFall;
                        animation-timing-function: linear;
                        animation-iteration-count: infinite;
                    }


                    @keyframes successPop {

                        0% {
                            transform: scale(0);
                        }

                        60% {
                            transform: scale(1.2);
                        }

                        100% {
                            transform: scale(1);
                        }

                    }

                    .animate-success {
                        animation: successPop 0.8s ease-out;
                    }

                `}
            </style>

        </div>

    );

}

export default PaymentSuccess;

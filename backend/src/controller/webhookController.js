import stripe from "../config/stripe.js";
import mongoose from "mongoose";

import Order from "../models/Order.js";
import Coupon from "../models/coupon/Coupon.js";
import CouponUsage from "../models/coupon/couponUsage.js";
import User from "../models/user.js";

// ========================================
// PROCESS SUCCESSFUL PAYMENT
// ========================================

const processSuccessfulPayment = async (session) => {

    if (session.payment_status !== "paid") {
        return;
    }

    const orderId = session.metadata?.orderId;

    if (!mongoose.Types.ObjectId.isValid(orderId)) {
        throw new Error("Invalid order ID");
    }

    // Find order
    const order = await Order.findOne({
        _id: orderId,
        checkoutSessionId: session.id
    });

    if (!order) {
        throw new Error("Order not found");
    }

    // Already processed - prevent duplicate webhook
    if (order.paymentStatus === "paid") {
        console.log("Order already paid:", order.orderNumber);
        return;
    }

    // Verify amount and currency
  const stripeAmount = Number(session.amount_total);
const orderAmount = Number(order.totalAmount);

const stripeCurrency = String(session.currency).toLowerCase();
const orderCurrency = String(order.currency).toLowerCase();

if (
    stripeAmount !== orderAmount ||
    stripeCurrency !== orderCurrency
) {
    throw new Error(
        `Payment mismatch: Stripe amount=${stripeAmount}, Order amount=${orderAmount}, Stripe currency=${stripeCurrency}, Order currency=${orderCurrency}`
    );
}

    // ========================================
    // UPDATE ORDER FIRST
    // ========================================

    const updatedOrder = await Order.findOneAndUpdate(
        {
            _id: order._id,
            paymentStatus: "pending",
            checkoutSessionId: session.id
        },
        {
            $set: {
                paymentStatus: "paid",
                orderStatus: "processing",

                paymentIntentId:
                    typeof session.payment_intent === "string"
                        ? session.payment_intent
                        : session.payment_intent?.id || null
            }
        },
        {
            new: true
        }
    );

    // Another webhook may have processed it
    if (!updatedOrder) {
        console.log("Order already processed:", order.orderNumber);
        return;
    }

    // ========================================
    // COUPON USAGE
    // ========================================

    if (updatedOrder.couponId) {

        const existingUsage = await CouponUsage.findOne({
            orderId: updatedOrder._id
        });

        if (!existingUsage) {

            const coupon = await Coupon.findByIdAndUpdate(
                updatedOrder.couponId,
                {
                    $inc: {
                        usedCount: 1
                    }
                },
                {
                    new: true
                }
            );

            if (!coupon) {
                console.error("Coupon not found:", updatedOrder.couponId);
            } else {

                await CouponUsage.create({
                    userId: updatedOrder.user,
                    couponId: updatedOrder.couponId,
                    orderId: updatedOrder._id,
                    discountAmount: updatedOrder.discountAmount
                });

            }
        }
    }

    // ========================================
    // UPDATE COMPLETED ORDERS
    // ========================================

    await User.findByIdAndUpdate(
        updatedOrder.user,
        {
            $inc: {
                completedOrders: 1
            }
        }
    );

    console.log(
        "Payment processed successfully:",
        session.id
    );
};


// ========================================
// MARK PAYMENT FAILED
// ========================================

const markPaymentFailed = async (session) => {

    if (session.object !== "checkout.session") {
        return;
    }

    await Order.findOneAndUpdate(
        {
            checkoutSessionId: session.id,
            paymentStatus: "pending"
        },
        {
            $set: {
                paymentStatus: "failed"
            }
        }
    );

    console.log("Payment marked as failed:", session.id);
};


// ========================================
// STRIPE WEBHOOK
// ========================================

export const stripeWebhook = async (req, res) => {

    let event;

    // VERIFY STRIPE SIGNATURE

    try {

        event = stripe.webhooks.constructEvent(
            req.body,
            req.headers["stripe-signature"],
            process.env.STRIPE_WEBHOOK_SECRET
        );

    } catch (error) {

        console.error(
            "Webhook verification failed:",
            error.message
        );

        return res.status(400).send(
            `Webhook Error: ${error.message}`
        );
    }

    // HANDLE EVENTS

    try {

        switch (event.type) {

            case "checkout.session.completed":
            case "checkout.session.async_payment_succeeded":

                await processSuccessfulPayment(
                    event.data.object
                );

                break;

            case "checkout.session.async_payment_failed":
            case "checkout.session.expired":

                await markPaymentFailed(
                    event.data.object
                );

                break;

            default:

                console.log(
                    "Unhandled Stripe event:",
                    event.type
                );

                break;
        }

        return res.status(200).json({
            success: true,
            received: true
        });

    } catch (error) {

        console.error(
            "Webhook processing error:",
            error
        );

        return res.status(500).json({
            success: false,
            message: "Webhook processing failed"
        });
    }
};
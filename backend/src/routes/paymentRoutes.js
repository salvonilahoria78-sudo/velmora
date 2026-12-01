
import express from "express";

import createCheckoutSession from "../controller/checkoutController.js";

import {
    createPaymentIntent,
    getPaymentStatus,
    verifyCheckoutPayment
} from "../controller/paymentController.js";

import { protect } from "../middlewares/authMiddleware.js";

const router = express.Router();

// =====================================
// STRIPE PAYMENT ROUTES
// =====================================

// 1. Create Payment Intent
router.post(
    "/create-payment-intent",
    protect,
    createPaymentIntent
);

// 2. Get Payment Status
router.get(
    "/status/:orderId",
    protect,
    getPaymentStatus
);

// 3. Create Stripe Checkout Session
router.post(
    "/create-checkout-session",
    protect,
    createCheckoutSession
);

// 4. Verify Stripe Checkout Payment
router.post(
    "/verify-payment",
    protect,
    verifyCheckoutPayment
);

export default router;

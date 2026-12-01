
import stripe from "../config/stripe.js";
import Order from "../models/Order.js";
import Product from "../models/product.js";
import { sendEmail } from "../emails/sendEmail.js";
import Cart from "../models/carttemp.js";

// =====================================
// 1. CREATE PAYMENT INTENT
// =====================================

export const createPaymentIntent = async (req, res) => {
    try {
        const { items } = req.body;

        if (!Array.isArray(items) || items.length === 0) {
            return res.status(400).json({
                success: false,
                message: "Cart is empty"
            });
        }

        const productIds = items.map(item => item.productId);

        if (
            productIds.some(id => !id) ||
            new Set(productIds).size !== productIds.length
        ) {
            return res.status(400).json({
                success: false,
                message: "Invalid or duplicate products"
            });
        }

        const products = await Product.find({
            _id: { $in: productIds }
        });

        if (products.length !== productIds.length) {
            return res.status(404).json({
                success: false,
                message: "Product not found"
            });
        }

        let totalAmount = 0;

        const orderProducts = products.map(product => {
            const item = items.find(
                i => String(i.productId) === String(product._id)
            );

            const quantity = Number(item.quantity);
            const price = product.price;

            if (!Number.isSafeInteger(quantity) || quantity < 1) {
                throw new Error("Invalid quantity");
            }

            if (!Number.isSafeInteger(price) || price <= 0) {
                throw new Error("Invalid product price");
            }

            const subtotal = price * quantity;

            if (!Number.isSafeInteger(subtotal)) {
                throw new Error("Invalid subtotal");
            }

            totalAmount += subtotal;

            return {
                product: product._id,
                quantity,
                price
            };
        });

        if (
            totalAmount <= 0 ||
            !Number.isSafeInteger(totalAmount)
        ) {
            return res.status(400).json({
                success: false,
                message: "Invalid payment amount"
            });
        }

        const order = await Order.create({
            user: req.user._id,
            products: orderProducts,
            totalAmount,
            currency: "usd",
            paymentStatus: "pending"
        });

        const paymentIntent = await stripe.paymentIntents.create(
            {
                amount: totalAmount,
                currency: "usd",
                automatic_payment_methods: {
                    enabled: true
                },
                metadata: {
                    orderId: order._id.toString(),
                    userId: req.user._id.toString()
                }
            },
            {
                idempotencyKey: `order-${order._id}`
            }
        );

        order.paymentIntentId = paymentIntent.id;
        await order.save();

        return res.status(201).json({
            success: true,
            message: "Payment created successfully",
            orderId: order._id,
            clientSecret: paymentIntent.client_secret,
            amount: totalAmount,
            currency: "usd"
        });

    } catch (error) {
        console.error("Payment Intent Error:", error);

        return res.status(500).json({
            success: false,
            message: "Payment initialization failed"
        });
    }
};


// =====================================
// 2. GET PAYMENT STATUS
// =====================================

export const getPaymentStatus = async (req, res) => {
    try {
        const order = await Order.findOne({
            _id: req.params.orderId,
            user: req.user._id
        });

        if (!order) {
            return res.status(404).json({
                success: false,
                message: "Order not found"
            });
        }

        return res.status(200).json({
            success: true,
            paymentStatus: order.paymentStatus,
            orderStatus: order.orderStatus
        });

    } catch (error) {
        console.error("Get Payment Status Error:", error);

        return res.status(500).json({
            success: false,
            message: "Unable to fetch payment status"
        });
    }
};


// =====================================
// 3. VERIFY STRIPE CHECKOUT PAYMENT
// =====================================

export const verifyCheckoutPayment = async (req, res) => {
    try {
        const { sessionId, orderId } = req.body;

        // Validate request
        if (!sessionId || !orderId) {
            return res.status(400).json({
                success: false,
                message: "Session ID and Order ID are required"
            });
        }

        // Find order
        const order = await Order.findOne({
            _id: orderId,
            user: req.user._id
        });

        if (!order) {
            return res.status(404).json({
                success: false,
                message: "Order not found"
            });
        }

        // Match checkout session
        if (order.checkoutSessionId !== sessionId) {
            return res.status(400).json({
                success: false,
                message: "Invalid checkout session"
            });
        }

        // Get Stripe session
        const session = await stripe.checkout.sessions.retrieve(sessionId);

        // Verify metadata
        if (
            session.metadata?.orderId !== order._id.toString() ||
            session.metadata?.userId !== req.user._id.toString() ||
            session.mode !== "payment"
        ) {
            return res.status(400).json({
                success: false,
                message: "Invalid payment session"
            });
        }

        // =====================================
        // CHECK SUCCESSFUL PAYMENT
        // =====================================

        if (
            session.status === "complete" &&
            session.payment_status === "paid"
        ) {
            const expectedAmount =
                Number(order.totalAmount) -
                Number(order.discountAmount || 0);

            if (
                !Number.isSafeInteger(expectedAmount) ||
                expectedAmount <= 0 ||
                session.amount_total !== expectedAmount * 100 ||
                session.currency !== "inr"
            ) {
                return res.status(400).json({
                    success: false,
                    message: "Payment amount verification failed"
                });
            }

            // =====================================
            // UPDATE ORDER ONLY ONCE
            // =====================================

            const paidOrder = await Order.findOneAndUpdate(
                {
                    _id: order._id,
                    paymentStatus: { $ne: "paid" }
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

            // =====================================
            // AUTOMATIC BEST SELLER LOGIC
            // =====================================

            if (paidOrder) {

                for (const item of order.products) {

                    // Increase sold quantity after successful payment
                    await Product.updateOne(
                        {
                            _id: item.product
                        },
                        {
                            $inc: {
                                soldQuantity: Number(item.quantity)
                            }
                        }
                    );

                    // Automatically mark as Best Seller
                    await Product.updateOne(
                        {
                            _id: item.product,
                            soldQuantity: { $gt: 1 }
                        },
                        {
                            $set: {
                                isBestSeller: true
                            }
                        }
                    );
                }

                console.log("Best Seller quantities updated!");
            }

            // Update local order object
            order.paymentStatus = "paid";
            order.orderStatus = "processing";

            // =====================================
            // CLEAR USER CART AFTER SUCCESSFUL PAYMENT
            // =====================================

            await Cart.findOneAndUpdate(
                { user: req.user._id },
                { $set: { products: [] } }
            );

            console.log("Cart cleared after successful payment!");

            // =====================================
            // SEND ORDER CONFIRMATION EMAIL
            // =====================================

            if (!order.confirmationEmailSent) {
                try {
                    const orderDetails = await Order.findById(order._id)
                        .populate("user", "name email")
                        .populate("products.product", "name price");

                    if (!orderDetails?.user?.email) {
                        throw new Error("Customer email not found");
                    }

                    const productsList = orderDetails.products.map(item => `
Product: ${item.product?.name || "Product"}
Quantity: ${item.quantity}
Price: ₹${item.price}
                    `).join("\n");

                    const message = `
Hi ${orderDetails.user.name},

Thank you for shopping with Velmora!

Your payment was successful and your order has been confirmed.

ORDER DETAILS
----------------------------

Order Number: ${orderDetails.orderNumber}

Ordered Products:
${productsList}

Total Amount: ₹${orderDetails.totalAmount}

Discount: ₹${orderDetails.discountAmount || 0}

Final Amount Paid: ₹${orderDetails.finalAmount}

Payment Status: Paid

Order Status: Processing

Thank you for choosing Velmora!

Team Velmora
                    `;

                    await sendEmail(
                        orderDetails.user.email,
                        "Your Velmora Order is Confirmed!",
                        message
                    );

                    order.confirmationEmailSent = true;
                    await order.save();

                    console.log("Order confirmation email sent!");

                } catch (emailError) {
                    console.error(
                        "Order Email Error:",
                        emailError.message
                    );
                }
            }

            return res.status(200).json({
                success: true,
                message: "Payment verified successfully",
                paymentStatus: order.paymentStatus,
                orderStatus: order.orderStatus
            });
        }

        // =====================================
        // CHECKOUT SESSION EXPIRED
        // =====================================

        if (session.status === "expired") {
            if (order.paymentStatus !== "paid") {
                order.paymentStatus = "failed";
                await order.save();
            }

            return res.status(200).json({
                success: true,
                message: "Checkout session expired",
                paymentStatus: order.paymentStatus,
                orderStatus: order.orderStatus
            });
        }

        // =====================================
        // PAYMENT PENDING
        // =====================================

        return res.status(200).json({
            success: true,
            message: "Payment is not completed yet",
            paymentStatus: order.paymentStatus,
            orderStatus: order.orderStatus
        });

    } catch (error) {
        console.error("Stripe Verification Error:", error);

        return res.status(500).json({
            success: false,
            message: "Unable to verify payment"
        });
    }
};

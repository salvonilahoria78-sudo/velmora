
import stripe from "../config/stripe.js";
import Order from "../models/Order.js";
import Product from "../models/product.js";
import Coupon from "../models/coupon/Coupon.js";
import CouponUsage from "../models/coupon/couponUsage.js";
import User from "../models/user.js";
import { randomBytes } from "crypto";

const createCheckoutSession = async (req, res) => {
    let order = null;

    try {
        // 1. Get cart items and coupon code
        const { items, couponCode } = req.body;

        // 2. Check cart
        if (!Array.isArray(items) || items.length === 0) {
            return res.status(400).json({
                success: false,
                message: "Cart is empty"
            });
        }

        // 3. Check login
        if (!req.user?._id) {
            return res.status(401).json({
                success: false,
                message: "Please login first"
            });
        }

        // 4. Validate product IDs
        const productIds = items.map(item => item?.productId);

        if (
            productIds.some(id => !id) ||
            new Set(productIds.map(String)).size !== productIds.length
        ) {
            return res.status(400).json({
                success: false,
                message: "Invalid or duplicate products"
            });
        }

        // 5. Fetch products from database
        const products = await Product.find({
            _id: { $in: productIds }
        });

        if (products.length !== items.length) {
            return res.status(404).json({
                success: false,
                message: "Product not found"
            });
        }

        // 6. Calculate cart total
        let totalAmount = 0;

        const orderProducts = products.map(product => {
            const item = items.find(
                i => String(i.productId) === String(product._id)
            );

            const quantity = Number(item.quantity);
            const price = Number(product.price);

            if (
                !Number.isSafeInteger(quantity) ||
                quantity < 1 ||
                quantity > 5 ||
                !Number.isSafeInteger(price) ||
                price <= 0
            ) {
                throw new Error("Invalid product quantity or price");
            }

            const subtotal = price * quantity;

            if (!Number.isSafeInteger(subtotal)) {
                throw new Error("Invalid product subtotal");
            }

            totalAmount += subtotal;

            return {
                product: product._id,
                quantity,
                price
            };
        });

        if (
            !Number.isSafeInteger(totalAmount) ||
            totalAmount <= 0
        ) {
            return res.status(400).json({
                success: false,
                message: "Invalid cart amount"
            });
        }

        // 7. Coupon variables
        let appliedCoupon = null;
        let discountAmount = 0;
        let finalAmount = totalAmount;

        // 8. Validate coupon
        if (couponCode) {

            if (
                typeof couponCode !== "string" ||
                !couponCode.trim()
            ) {
                return res.status(400).json({
                    success: false,
                    message: "Invalid coupon code"
                });
            }

            const normalizedCode = couponCode.trim().toUpperCase();

            appliedCoupon = await Coupon.findOne({
                couponCode: normalizedCode
            });

            if (!appliedCoupon) {
                return res.status(400).json({
                    success: false,
                    message: "Invalid coupon code"
                });
            }

            // Check active status
            if (!appliedCoupon.isActive) {
                return res.status(400).json({
                    success: false,
                    message: "This coupon is inactive"
                });
            }

            // Check global usage limit
            if (
                appliedCoupon.usageLimit != null &&
                appliedCoupon.usedCount >= appliedCoupon.usageLimit
            ) {
                return res.status(400).json({
                    success: false,
                    message: "Coupon usage limit reached"
                });
            }

            const today = new Date();

            // Check start date
            if (
                appliedCoupon.startDate &&
                today < new Date(appliedCoupon.startDate)
            ) {
                return res.status(400).json({
                    success: false,
                    message: "Coupon is not active yet"
                });
            }

            // Check end date
            if (appliedCoupon.endDate) {
                const endDate = new Date(appliedCoupon.endDate);

                endDate.setHours(23, 59, 59, 999);

                if (today > endDate) {
                    return res.status(400).json({
                        success: false,
                        message: "Coupon has expired"
                    });
                }
            }

            // Find user
            const user = await User.findById(req.user._id);

            if (!user) {
                return res.status(404).json({
                    success: false,
                    message: "User not found"
                });
            }

            // Check customer type
            const completedOrders = Number(user.completedOrders || 0);

            let customerType = "allCustomers";

            if (completedOrders === 0) {
                customerType = "firstOrder";
            } else if (completedOrders === 1) {
                customerType = "secondOrder";
            } else if (completedOrders === 2) {
                customerType = "thirdOrder";
            }

            if (
                appliedCoupon.customerType !== "allCustomers" &&
                appliedCoupon.customerType !== customerType
            ) {
                return res.status(400).json({
                    success: false,
                    message: "You are not eligible for this coupon"
                });
            }

            // Check per-user coupon usage
            const usageCount = await CouponUsage.countDocuments({
                userId: user._id,
                couponId: appliedCoupon._id
            });

            if (usageCount >= appliedCoupon.perUserLimit) {
                return res.status(400).json({
                    success: false,
                    message: "You have already used this coupon"
                });
            }

            // Check minimum order value
            const minOrderValue = Number(
                appliedCoupon.minOrderValue || 0
            );

            if (totalAmount < minOrderValue) {
                return res.status(400).json({
                    success: false,
                    message: `Minimum order value is ₹${minOrderValue}`
                });
            }

            // Check maximum order value
            if (
                appliedCoupon.maxOrderValue != null &&
                totalAmount > Number(appliedCoupon.maxOrderValue)
            ) {
                return res.status(400).json({
                    success: false,
                    message: `Maximum order value is ₹${appliedCoupon.maxOrderValue}`
                });
            }

            // Calculate discount
            const discountValue = Number(appliedCoupon.discountValue);

            if (
                !Number.isFinite(discountValue) ||
                discountValue <= 0
            ) {
                return res.status(400).json({
                    success: false,
                    message: "Invalid coupon discount value"
                });
            }

            if (appliedCoupon.discountType === "percentage") {

                if (discountValue > 100) {
                    return res.status(400).json({
                        success: false,
                        message: "Invalid percentage discount"
                    });
                }

                discountAmount = Math.round(
                    totalAmount * discountValue / 100
                );

            } else if (appliedCoupon.discountType === "fixed") {

                discountAmount = Math.round(discountValue);

            } else {
                return res.status(400).json({
                    success: false,
                    message: "Invalid coupon discount type"
                });
            }

            // Discount cannot exceed total
            discountAmount = Math.min(
                discountAmount,
                totalAmount
            );

            if (discountAmount <= 0) {
                return res.status(400).json({
                    success: false,
                    message: "Coupon discount is too small"
                });
            }

            finalAmount = totalAmount - discountAmount;

            if (finalAmount <= 0) {
                return res.status(400).json({
                    success: false,
                    message: "Final amount must be greater than zero"
                });
            }
        }

        // 9. Convert final amount into paise
        const amountInPaise = finalAmount * 100;

        if (!Number.isSafeInteger(amountInPaise)) {
            return res.status(400).json({
                success: false,
                message: "Invalid payment amount"
            });
        }

        // 10. Generate unique order number
        const orderNumber =
            "VLM-" +
            Date.now() +
            "-" +
            randomBytes(3).toString("hex").toUpperCase();

        // 11. Create order in MongoDB
        order = await Order.create({
            orderNumber,
            user: req.user._id,
            products: orderProducts,
            totalAmount,
            discountAmount,
            finalAmount,
            couponId: appliedCoupon ? appliedCoupon._id : null,
            couponCode: appliedCoupon ? appliedCoupon.couponCode : null,
            currency: "inr",
            paymentMethod: "Stripe",
     paymentStatus: "paid",
orderStatus: "placed"
        });

        // 12. Create Stripe coupon
        let stripeCoupon = null;

        if (appliedCoupon) {
            stripeCoupon = await stripe.coupons.create({
                amount_off: discountAmount * 100,
                currency: "inr",
                duration: "once"
            });
        }

        // 13. Prepare Stripe Checkout Session
        const sessionData = {
            mode: "payment",

            line_items: orderProducts.map(item => {
                const product = products.find(
                    p => String(p._id) === String(item.product)
                );

                return {
                    price_data: {
                        currency: "inr",

                        product_data: {
                            name: product.name
                        },

                        unit_amount: item.price * 100
                    },

                    quantity: item.quantity
                };
            }),

            success_url:
                `${process.env.FRONTEND_URL}/payment-success?session_id={CHECKOUT_SESSION_ID}&orderId=${order._id}`,

            cancel_url:
                `${process.env.FRONTEND_URL}/cart`,

            metadata: {
                orderId: order._id.toString(),
                orderNumber: orderNumber,
                userId: req.user._id.toString()
            }
        };

        // 14. Apply Stripe discount
        if (stripeCoupon) {
            sessionData.discounts = [
                {
                    coupon: stripeCoupon.id
                }
            ];
        }

        // 15. Create Checkout Session
        const session = await stripe.checkout.sessions.create(
            sessionData
        );

        // 16. Save session ID
        order.checkoutSessionId = session.id;
        await order.save();

        // 17. Send checkout URL to frontend
        return res.status(200).json({
            success: true,
            message: "Checkout session created successfully",
            url: session.url,
            orderId: order._id,
            orderNumber: order.orderNumber
        });

    } catch (error) {

        console.error("Checkout Error:", error);

        // Delete pending order if session was not created
        if (order && !order.checkoutSessionId) {
            await Order.findByIdAndDelete(order._id).catch(err => {
                console.error("Order cleanup error:", err);
            });
        }

        return res.status(500).json({
            success: false,
            message: error.message || "Unable to create checkout session"
        });
    }
};

export default createCheckoutSession;


import mongoose from "mongoose";

const orderSchema = new mongoose.Schema(
    {
        // User who placed the order
        user: {
            type: mongoose.Schema.Types.ObjectId,
            ref: "User",
            required: true
        },

        // Ordered products
        products: [
            {
                product: {
                    type: mongoose.Schema.Types.ObjectId,
                    ref: "Product",
                    required: true
                },

                quantity: {
                    type: Number,
                    required: true,
                    min: 1
                },

                price: {
                    type: Number,
                    required: true,
                    min: 0
                }
            }
        ],

        // Original cart amount before discount
        totalAmount: {
            type: Number,
            required: true,
            min: 0
        },

        // Coupon details
        couponId: {
            type: mongoose.Schema.Types.ObjectId,
            ref: "Coupon",
            default: null
        },

        couponCode: {
            type: String,
            default: null
        },

        // Discount amount
        discountAmount: {
            type: Number,
            default: 0,
            min: 0
        },

        // Final amount after discount
        finalAmount: {
            type: Number,
            required: true,
            min: 0
        },

        // Currency
        currency: {
            type: String,
            default: "inr",
            lowercase: true
        },

        // Stripe payment details
        paymentIntentId: {
            type: String,
            default: null
        },

        checkoutSessionId: {
            type: String,
            default: null
        },

        // Unique order number
        orderNumber: {
            type: String,
            unique: true,
            sparse: true
        },

        // Payment status
        paymentStatus: {
            type: String,
            enum: ["pending", "paid", "failed"],
            default: "pending"
        },
        confirmationEmailSent: {
    type: Boolean,
    default: false
},

        // Order delivery status
        orderStatus: {
            type: String,
            enum: [
                "pending",
                "processing",
                "shipped",
                "delivered",
                "cancelled"
            ],
            default: "pending"
        }
    },
    {
        timestamps: true
    }
);

const Order = mongoose.model("Order", orderSchema);

export default Order;

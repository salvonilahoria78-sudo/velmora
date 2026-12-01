import mongoose from "mongoose";// coupon use krn vale customer da record save hoye ga 

const couponUsageSchema = new mongoose.Schema(
    {
        userId: {
            type: mongoose.Schema.Types.ObjectId,
            ref: "User",
            required: true
        },

        couponId: {
            type: mongoose.Schema.Types.ObjectId,
            ref: "Coupon",
            required: true
        },

        orderId: {
            type: mongoose.Schema.Types.ObjectId,
            ref: "Order",
            required: true
        },

        discountAmount: {
            type: Number,
            required: true,
            min: 0
        },

        usedAt: {
            type: Date,
            default: Date.now
        }
    },
    { timestamps: true }
);

const CouponUsage = mongoose.model("CouponUsage", couponUsageSchema);
couponUsageSchema.index(
    { userId: 1, couponId: 1 },
    { unique: true }
);

export default CouponUsage;
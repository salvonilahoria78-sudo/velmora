import Coupon from "../models/coupon/Coupon.js";
import CouponUsage from "../models/coupon/couponUsage.js";
import User from "../models/user.js";

// ADD COUPON
export const addCoupon = async (req, res) => {
    try {
        const { couponCode, couponType,festivalName, customerType, discountType, discountValue, minOrderValue, maxOrderValue, startDate,  endDate, usageLimit,perUserLimit,  isActive } = req.body;

        // Required fields validation
        if (
            !couponCode ||
            !couponType ||
            !customerType ||
            !discountType ||
            discountValue == null ||
            usageLimit == null ||
            perUserLimit == null
        ) {
            return res.status(400).json({
                message: "Please provide all required fields"
            });
        }

        // Discount value validation
        if (discountValue < 1) {
            return res.status(400).json({
                message: "Discount value must be greater than 0"
            });
        }

        // Usage limit validation
        if (usageLimit < 1 || perUserLimit < 1) {
            return res.status(400).json({
                message: "Usage limits must be at least 1"
            });
        }

        // Order amount validation
        if (
            minOrderValue != null &&
            maxOrderValue != null &&
            maxOrderValue < minOrderValue
        ) {
            return res.status(400).json({
                message: "Maximum order value cannot be less than minimum order value"
            });
        }

        // Date validation
        if (startDate && endDate && new Date(endDate) < new Date(startDate)) {
            return res.status(400).json({
                message: "End date cannot be before start date"
            });
        }

        // Check duplicate coupon
        const existingCoupon = await Coupon.findOne({
            couponCode: couponCode.trim().toUpperCase()
        });

        if (existingCoupon) {
            return res.status(400).json({
                message: "Coupon code already exists"
            });
        }

        // Create new coupon
        const newCoupon = await Coupon.create({
            couponCode,
            couponType,
            festivalName,
            customerType,
            discountType,
            discountValue,
            minOrderValue,
            maxOrderValue,
            startDate,
            endDate,
            usageLimit,
            perUserLimit,
            isActive
        });

        return res.status(201).json({
            success: true,
            message: "Coupon created successfully",
            coupon: newCoupon
        });

    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message
        });
    }
};
// GET ALL COUPONS
export const getCoupons = async (req, res) => {
    try {
        const coupons = await Coupon.find().sort({ createdAt: -1 });

        return res.status(200).json({
            success: true,
            coupons
        });

    } catch (error) {
        return res.status(500).json({
            success: false,
            message: error.message
        });
    }
};
// UPDATE COUPON
export const updateCoupon = async (req, res) => {
    try {
        const { id } = req.params;

        const {
            couponCode,
            couponType,
            festivalName,
            customerType,
            discountType,
            discountValue,
            minOrderValue,
            maxOrderValue,
            startDate,
            endDate,
            usageLimit,
            perUserLimit,
            isActive
        } = req.body;

        // Check coupon exists
        const existingCoupon = await Coupon.findById(id);

        if (!existingCoupon) {
            return res.status(404).json({
                message: "Coupon not found"
            });
        }

        // Check duplicate coupon code
        if (couponCode) {
            const duplicateCoupon = await Coupon.findOne({
                couponCode: couponCode.trim().toUpperCase(),
                _id: { $ne: id }
            });

            if (duplicateCoupon) {
                return res.status(400).json({
                    message: "Coupon code already exists"
                });
            }
        }

        // Update coupon
        const updatedCoupon = await Coupon.findByIdAndUpdate(
            id,
            {
                couponCode,
                couponType,
                festivalName,
                customerType,
                discountType,
                discountValue,
                minOrderValue,
                maxOrderValue,
                startDate,
                endDate,
                usageLimit,
                perUserLimit,
                isActive
            },
            {
                new: true,
                runValidators: true
            }
        );

        return res.status(200).json({
            success: true,
            message: "Coupon updated successfully",
            coupon: updatedCoupon
        });

    } catch (error) {
        return res.status(500).json({
            success: false,
            message: error.message
        });
    }
};
//delete coupon


// DELETE COUPON
export const deleteCoupon = async (req, res) => {
    try {
        const { id } = req.params;

        // Check coupon exists
        const existingCoupon = await Coupon.findById(id);

        if (!existingCoupon) {
            return res.status(404).json({
                success: false,
                message: "Coupon not found"
            });
        }

        // Check whether coupon has been used
        if (existingCoupon.usedCount > 0) {

            // Deactivate instead of permanently deleting
            existingCoupon.isActive = false;

            await existingCoupon.save();

            return res.status(200).json({
                success: true,
                message: "Coupon has already been used, so it was deactivated instead of deleted."
            });
        }

        // Permanently delete unused coupon
        await Coupon.findByIdAndDelete(id);

        return res.status(200).json({
            success: true,
            message: "Coupon deleted successfully"
        });

    } catch (error) {
        return res.status(500).json({
            success: false,
            message: error.message
        });
    }
};
// GET AVAILABLE COUPONS FOR USER

export const getAvailableCoupons = async (req, res) => {
    try {
        const { userId } = req.params;

        // 1. Find user
        const user = await User.findById(userId);

        if (!user) {
            return res.status(404).json({
                success: false,
                message: "User not found"
            });
        }

        // 2. Check completed orders
       let customerTypes = ["allCustomers"];

if (user.completedOrders === 0) {
    customerTypes.push("firstOrder");
} 
else if (user.completedOrders === 1) {
    customerTypes.push("secondOrder");
} 
else if (user.completedOrders === 2) {
    customerTypes.push("thirdOrder");
}

        // 3. Find active and valid coupons
        const today = new Date();

        const coupons = await Coupon.find({
            isActive: true,
customerType: {
    $in: customerTypes
},
        $expr: {
    $lt: ["$usedCount", "$usageLimit"]
},

            $and: [
                {
                    $or: [
                        { startDate: null },
                        { startDate: { $lte: today } }
                    ]
                },
                {
                    $or: [
                        { endDate: null },
                        { endDate: { $gte: today } }
                    ]
                }
            ]
        }).sort({ createdAt: -1 });

        // 4. Check already used coupons
        const availableCoupons = [];

        for (const coupon of coupons) {

            const usageCount = await CouponUsage.countDocuments({
                userId: user._id,
                couponId: coupon._id
            });

            if (usageCount < coupon.perUserLimit) {
                availableCoupons.push(coupon);
            }
        }

        // 5. Send response
        return res.status(200).json({
            success: true,
            coupons: availableCoupons
        });

    } catch (error) {
        return res.status(500).json({
            success: false,
            message: error.message
        });
    }
};






import Order from "../models/Order.js";

// =====================================
// GET LOGGED-IN USER'S ORDERS
// =====================================

export const getMyOrders = async (req, res) => {
    try {
        const orders = await Order.find({
            user: req.user._id
        })
            .populate("products.product", "name image price")
            .sort({ createdAt: -1 });

        return res.status(200).json({
            success: true,
            message: "Your orders fetched successfully",
            totalOrders: orders.length,
            orders
        });

    } catch (error) {
        console.error("Get My Orders Error:", error);

        return res.status(500).json({
            success: false,
            message: "Unable to fetch your orders"
        });
    }
};

// =====================================
// GET SINGLE USER ORDER DETAILS
// =====================================

export const getMyOrderDetails = async (req, res) => {
    try {
        const order = await Order.findOne({
            _id: req.params.id,
            user: req.user._id
        })
            .populate("products.product", "name image price");

        if (!order) {
            return res.status(404).json({
                success: false,
                message: "Order not found"
            });
        }

        return res.status(200).json({
            success: true,
            order
        });

    } catch (error) {
        console.error("Get Order Details Error:", error);

        return res.status(500).json({
            success: false,
            message: "Unable to fetch order details"
        });
    }
};


import Order from "../models/Order.js";

// =================================
// 1. GET ALL ORDERS
// =================================

export const getAllOrders = async (req, res) => {
    try {

        // Database se saare orders fetch karo
        // Cart collection ka use nahi ho raha
        const orders = await Order.find()
            .populate("user", "name email")
            .populate("products.product", "name image price")
            .populate("couponId", "couponCode discountValue")
            .sort({ createdAt: -1 });

        // Payment status terminal mein check karo
        console.log("========== ADMIN ORDERS ==========");

        console.log("Total Orders:", orders.length);

        console.log(
            "Order Payment Details:",
            orders.map((order) => ({
                orderId: order.orderNumber || order._id,
                paymentStatus: order.paymentStatus,
                orderStatus: order.orderStatus,
                paymentIntentId: order.paymentIntentId,
                checkoutSessionId: order.checkoutSessionId,
                amount: order.totalAmount
            }))
        );

        console.log("===================================");

        return res.status(200).json({
            success: true,
            totalOrders: orders.length,
            orders
        });

    } catch (error) {

        console.error("Get all orders error:", error);

        return res.status(500).json({
            success: false,
            message: "Failed to fetch orders"
        });
    }
};


// =================================
// 2. GET SINGLE ORDER DETAILS
// =================================

export const getOrderDetails = async (req, res) => {
    try {

        const { id } = req.params;

        const order = await Order.findById(id)
            .populate("user", "name email")
            .populate("products.product", "name image price")
            .populate("couponId", "couponCode discountValue");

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

        console.error("Get order details error:", error);

        return res.status(500).json({
            success: false,
            message: "Failed to fetch order details"
        });
    }
};


// =================================
// 3. UPDATE ORDER STATUS
// =================================

export const updateOrderStatus = async (req, res) => {
    try {

        const { id } = req.params;
        const { orderStatus } = req.body;

        const allowedStatuses = [
            "pending",
            "processing",
            "shipped",
            "delivered",
            "cancelled"
        ];

        // Check valid status
        if (!allowedStatuses.includes(orderStatus)) {
            return res.status(400).json({
                success: false,
                message: "Invalid order status"
            });
        }

        // Find order
        const order = await Order.findById(id);

        if (!order) {
            return res.status(404).json({
                success: false,
                message: "Order not found"
            });
        }

        // Payment complete hona zaroori hai
        // Processing, shipped aur delivered ke liye
        if (
            order.paymentStatus !== "paid" &&
            ["processing", "shipped", "delivered"].includes(orderStatus)
        ) {
            return res.status(400).json({
                success: false,
                message: "Payment is not completed. This order cannot be processed."
            });
        }

        // Update order status
        order.orderStatus = orderStatus;

        await order.save();

        return res.status(200).json({
            success: true,
            message: "Order status updated successfully",
            order
        });

    } catch (error) {

        console.error("Update order status error:", error);

        return res.status(500).json({
            success: false,
            message: "Failed to update order status"
        });
    }
};
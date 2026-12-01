import User from "../models/user.js";
import Order from "../models/Order.js";

// GET ALL CUSTOMERS
export const getAllCustomers = async (req, res) => {
    try {

        const customers = await User.find({
            role: { $ne: "admin" }
        })
            .select("-password")
            .sort({ createdAt: -1 })
            .lean();

        const customerIds = customers.map(user => user._id);

        // Count orders of each customer
        const orderCounts = await Order.aggregate([
            {
                $match: {
                    user: { $in: customerIds }
                }
            },
            {
                $group: {
                    _id: "$user",
                    totalOrders: { $sum: 1 }
                }
            }
        ]);

        const orderMap = {};

        orderCounts.forEach(order => {
            orderMap[order._id.toString()] = order.totalOrders;
        });

       const result = customers.map(customer => ({
    ...customer,

    // Old customers ke liye ObjectId se date
    createdAt: customer.createdAt || customer._id.getTimestamp(),

    totalOrders: orderMap[customer._id.toString()] || 0
}));

        return res.status(200).json({
            success: true,
            totalCustomers: result.length,
            customers: result
        });

    } catch (error) {

        console.error("Get customers error:", error);

        return res.status(500).json({
            success: false,
            message: "Failed to fetch customers"
        });
    }
};


// GET SINGLE CUSTOMER
export const getCustomerDetails = async (req, res) => {
    try {

        const customer = await User.findById(req.params.id)
            .select("-password");

        if (!customer || customer.role === "admin") {
            return res.status(404).json({
                success: false,
                message: "Customer not found"
            });
        }

        const orders = await Order.find({
            user: customer._id
        })
            .populate("products.product", "name image price")
            .sort({ createdAt: -1 });

        return res.status(200).json({
            success: true,
            customer,
            totalOrders: orders.length,
            orders
        });

    } catch (error) {

        console.error("Customer details error:", error);

        return res.status(500).json({
            success: false,
            message: "Failed to fetch customer details"
        });
    }
};
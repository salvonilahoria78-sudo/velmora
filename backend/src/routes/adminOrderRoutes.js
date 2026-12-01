import express from "express";

import {
    getAllOrders,
    getOrderDetails,
    updateOrderStatus
} from "../controller/adminOrderController.js";

import {
    protect,
    adminOnly
} from "../middlewares/authMiddleware.js";

const router = express.Router();

// Get all orders
router.get("/", protect, adminOnly, getAllOrders);

// Get single order
router.get("/:id", protect, adminOnly, getOrderDetails);

// Update order status
router.put("/:id/status", protect, adminOnly, updateOrderStatus);

export default router;
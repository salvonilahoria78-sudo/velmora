
import express from "express";

import {
    getMyOrders,
    getMyOrderDetails
} from "../controller/userOrderController.js";

import { protect } from "../middlewares/authMiddleware.js";

const router = express.Router();

// Get logged-in user's all orders
router.get("/my-orders", protect, getMyOrders);

// Get single order details
router.get("/my-orders/:id", protect, getMyOrderDetails);

export default router;

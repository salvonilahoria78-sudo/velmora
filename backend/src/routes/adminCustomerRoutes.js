import express from "express";

import {
    getAllCustomers,
    getCustomerDetails
} from "../controller/adminCustomerController.js";

import { protect, adminOnly } from "../middlewares/authMiddleware.js";

const router = express.Router();

// All customers
router.get("/", protect, adminOnly, getAllCustomers);

// Single customer details
router.get("/:id", protect, adminOnly, getCustomerDetails);

export default router;
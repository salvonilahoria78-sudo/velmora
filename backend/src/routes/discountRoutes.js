
import express from "express";

import {
    addDiscount,
    getDiscounts,
    getDiscountById,
    updateDiscount,
    deleteDiscount
} from "../controller/discountController.js";

const router = express.Router();

// Add Discount
router.post("/", addDiscount);

// Get All Discounts
router.get("/", getDiscounts);

// Get Single Discount
router.get("/:id", getDiscountById);

// Update Discount
router.put("/:id", updateDiscount);

// Delete Discount
router.delete("/:id", deleteDiscount);

export default router;


import express from "express";

import {
    addCoupon,
    getCoupons,
    updateCoupon,
    deleteCoupon,
    getAvailableCoupons
} from "../controller/couponController.js";
import { protect } from "../middlewares/authMiddleware.js";

const router = express.Router();

// ADD COUPON
router.post("/add", addCoupon);

// GET ALL COUPONS
router.get("/", getCoupons);

// UPDATE COUPON
router.put("/:id", updateCoupon);

// DELETE COUPON
router.delete("/:id", deleteCoupon);
// GET AVAILABLE COUPONS FOR USER
router.get("/available/:userId", protect, getAvailableCoupons);

export default router;
import express from "express";

import {addToWishlist, getWishlist, removeFromWishlist} from "../controller/wishlistController.js";

const router = express.Router();

// Add product to wishlist
router.post("/", addToWishlist);

// Get user's wishlist
router.get("/", getWishlist);

// Remove product from wishlist
router.delete("/:productId", removeFromWishlist);

export default router;
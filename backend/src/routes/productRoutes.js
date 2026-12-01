import express from "express";

import {
    addProduct,
    getProducts,
    updateProduct,
    deleteProduct
} from "../controller/productController.js";

const router = express.Router();

// Add new product
router.post("/", addProduct);

// Get all products
router.get("/", getProducts);

// Update product
router.put("/:id", updateProduct);

// Delete product
router.delete("/:id", deleteProduct);

export default router;
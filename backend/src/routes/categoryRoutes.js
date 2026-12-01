import express from "express";
import {addCategory, getCategories, getCategoryById, updateCategory, deleteCategory} from "../controller/categoryController.js";

const router = express.Router();

// POST - Add category
router.post("/", addCategory);

// GET - Get all categories
router.get("/", getCategories);

// GET - Get category by ID
router.get("/:id", getCategoryById);

// PUT - Update category
router.put("/:id", updateCategory);

// DELETE - Delete category
router.delete("/:id", deleteCategory);

export default router;
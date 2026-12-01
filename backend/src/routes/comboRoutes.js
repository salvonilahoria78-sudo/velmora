
import express from "express";

import {
    addCombo,
    getCombos,
    getAllCombos,
    getComboById,
    updateCombo,
    deleteCombo
} from "../controller/comboController.js";

const router = express.Router();

// Customer routes
router.get("/", getCombos);

// Admin routes
router.get("/admin/all", getAllCombos);
router.post("/add", addCombo);
router.put("/update/:id", updateCombo);
router.delete("/delete/:id", deleteCombo);

// Single combo route (always keep at the end)
router.get("/:id", getComboById);

export default router;

import express from "express";
import { addToCart, getCart, removeFromCart, updateCart,  addComboToCart, removeComboFromCart,
    updateComboCart } from "../controller/cartController.js";

const router = express.Router(); 

router.post("/add", addToCart);
router.get("/get", getCart);
router.delete("/remove", removeFromCart);
router.put("/update", updateCart);
router.post("/add-combo", addComboToCart);
router.delete("/remove-combo", removeComboFromCart);
router.put("/update-combo", updateComboCart);
export default router;
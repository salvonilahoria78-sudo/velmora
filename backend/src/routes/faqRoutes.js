import express from "express";

import {
getFAQs,
addFAQ,
updateFAQ,
deleteFAQ
} from "../controller/faqController.js";

const router = express.Router();

// Get all FAQs
router.get("/", getFAQs);

// Add a new FAQ
router.post("/", addFAQ);

// Update an existing FAQ
router.put("/:id", updateFAQ);

// Delete an FAQ
router.delete("/:id", deleteFAQ);

export default router;

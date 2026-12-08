import "dotenv/config";
import dns from "node:dns";

dns.setServers(["8.8.8.8", "8.8.4.4"]);
import express from "express";
import mongoose from "mongoose";
import dotenv from "dotenv";
import cors from "cors";

import userRoutes from "./routes/userRoutes.js";
import productRoutes from "./routes/productRoutes.js";
import categoryRoutes from "./routes/categoryRoutes.js";
import wishlistRoutes from "./routes/wishlistRoutes.js";
import cartRoutes from "./routes/cartRoutes.js";
import faqRoutes from "./routes/faqRoutes.js";
import uploadRoutes from "./routes/uploadRoutes.js"
import policyRoutes from "./routes/policyRoutes.js";
import discountRoutes from "./routes/discountRoutes.js";
import couponRoutes from "./routes/couponRoutes.js";
import paymentRoutes from "./routes/paymentRoutes.js";
import { stripeWebhook } from "./controller/webhookController.js";
import adminCustomerRoutes from "./routes/adminCustomerRoutes.js";
import adminOrderRoutes from "./routes/adminOrderRoutes.js";
import userOrderRoutes from "./routes/userOrderRoutes.js";
import comboRoutes from "./routes/comboRoutes.js";


dotenv.config();

const app = express();


// Middleware
app.use(cors({
    origin: [
        "http://localhost:5173",
        "https://velmora-frontend.onrender.com",
        "https://velmora-6rf6.vercel.app"
    ],
    credentials: true
}));
app.post(
  "/api/payments/webhook",
  express.raw({ type: "application/json" }),
  stripeWebhook
);


app.use(express.json());


// Routes
app.use("/api/users", userRoutes);
app.use("/api/products", productRoutes);
app.use("/api/categories", categoryRoutes);
app.use("/api/wishlist", wishlistRoutes);
app.use("/api/cart", cartRoutes);
app.use("/api/faqs", faqRoutes);
app.use("/api/upload", uploadRoutes);
app.use("/api/policies", policyRoutes);
app.use("/api/discounts", discountRoutes);
app.use("/api/coupons", couponRoutes);
app.use("/api/payments", paymentRoutes);
app.use("/api/admin/customers", adminCustomerRoutes);
app.use("/api/admin/orders", adminOrderRoutes);
app.use("/api/orders", userOrderRoutes);
app.use("/api/combos", comboRoutes);

// MongoDB connection
mongoose
    .connect(process.env.MONGO_URI)
    .then(() => {
        console.log("MongoDB connected successfully");
    })
    .catch((error) => {
        console.error("MongoDB connection failed:", error);
    });

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});
import express from "express";
import {forgotPassword, resetPassword} from "../controller/forgotPassword.js";


import {
    registerUser,
    loginUser,
    verifyEmailOTP,
    resendEmailOTP
} from "../controller/user.js";

const router = express.Router();

router.post("/register", registerUser);
router.post("/login", (req, res, next) => {
    console.log("LOGIN ROUTE HIT");
    next();
}, loginUser);
router.post("/verify-email", verifyEmailOTP);
router.post("/resend-otp", resendEmailOTP);
router.post("/forgot-password", forgotPassword);
router.post("/reset-password/:token", resetPassword);
// Temporary testing route
router.get("/test", (req, res) => {
    res.send("User routes working successfully!");
});

export default router;
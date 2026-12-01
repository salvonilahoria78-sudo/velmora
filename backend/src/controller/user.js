import User from "../models/user.js";
import bcrypt from "bcryptjs";
import { sendEmail } from "../emails/sendEmail.js";
import { registerUser } from "./registerController.js";
import { loginUser } from "./loginController.js";
import { verifyEmailOTP } from "../emails/verifyEmailOTP.js";
import { resendEmailOTP } from "../emails/resendotp.js";


export {
    registerUser,
    loginUser,
    verifyEmailOTP,
    resendEmailOTP
};
import dotenv from "dotenv";
import { sendEmail } from "./emails/sendEmail.js";

dotenv.config();

const testEmail = async () => {
try {
await sendEmail(
"test34@yopmail.com",
"Welcome to Velmora!",
"Hello! This is a test email from Velmora."
);


    console.log("Test completed!");
} catch (error) {
    console.error("Test failed:", error.message);
}


};

testEmail();

import "dotenv/config";
import nodemailer from "nodemailer";

const transporter = nodemailer.createTransport({
host: process.env.EMAIL_HOST,
port: Number(process.env.EMAIL_PORT),
secure: false,
auth: {
user: process.env.EMAIL_USER,
pass: process.env.EMAIL_PASS,
},
});

export const sendEmail = async (to, subject, text) => {
try {
const info = await transporter.sendMail({
from: `"Velmora" <${process.env.EMAIL_USER}>`,
to,
subject,
text,
});


    console.log("Email sent successfully!");
    console.log("Preview URL:", nodemailer.getTestMessageUrl(info));

    return info;
} catch (error) {
    console.error("Email sending failed:", error.message);
    throw error;
}


};

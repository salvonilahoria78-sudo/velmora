
import nodemailer from "nodemailer";

const transporter = nodemailer.createTransport({
    host: process.env.EMAIL_HOST,
    port: Number(process.env.EMAIL_PORT),
    secure: Number(process.env.EMAIL_PORT) === 465,
    auth: {
        user: process.env.EMAIL_USER,
        pass: process.env.EMAIL_PASS,
    },
    connectionTimeout: 15000,
    greetingTimeout: 15000,
    socketTimeout: 20000,
});

export const sendEmail = async (to, subject, text) => {
    try {
        const info = await transporter.sendMail({
            from: `"Velmora" <${process.env.EMAIL_USER}>`,
            to,
            subject,
            text,
        });

        console.log("OTP email sent successfully:", info.messageId);
        return info;

    } catch (error) {
        console.error("OTP email failed:", error);
        throw error;
    }
};

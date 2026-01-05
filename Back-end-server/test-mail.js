import dotenv from "dotenv";
import transporter from "./config/nodemailer.js";

dotenv.config();

async function testMail() {
  try {
    await transporter.verify();
    console.log("Transporter verified ✅");
    const info = await transporter.sendMail({
      from: process.env.SENDER_EMAIL,
      to: process.env.SENDER_EMAIL,
      subject: "Test Mail - Hallo",
      text: "Hallo — this is a test email from your app.",
    });
    console.log("Mail sent:", info.response || info);
  } catch (err) {
    console.error("Mail error:", err);
  }
}

testMail();

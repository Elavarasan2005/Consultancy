import express from "express";
import mongoose from "mongoose";
import dotenv from "dotenv";
import cors from "cors";
import nodemailer from "nodemailer";
import Order from "./models/Order.js";

dotenv.config();

const app = express();
app.use(cors());
app.use(express.json());

/* =========================
   DEBUG ENV (TEMPORARY)
========================= */
console.log("EMAIL_USER:", process.env.EMAIL_USER);
console.log("EMAIL_PASS length:", process.env.EMAIL_PASS?.length);

/* =========================
   MongoDB Connection
========================= */
mongoose
  .connect(process.env.MONGO_URI)
  .then(() => console.log("✅ MongoDB connected"))
  .catch((err) =>
    console.error("❌ MongoDB connection failed:", err.message)
  );

/* =========================
   Nodemailer Transporter
========================= */
const transporter = nodemailer.createTransport({
  host: "smtp.gmail.com",
  port: 587,
  secure: false,
  auth: {
    user: process.env.EMAIL_USER,
    pass: process.env.EMAIL_PASS,
  },
});

/* Verify mail config */
transporter
  .verify()
  .then(() => console.log("✅ Mail transporter verified"))
  .catch((err) =>
    console.error("❌ Mail transporter error:", err.message)
  );

/* =========================
   TEST MAIL ROUTE
========================= */
app.get("/test-mail", async (req, res) => {
  try {
    await transporter.sendMail({
      from: `"Ganesh Handlooms" <${process.env.EMAIL_USER}>`,
      to: process.env.EMAIL_USER,
      subject: "TEST MAIL",
      text: "If you receive this mail, Nodemailer is working.",
      replyTo: process.env.EMAIL_USER,
      headers: {
        "X-Priority": "1",
        "X-Mailer": "NodeMailer",
      },
    });
    res.send("Mail sent");
  } catch (err) {
    console.error("MAIL ERROR:", err.message);
    res.status(500).send(err.message);
  }
});

/* =========================
   Order API
========================= */
app.post("/api/orders", async (req, res) => {
  try {
    const { name, phone, address, productName, price } = req.body;

    if (!name || !phone || !address || !productName || !price) {
      return res
        .status(400)
        .json({ success: false, message: "Missing fields" });
    }

    /* Save order */
    const newOrder = new Order({
      name,
      phone,
      address,
      productName,
      price,
    });
    await newOrder.save();

    console.log("📧 Sending mail from:", process.env.EMAIL_USER);

    /* Send email */
    await transporter.sendMail({
      from: `"Ganesh Handlooms" <${process.env.EMAIL_USER}>`,
      to: process.env.EMAIL_USER,
      replyTo: process.env.EMAIL_USER,
      subject: `New Order Received - ${productName}`,
      text: `
New Order Received

Customer Name: ${name}
Phone: ${phone}
Address: ${address}

Product: ${productName}
Price: ₹${price}
      `,
      headers: {
        "X-Priority": "1",
        "X-Mailer": "NodeMailer",
      },
    });

    res.status(201).json({
      success: true,
      message: "Order placed successfully and mail sent",
    });
  } catch (error) {
    console.error("❌ Order error:", error.message);
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
});

/* =========================
   Health Check
========================= */
app.get("/", (req, res) => {
  res.send("✅ Ganesh Handlooms Backend Running");
});

/* =========================
   Start Server
========================= */
const PORT = process.env.PORT || 5000;
app.listen(PORT, () =>
  console.log(`🚀 Server running on port ${PORT}`)
);

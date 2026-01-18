import express from "express";
import mongoose from "mongoose";
import dotenv from "dotenv";
import cors from "cors";
import nodemailer from "nodemailer";
import Order from "./models/Order.js";

// Load environment variables
dotenv.config();

const app = express();
app.use(cors());
app.use(express.json());

// ✅ Connect to MongoDB
mongoose
  .connect(process.env.MONGO_URI, {
    useNewUrlParser: true,
    useUnifiedTopology: true,
  })
  .then(() => console.log("✅ MongoDB connected"))
  .catch((err) => console.error("❌ MongoDB connection failed:", err));

// ✅ Order API
app.post("/api/orders", async (req, res) => {
  try {
    const { name, phone, address, productName, price } = req.body;

    if (!name || !phone || !address || !productName || !price) {
      return res.status(400).json({ success: false, message: "Missing fields" });
    }

    // Save the order to MongoDB
    const newOrder = new Order({ name, phone, address, productName, price });
    await newOrder.save();

    // Setup Nodemailer transporter (Gmail)
    const transporter = nodemailer.createTransport({
      service: "gmail",
      auth: {
        user: process.env.EMAIL_USER, // Your Gmail ID
        pass: process.env.EMAIL_PASS, // Your Gmail App Password
      },
    });

    // Mail content
    const mailOptions = {
      from: process.env.EMAIL_USER,
      to: process.env.EMAIL_USER, // Owner email (can be same)
      subject: `🧵 New Order Received - ${productName}`,
      text: `
New Order from Ganesh Handlooms

👤 Name: ${name}
📞 Contact: ${phone}
🏠 Address: ${address}

🧺 Product: ${productName}
💰 Price: ₹${price}

Please check your dashboard for details.
      `,
    };

    // Send email
    await transporter.sendMail(mailOptions);
    console.log("📧 Order email sent successfully!");

    res.status(201).json({ success: true, message: "Order saved and email sent!" });
  } catch (error) {
    console.error("❌ Error processing order:", error.message);
    res.status(500).json({ success: false, message: error.message });
  }
});

// ✅ Test route (optional)
app.get("/", (req, res) => {
  res.send("✅ Ganesh Factory Backend is Running...");
});

// ✅ Start server
const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`🚀 Server running on port ${PORT}`));

import React, { useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { toast } from "react-toastify";
import { jsPDF } from "jspdf";
import "./BuyPage.css";

export default function BuyPage() {
  const { state } = useLocation();
  const navigate = useNavigate();
  const product = state;

  const [formData, setFormData] = useState({
    name: "",
    phone: "",
    address: "",
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const generatePDF = () => {
    const doc = new jsPDF();
    const orderId = "GF-" + Math.floor(Math.random() * 100000);

    doc.setFont("helvetica", "bold");
    doc.setFontSize(18);
    doc.text("Ganesh Handlooms – Order Invoice", 20, 20);

    doc.setFontSize(12);
    doc.text(`Order ID: ${orderId}`, 20, 35);
    doc.text(`Customer Name: ${formData.name}`, 20, 45);
    doc.text(`Contact Number: ${formData.phone}`, 20, 55);
    doc.text("Delivery Address:", 20, 65);
    doc.text(formData.address, 20, 75, { maxWidth: 170 });

    doc.text("Product Details:", 20, 95);
    doc.text(`Product: ${product.name}`, 20, 105);
    doc.text(`Price: ₹${product.price}`, 20, 115);
    doc.text("Payment Mode: Cash on Delivery", 20, 125);
    doc.text("Thank you for shopping with us!", 20, 145);

    // download
    doc.save(`${orderId}_invoice.pdf`);
  };

  const handleOrder = async (e) => {
    e.preventDefault();

    if (!formData.name || !formData.phone || !formData.address) {
      toast.error("Please fill all fields before placing your order!");
      return;
    }

    // 1️⃣ Generate the PDF invoice for the customer
    generatePDF();

    // 2️⃣ Send order details to backend (save + email notification)
    try {
      const response = await fetch("http://localhost:5000/api/orders", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: formData.name,
          phone: formData.phone,
          address: formData.address,
          productName: product.name,
          price: product.price,
        }),
      });

      const data = await response.json();

      if (data.success) {
        toast.success(`Order placed successfully for ${product.name}!`);
      } else {
        toast.error("Order could not be saved. Please try again.");
      }
    } catch (error) {
      console.error("Error sending order:", error);
      toast.error("Server error! Could not connect to backend.");
    }

    // 3️⃣ Redirect to Shop after 3 seconds
    setTimeout(() => navigate("/shop"), 3000);
  };

  if (!product)
    return (
      <h2 style={{ textAlign: "center", marginTop: "50px" }}>
        No product selected!
      </h2>
    );

  return (
    <div className="buy-page">
      <div className="buy-card">
        <img src={product.img} alt={product.name} />
        <div className="buy-details">
          <h2>{product.name}</h2>
          <p>Price: ₹{product.price}</p>

          <form onSubmit={handleOrder} className="order-form">
            <label>Full Name</label>
            <input
              type="text"
              name="name"
              placeholder="Enter your name"
              value={formData.name}
              onChange={handleChange}
            />

            <label>Contact Number</label>
            <input
              type="tel"
              name="phone"
              placeholder="Enter your phone number"
              value={formData.phone}
              onChange={handleChange}
            />

            <label>Delivery Address</label>
            <textarea
              name="address"
              placeholder="Enter full address"
              value={formData.address}
              onChange={handleChange}
            ></textarea>

            <button type="submit">Place Order</button>
          </form>
        </div>
      </div>
    </div>
  );
}

import React from "react";
import { Link } from "react-router-dom";

import cloth1 from "../assets/cloth1.jpg";
import cloth2 from "../assets/cloth2.jpg";

export default function Shop() {
  const singlePieces = [
    {
      id: 1,
      name: "Cotton Handloom Cloth",
      price: 499,
      img: cloth1,
    },
    {
      id: 2,
      name: "Premium Woven Fabric",
      price: 699,
      img: cloth2,
    },
  ];

  return (
    <div className="shop-page">
      <h1 className="shop-title">🧵 Shop Our Handloom Products</h1>

      <section className="shop-section">
        <h2>Single Pieces</h2>

        <div className="product-grid">
          {singlePieces.map((item) => (
            <div className="product-card" key={item.id}>
              <img src={item.img} alt={item.name} />
              <h3>{item.name}</h3>
              <p>₹{item.price}</p>

              {/* ✅ PASS PRODUCT DATA */}
              <Link to="/buy" state={item}>
                <button>Buy Now</button>
              </Link>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}

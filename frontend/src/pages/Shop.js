import React from "react";
import { useNavigate } from "react-router-dom";
import cloth1 from "../assets/cloth1.jpg";
import cloth2 from "../assets/cloth2.jpg";
import bundle1 from "../assets/bundle1.jpg";
import bundle2 from "../assets/bundle2.jpg";

export default function Shop() {
  const navigate = useNavigate();

  const singleItems = [
    { id: 1, name: "Green Checked Handloom Cloth", price: 250, img: cloth1 },
    { id: 2, name: "White-Green Patterned Cloth", price: 300, img: cloth2 },
  ];

  const bundleItems = [
    { id: 3, name: "Blue Bundle – 20 Pieces", price: 4500, img: bundle1 },
    { id: 4, name: "Mixed Green-Blue Bundle – 30 Pieces", price: 6500, img: bundle2 },
  ];

  const handleBuy = (item) => navigate(`/buy/${item.id}`, { state: item });

  return (
    <div className="shop-wrapper">
      <h1 className="shop-heading">🧵 Shop Our Handloom Products</h1>

      <div className="shop-sections">
        <div className="shop-section">
          <h2>Single Pieces</h2>
          <div className="product-grid">
            {singleItems.map((item) => (
              <div className="product-card" key={item.id}>
                <img src={item.img} alt={item.name} />
                <h3>{item.name}</h3>
                <p>₹{item.price}</p>
                <button onClick={() => handleBuy(item)}>Buy Now</button>
              </div>
            ))}
          </div>
        </div>

        <div className="shop-section">
          <h2>Bundle Items</h2>
          <div className="product-grid">
            {bundleItems.map((item) => (
              <div className="product-card" key={item.id}>
                <img src={item.img} alt={item.name} />
                <h3>{item.name}</h3>
                <p>₹{item.price}</p>
                <button onClick={() => handleBuy(item)}>Buy Bundle</button>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

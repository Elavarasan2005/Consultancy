import React from "react";
import { Link } from "react-router-dom";

import weavingImg from "../assets/weaving.png";
import factory1 from "../assets/factory1.jpg";
import yarn from "../assets/yarn.jpg";
import machine1 from "../assets/machine1.jpg";
import machine2 from "../assets/machine2.jpg";
import process1 from "../assets/process1.png";
import process2 from "../assets/process2.png";

export default function About() {
  return (
    <div className="about-page">
      {/* Hero Section */}
      <section className="about-container">
        <div className="about-left">
          <h1 className="about-title">
            Welcome to <span>Ganesh Handlooms</span>
          </h1>
          <p className="about-text">
            At Ganesh Handlooms, we celebrate the art of traditional weaving
            passed down through generations. Each product blends heritage,
            skill, and sustainability — crafted by local artisans.
          </p>
          <p className="about-text">
            From raw yarn to finished fabric, every stage reflects our
            commitment to quality and craftsmanship.
          </p>
          <Link to="/shop">
            <button className="about-btn">🧺 Explore Our Collection</button>
          </Link>
        </div>

        <div className="about-right">
          <img src={weavingImg} alt="Handloom weaving" />
        </div>
      </section>

      {/* Factory Section */}
      <section className="factory-section">
        <h2>🏭 Our Weaving Factory</h2>
        <p>
          Our factory is the heart of Ganesh Handlooms. Skilled weavers work on
          handlooms and machines to produce elegant, durable fabrics.
        </p>

        <div className="gallery">
          <div className="gallery-item">
            <img src={factory1} alt="Factory storage" />
            <p>Colorful handloom fabrics ready for shipment.</p>
          </div>

          <div className="gallery-item">
            <img src={yarn} alt="Yarn" />
            <p>High-quality cotton yarns sourced ethically.</p>
          </div>

          <div className="gallery-item">
            <img src={machine1} alt="Weaving machine" />
            <p>Precision machinery blended with tradition.</p>
          </div>

          <div className="gallery-item">
            <img src={machine2} alt="Finishing machine" />
            <p>Final stage ensuring perfect patterns and colors.</p>
          </div>
        </div>
      </section>

      {/* Process Section */}
      <section className="process-section">
        <h2>🪡 Our Weaving Process</h2>
        <p>
          Every product passes through careful stages to achieve perfection.
        </p>

        <div className="process-gallery">
          <div className="process-item">
            <img src={process2} alt="Yarn preparation" />
            <h4>1️⃣ Yarn Preparation</h4>
            <p>Cotton yarns are prepared and dyed naturally.</p>
          </div>

          <div className="process-item">
            <img src={process1} alt="Warping and weaving" />
            <h4>2️⃣ Warping & Weaving</h4>
            <p>Yarns are aligned and woven into intricate patterns.</p>
          </div>

          <div className="process-item">
            <img src={factory1} alt="Packing and delivery" />
            <h4>3️⃣ Packing & Delivery</h4>
            <p>Fabrics are checked, packed, and delivered safely.</p>
          </div>
        </div>
      </section>
    </div>
  );
}

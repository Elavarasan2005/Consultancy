import React from "react";
import { Link } from "react-router-dom";
import weavingImg from "../assets/weaving.jpg";
import factory1 from "../assets/factory1.jpg";
import yarn from "../assets/yarn.jpg";
import machine1 from "../assets/machine1.jpg";
import machine2 from "../assets/machine2.jpg";
import process1 from "../assets/process1.jpg";
import process2 from "../assets/process2.jpg";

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
            that has been passed down through generations. Each product we make
            is a blend of heritage, skill, and sustainability — woven with
            precision by our local artisans.
          </p>
          <p className="about-text">
            From soft yarns to the finished fabric, every stage reflects our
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
          Our factory is the heartbeat of Ganesh Handlooms. Every day, skilled
          weavers work on handlooms and semi-automatic machines to produce
          durable, elegant fabrics that represent the rich tradition of Indian
          weaving.
        </p>
        <div className="gallery">
          <div className="gallery-item">
            <img src={factory1} alt="Factory storage" />
            <p>
              Stacks of colorful handloom fabrics — inspected, folded, and ready
              for shipment.
            </p>
          </div>

          <div className="gallery-item">
            <img src={yarn} alt="Yarn" />
            <p>
              High-quality cotton yarns sourced ethically, forming the base of
              every handwoven masterpiece.
            </p>
          </div>

          <div className="gallery-item">
            <img src={machine1} alt="Machine 1" />
            <p>
              Our weaving units combine heritage with precision machinery to
              maintain consistency and speed.
            </p>
          </div>

          <div className="gallery-item">
            <img src={machine2} alt="Machine 2" />
            <p>
              The final stage of fabric production — ensuring pattern alignment
              and color balance.
            </p>
          </div>
        </div>
      </section>

      {/* Process Section */}
      <section className="process-section">
        <h2>🪡 Our Weaving Process</h2>
        <p>
          Every handloom product goes through careful stages to achieve
          perfection. Here’s how we transform raw cotton yarn into beautiful
          woven fabrics.
        </p>
        <div className="process-gallery">
          <div className="process-item">
            <img src={process2} alt="Yarn Preparation" />
            <h4>1️⃣ Yarn Preparation</h4>
            <p>
              Cotton yarns are carefully prepared and dyed with natural and
              eco-friendly colors for weaving.
            </p>
          </div>

          <div className="process-item">
            <img src={process1} alt="Warping Process" />
            <h4>2️⃣ Warping & Weaving</h4>
            <p>
              The yarns are aligned and woven on looms to form strong and
              intricate patterns.
            </p>
          </div>

          <div className="process-item">
            <img src={factory1} alt="Packing" />
            <h4>3️⃣ Packing & Delivery</h4>
            <p>
              Finished fabrics are quality-checked, pressed, and packed safely
              for delivery to our customers.
            </p>
          </div>
        </div>
      </section>
    </div>
  );
}

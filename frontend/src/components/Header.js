import React from "react";
import { Link } from "react-router-dom";

export default function Header() {
  return (
    <header className="header">
      <h2>🧶 Ganesh Handlooms</h2>
      <nav>
        <Link to="/">About</Link>
        <Link to="/shop">Shop</Link>
      </nav>
    </header>
  );
}

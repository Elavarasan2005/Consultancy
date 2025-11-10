import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Header from "./components/Header";
import About from "./pages/About";
import Shop from "./pages/Shop";
import BuyPage from "./pages/BuyPage";
import { ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import "./App.css";

function App() {
  return (
    <Router>
      <Header />
      <ToastContainer position="top-center" autoClose={3000} />
      <Routes>
        <Route path="/" element={<About />} />
        <Route path="/shop" element={<Shop />} />
        <Route path="/buy/:id" element={<BuyPage />} />
      </Routes>
    </Router>
  );
}

export default App;

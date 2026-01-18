import express from "express";
import Cart from "../models/cartModel.js";
import Product from "../models/productModel.js";

const router = express.Router();

router.get("/", async (req, res) => {
  const cartItems = await Cart.find().populate("productId");
  res.json(cartItems);
});

router.post("/add", async (req, res) => {
  const { productId } = req.body;
  const cartItem = new Cart({ productId });
  await cartItem.save();
  res.json(cartItem);
});

export default router;

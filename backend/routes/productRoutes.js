import express from "express";
import Product from "../models/productModel.js";

const router = express.Router();

// get all products
router.get("/", async (req, res) => {
  const products = await Product.find();
  res.json(products);
});

// add product
router.post("/", async (req, res) => {
  const { name, price, type } = req.body;
  const newProduct = new Product({ name, price, type });
  await newProduct.save();
  res.json(newProduct);
});

export default router;

import mongoose from "mongoose";

const productSchema = new mongoose.Schema({
  name: { type: String, required: true },
  price: { type: Number, required: true },
  type: { type: String, enum: ["single", "bundle"], required: true },
});

const Product = mongoose.model("Product", productSchema);
export default Product;

const express = require("express");
const router = express.Router();
const Product = require("../models/product"); // your product model

// GET all products
router.get("/", async (req, res) => {
  try {
    const products = await Product.find();
    res.json(products);
  } catch (err) {
    res.status(500).json({ message: "Error fetching products" });
  }
});

// ADD a new product
router.post("/add", async (req, res) => {
  try {
    const { name, price, description, imageUrl } = req.body;
    const product = new Product({ name, price, description, imageUrl });
    await product.save();
    res.json({ message: "Product added", product });
  } catch (err) {
    res.status(500).json({ message: "Error adding product" });
  }
});

// DELETE a product (Admin only)
router.delete("/:id", async (req, res) => {
  try {
    await Product.findByIdAndDelete(req.params.id);
    res.json({ message: "Product deleted" });
  } catch (err) {
    res.status(500).json({ message: "Error deleting product" });
  }
});

module.exports = router;

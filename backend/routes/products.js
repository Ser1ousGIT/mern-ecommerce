import express from "express";
import Product from "../models/Product.js";

const router = express.Router();

// GET /api/products - list products, optionally search/filter
router.get("/", async (req, res) => {
  try {
    const { search = "", category = "" } = req.query;
    const filter = {};
    if (search) filter.name = { $regex: search, $options: "i" };
    if (category && category !== "All") filter.category = category;
    const products = await Product.find(filter).sort({ createdAt: -1 });
    res.json(products);
  } catch (error) {
    res.status(500).json({ message: "Could not fetch products." });
  }
});

// GET /api/products/:id - one product
router.get("/:id", async (req, res) => {
  try {
    const product = await Product.findById(req.params.id);
    if (!product) return res.status(404).json({ message: "Product not found." });
    res.json(product);
  } catch {
    res.status(400).json({ message: "Invalid product ID." });
  }
});

export default router;

import "dotenv/config";
import mongoose from "mongoose";
import Product from "./models/Product.js";

const products = [
  { name: "Wireless Headphones", description: "Comfortable over-ear headphones with clear sound.", price: 1999, category: "Electronics", image: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=700", stock: 15 },
  { name: "Smart Watch", description: "Everyday smartwatch with a clean modern design.", price: 2499, category: "Electronics", image: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=700", stock: 12 },
  { name: "Running Shoes", description: "Lightweight shoes for daily walks and running.", price: 1799, category: "Fashion", image: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=700", stock: 20 },
  { name: "Travel Backpack", description: "A practical backpack for college and travel.", price: 1299, category: "Accessories", image: "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=700", stock: 10 },
  { name: "Classic Sunglasses", description: "Classic everyday sunglasses.", price: 899, category: "Accessories", image: "https://images.unsplash.com/photo-1511499767150-a48a237f0083?w=700", stock: 18 },
  {
  name: "Desk Lamp",
  description: "Minimal desk lamp for your study table.",
  price: 1099,
  category: "Home",
  image: "https://images.unsplash.com/photo-1507473885765-e6ed057f782c?w=700",
  stock: 8
}
];

try {
  if (!process.env.MONGO_URI) throw new Error("MONGO_URI is missing. Add it to backend/.env");
  await mongoose.connect(process.env.MONGO_URI);
  await Product.deleteMany({});
  await Product.insertMany(products);
  console.log("Sample products added successfully.");
} catch (error) {
  console.error("Seed error:", error.message);
  process.exitCode = 1;
} finally {
  await mongoose.disconnect();
}

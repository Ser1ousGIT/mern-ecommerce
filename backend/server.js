import "dotenv/config";
import express from "express";
import cors from "cors";
import mongoose from "mongoose";
import productRoutes from "./routes/products.js";

const app = express();
app.use(cors({ origin: "http://localhost:5173" }));
app.use(express.json());

app.get("/", (_req, res) => res.send("E-commerce API is running."));
app.use("/api/products", productRoutes);

const PORT = process.env.PORT || 5000;

try {
  if (!process.env.MONGO_URI) throw new Error("MONGO_URI is missing. Create backend/.env");
  await mongoose.connect(process.env.MONGO_URI);
  console.log("Connected to MongoDB");
  app.listen(PORT, () => console.log(`Server running at http://localhost:${PORT}`));
} catch (error) {
  console.error("Backend startup error:", error.message);
  process.exit(1);
}

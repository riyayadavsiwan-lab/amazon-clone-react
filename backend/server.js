const Product = require("./product");
require("dotenv").config({ path: "./backend/.env" });

const mongoose = require("mongoose");
const express = require("express");
const cors = require("cors");

const app = express();

console.log("MONGO_URI =", process.env.MONGO_URI);

// MongoDB Connection
mongoose
  .connect(process.env.MONGO_URI)
  .then(() => {
    console.log("MongoDB Connected ✅");
  })
  .catch((err) => {
    console.log("MongoDB Error ❌", err);
  });

mongoose.connection.on("connected", () => {
  console.log("Mongoose Connected Successfully ✅");
});

mongoose.connection.on("error", (err) => {
  console.log("Mongoose Connection Error ❌", err);
});

app.use(cors());
app.use(express.json());

// Home Route
app.get("/", (req, res) => {
  res.send("Amazon Clone Backend Running 🚀");
});

// Test Route
app.get("/test", (req, res) => {
  res.json({
    readyState: mongoose.connection.readyState,
    host: mongoose.connection.host,
    database: mongoose.connection.name,
    message: "MongoDB Test Successful ✅",
  });
});

// Products Route
app.get("/products", async (req, res) => {
  try {
    console.log("Fetching products...");
    console.log("Ready State:", mongoose.connection.readyState);

    const products = await Product.find({});

    console.log("Products Found:", products.length);

    res.json(products);
  } catch (err) {
    console.log("PRODUCT ERROR:", err);

    res.status(500).json({
      success: false,
      error: err.message,
    });
  }
});

const PORT = 5000;

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
app.get("/check", async (req, res) => {
  try {
    const collections = await mongoose.connection.db
      .listCollections()
      .toArray();

    res.json(collections);
  } catch (err) {
    res.json(err);
  }
});
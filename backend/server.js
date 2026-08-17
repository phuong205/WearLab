const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");

const app = express();
app.use(express.json());
app.use(cors());

// Kết nối MongoDB (có retry cho Docker)
const mongoURI = process.env.MONGODB_URI || "mongodb://127.0.0.1:27017/shop";

async function connectWithRetry(uri, retries = 10, delay = 3000) {
  for (let i = 0; i < retries; i++) {
    try {
      await mongoose.connect(uri);
      console.log("MongoDB connected");
      return;
    } catch (err) {
      console.log(`MongoDB connection attempt ${i + 1}/${retries} failed: ${err.message}`);
      if (i < retries - 1) {
        console.log(`Retrying in ${delay / 1000}s...`);
        await new Promise(resolve => setTimeout(resolve, delay));
      } else {
        throw err;
      }
    }
  }
}

connectWithRetry(mongoURI).catch(err => {
  console.error("MongoDB connection failed after retries:", err.message);
  process.exit(1);
});

// Vite proxy setup
app.use("/api/auth", require("./routes/auth"));
app.use("/api/product", require("./routes/product"));
app.use("/api/cart", require("./routes/cart"));
app.use("/api/orders", require("./routes/order"));

// Welcome route
app.get("/", (req, res) => {
  res.json({ message: "Welcome to Fashion Store API", version: "1.0.0" });
});

app.listen(5000, () => console.log("Server running on port 5000"));

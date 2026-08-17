const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");

const app = express();
app.use(express.json());
app.use(cors());

// Kết nối MongoDB
const mongoURI = process.env.MONGODB_URI || "mongodb://127.0.0.1:27017/shop";
mongoose.connect(mongoURI)
  .then(() => console.log("MongoDB connected"))
  .catch(err => console.log("MongoDB error:", err.message));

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

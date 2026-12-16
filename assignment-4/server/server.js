// server.js
// Main entry point of the COUGAR backend.

require("dotenv").config();

const path = require("path");
const express = require("express");
const connectDB = require("./config/db");
const logger = require("./middleware/logger");
const productRoutes = require("./routes/products");
const authRoutes = require("./routes/auth");
const orderRoutes = require("./routes/orders");

const app = express();
const PORT = process.env.PORT || 3000;

// ----- Middleware -----
app.use(logger);          // our custom request logger
app.use(express.json());  // reads JSON request bodies into req.body

// ----- API routes -----
app.get("/api/health", (req, res) => {
    res.status(200).json({ status: "ok", message: "COUGAR API is running" });
});

app.use("/api/products", productRoutes);
app.use("/api/auth", authRoutes);
app.use("/api/orders", orderRoutes);   // protected by requireAuth inside the route

// Any other /api route that does not exist
app.use("/api", (req, res) => {
    res.status(404).json({ message: "API route not found" });
});

// ----- Frontend -----
// Serves index.html, style.css, images etc. from the client folder
app.use(express.static(path.join(__dirname, "..", "client")));

// ----- Start the server (only after the database is connected) -----
connectDB().then(() => {
    app.listen(PORT, () => {
        console.log(`Server running at http://localhost:${PORT}`);
    });
});
// app.js
// Main entry point of the COUGAR website (Express + EJS).

require("dotenv").config();   // loads the values from .env into process.env

const path = require("path");
const express = require("express");
const connectDB = require("./config/db");
const shopRoutes = require("./routes/shop");

const app = express();
const PORT = process.env.PORT || 3000;

// ----- View engine: EJS templates live in the views/ folder -----
app.set("view engine", "ejs");
app.set("views", path.join(__dirname, "views"));

// ----- Static files: style.css and Images/ from the public/ folder -----
app.use(express.static(path.join(__dirname, "public")));

// ----- Routes -----
app.use("/", shopRoutes);

// ----- Start the server (only after the database is connected) -----
// connectDB prints "Connected to MongoDB", or prints the error and stops the process
connectDB().then(() => {
    app.listen(PORT, () => {
        console.log(`Server running at http://localhost:${PORT}`);
    });
});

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

// ----- 404: no route above matched this URL -----
app.use((req, res) => {
    res.status(404).render("404", { title: "Page not found", message: "Page not found" });
});

// ----- 500: error-handling middleware (4 parameters), registered LAST -----
// Any route that calls next(error) ends up here.
app.use((err, req, res, next) => {
    console.error("Server error:", err);   // full details only in the server terminal
    res.status(500).render("500", { title: "Something went wrong" });
});

// ----- Start the server (only after the database is connected) -----
// connectDB prints "Connected to MongoDB", or prints the error and stops the process
connectDB().then(() => {
    app.listen(PORT, () => {
        console.log(`Server running at http://localhost:${PORT}`);
    });
});

// Lab 4: a minimal Express server with one API route

const express = require("express");
const path = require("path");

const app = express();
const PORT = 4000;

// Hardcoded data (Assignment 4 will read this from a database)
const products = [
  { id: 1, name: "Wireless Mouse", category: "Accessories", price: 2500 },
  { id: 2, name: "Mechanical Keyboard", category: "Accessories", price: 9800 },
  { id: 3, name: "USB-C Hub", category: "Accessories", price: 4200 },
  { id: 4, name: "24-inch Monitor", category: "Displays", price: 38500 },
  { id: 5, name: "Laptop Stand", category: "Furniture", price: 3600 },
  { id: 6, name: "Noise Cancelling Headphones", category: "Audio", price: 15900 }
];

// Serve the HTML page from the public folder
app.use(express.static(path.join(__dirname, "public")));

// The only API route: send every product as JSON with status 200
app.get("/api/products", function (req, res) {
  res.status(200).json(products);
});

app.listen(PORT, function () {
  console.log("Server running at http://localhost:" + PORT);
});

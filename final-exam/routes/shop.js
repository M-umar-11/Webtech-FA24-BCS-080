// routes/shop.js
// Public shop pages: the home page and the product page.

const express = require("express");
const mongoose = require("mongoose");
const Product = require("../models/Product");

const router = express.Router();

// GET /  ->  home page with all products from the database
router.get("/", async (req, res, next) => {
    try {
        const products = await Product.find();

        res.render("index", {
            title: "Cougar Men | Online Store",
            products: products
        });
    } catch (error) {
        next(error);   // sends the error to the 500 error handler in app.js
    }
});

// GET /products/:id  ->  one product
router.get("/products/:id", async (req, res, next) => {
    try {
        // "abc" is not a valid MongoDB id; findById would throw a CastError,
        // so we check first and show our 404 page instead
        if (!mongoose.isValidObjectId(req.params.id)) {
            return res.status(404).render("404", { title: "Product not found", message: "Product not found" });
        }

        const product = await Product.findById(req.params.id);

        // A valid id, but no product has it
        if (!product) {
            return res.status(404).render("404", { title: "Product not found", message: "Product not found" });
        }

        res.render("product", {
            title: `${product.name} | COUGAR`,
            product: product
        });
    } catch (error) {
        next(error);
    }
});

module.exports = router;

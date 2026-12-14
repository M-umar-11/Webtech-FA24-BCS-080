// routes/products.js
// Product API: list all products and get one product by id.

const express = require("express");
const Product = require("../models/Product");

const router = express.Router();

// Fields we do not need to send to the frontend
const HIDDEN_FIELDS = "-_id -__v -createdAt -updatedAt";

// GET /api/products  ->  all products
router.get("/", async (req, res) => {
    try {
        const products = await Product.find().sort({ id: 1 }).select(HIDDEN_FIELDS);
        res.status(200).json(products);
    } catch (error) {
        console.error("Error loading products:", error.message);
        res.status(500).json({ message: "Could not load products" });
    }
});

// GET /api/products/:id  ->  one product
router.get("/:id", async (req, res) => {
    const productId = Number(req.params.id);

    // 400: the id is not a valid number (e.g. /api/products/abc)
    if (!Number.isInteger(productId) || productId < 1) {
        return res.status(400).json({ message: "Product id must be a positive whole number" });
    }

    try {
        const product = await Product.findOne({ id: productId }).select(HIDDEN_FIELDS);

        // 404: valid id, but no such product (e.g. /api/products/99)
        if (!product) {
            return res.status(404).json({ message: "Product not found" });
        }

        res.status(200).json(product);
    } catch (error) {
        console.error("Error loading product:", error.message);
        res.status(500).json({ message: "Could not load product" });
    }
});

module.exports = router;
// routes/orders.js
// POST /api/orders: creates an order for the logged-in user.
// Protected by the requireAuth middleware.

const express = require("express");
const requireAuth = require("../middleware/auth");
const Order = require("../models/Order");
const Product = require("../models/Product");

const router = express.Router();

const MAX_QUANTITY = 10;

// Same rules as the checkout form (never trust the frontend alone)
const CUSTOMER_PATTERNS = {
    name: /^[A-Za-z ]{3,50}$/,
    email: /^[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Za-z]{2,}$/,
    phone: /^03[0-9]{2}-?[0-9]{7}$/,
    address: /^[\s\S]{10,200}$/
};

// requireAuth runs first; the route only runs if the token is valid
router.post("/", requireAuth, async (req, res) => {
    const { items, customer } = req.body || {};

    // ----- 400 checks: is the request data correct? -----
    if (!Array.isArray(items) || items.length === 0) {
        return res.status(400).json({ message: "Your cart is empty" });
    }

    const itemsAreValid = items.every((item) =>
        Number.isInteger(item.id) &&
        Number.isInteger(item.quantity) &&
        item.quantity >= 1 &&
        item.quantity <= MAX_QUANTITY
    );

    if (!itemsAreValid) {
        return res.status(400).json({
            message: `Each item needs a valid product id and a quantity from 1 to ${MAX_QUANTITY}`
        });
    }

    if (!customer) {
        return res.status(400).json({ message: "Customer details are required" });
    }

    const invalidField = Object.keys(CUSTOMER_PATTERNS).find(
        (field) => !CUSTOMER_PATTERNS[field].test(String(customer[field] || "").trim())
    );

    if (invalidField) {
        return res.status(400).json({ message: `Please enter a valid ${invalidField}` });
    }

    try {
        // Get the real products (and prices) from the database
        const productIds = items.map((item) => item.id);
        const products = await Product.find({ id: { $in: productIds } });

        if (products.length !== new Set(productIds).size) {
            return res.status(400).json({ message: "Some products in your cart are no longer available" });
        }

        // Build the order lines using database prices, not prices sent by the browser
        const orderItems = items.map((item) => {
            const product = products.find((p) => p.id === item.id);

            return {
                productId: product.id,
                name: product.name,
                price: product.price,
                quantity: item.quantity
            };
        });

        const total = orderItems.reduce((sum, item) => sum + item.price * item.quantity, 0);

        const order = await Order.create({
            user: req.user.id,
            items: orderItems,
            customer: {
                name: customer.name.trim(),
                email: customer.email.trim(),
                phone: customer.phone.trim(),
                address: customer.address.trim()
            },
            total: total
        });

        // 201: a new order was created
        res.status(201).json({
            message: "Order placed successfully",
            order: {
                id: order._id,
                items: order.items,
                total: order.total,
                createdAt: order.createdAt
            }
        });
    } catch (error) {
        console.error("Order error:", error.message);
        res.status(500).json({ message: "Could not place the order" });
    }
});

module.exports = router;
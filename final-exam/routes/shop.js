// routes/shop.js
// Public shop pages: the home page and the product page.

const express = require("express");
const mongoose = require("mongoose");
const Product = require("../models/Product");
const { PRODUCTS_PER_PAGE, LOW_STOCK_LIMIT } = require("../config/limits");

const router = express.Router();

// The allowed sort values and what MongoDB should sort by.
// _id is a tie-breaker so products with the same price/time keep a fixed order
// (otherwise a product could show up on two pages).
const SORT_OPTIONS = {
    newest: { createdAt: -1, _id: -1 },
    price_asc: { price: 1, _id: 1 },
    price_desc: { price: -1, _id: -1 }
};

// Puts a \ before every special regex character, so a search for "(" or "."
// is treated as normal text and cannot crash the server
function escapeRegex(text) {
    return text.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
}

// GET /  ->  home page with search, category filter, sort and pagination
// Example: /?q=shirt&category=shirts&sort=price_asc&page=2
router.get("/", async (req, res, next) => {
    try {
        // ----- 1. Read the query string (String() also handles odd input like ?q=a&q=b) -----
        const q = String(req.query.q || "").trim();
        const category = String(req.query.category || "");
        const sort = SORT_OPTIONS[req.query.sort] ? req.query.sort : "newest";  // default: newest

        // ----- 2. Build the MongoDB filter -----
        const filter = {};
        if (q) {
            filter.name = { $regex: escapeRegex(q), $options: "i" };  // "i" = case-insensitive
        }
        if (category) {
            filter.category = category;
        }

        // ----- 3. Count in the database -----
        const totalProducts = await Product.countDocuments();         // whole collection
        const totalMatching = await Product.countDocuments(filter);   // Y
        const totalPages = Math.max(1, Math.ceil(totalMatching / PRODUCTS_PER_PAGE));

        // ----- 4. Make the page number valid -----
        let page = parseInt(req.query.page, 10);
        if (isNaN(page) || page < 1) page = 1;          // abc, 0, -1  ->  1
        if (page > totalPages) page = totalPages;       // 99  ->  last page (1 when 0 results)

        // ----- 5. Load only the products of this page (MongoDB does the work) -----
        const products = await Product.find(filter)
            .sort(SORT_OPTIONS[sort])
            .skip((page - 1) * PRODUCTS_PER_PAGE)
            .limit(PRODUCTS_PER_PAGE);

        // Categories for the dropdown, taken from the database
        const categories = await Product.distinct("category");

        // ----- 6. Pagination links that keep q, category and sort -----
        function pageUrl(pageNumber) {
            const params = new URLSearchParams({ q, category, sort, page: pageNumber });
            return "/?" + params.toString() + "#all-products";
        }

        const pages = [];
        for (let number = 1; number <= totalPages; number++) {
            pages.push({ number: number, url: pageUrl(number), current: number === page });
        }

        res.render("index", {
            title: "Cougar Men | Online Store",
            products: products,
            categories: categories,
            q: q,
            category: category,
            sort: sort,
            totalProducts: totalProducts,
            totalMatching: totalMatching,
            pages: pages,
            prevUrl: page > 1 ? pageUrl(page - 1) : null,
            nextUrl: page < totalPages ? pageUrl(page + 1) : null,
            lowStockLimit: LOW_STOCK_LIMIT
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

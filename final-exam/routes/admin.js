// routes/admin.js
// Admin pages. Mounted in app.js at /admin, so "/login" here means "/admin/login".

const express = require("express");
const requireAdmin = require("../middleware/requireAdmin");
const Product = require("../models/Product");

const router = express.Router();

// ===== Public admin routes (no login needed) =====

// GET /admin/login  ->  login form
router.get("/login", (req, res) => {
    // Already logged in? Go straight to the product list
    if (req.session.isAdmin) {
        return res.redirect("/admin/products");
    }
    res.render("admin/login", { title: "Admin Login | COUGAR" });
});

// POST /admin/login  ->  check the password from the form
router.post("/login", (req, res) => {
    const password = req.body.password || "";

    if (process.env.ADMIN_PASSWORD && password === process.env.ADMIN_PASSWORD) {
        req.session.isAdmin = true;            // remembered on the server for this visitor
        return res.redirect("/admin/products");
    }

    // 401: wrong password, show the form again with an error
    res.status(401).render("admin/login", {
        title: "Admin Login | COUGAR",
        error: "Wrong password, please try again"
    });
});

// ===== Everything below this line needs a logged-in admin =====
router.use(requireAdmin);

// GET /admin  ->  go to the product list
router.get("/", (req, res) => {
    res.redirect("/admin/products");
});

// POST /admin/logout  ->  delete the session on the server
router.post("/logout", (req, res, next) => {
    req.session.destroy((error) => {
        if (error) return next(error);
        res.clearCookie("connect.sid");   // also remove the cookie from the browser
        res.redirect("/admin/login");
    });
});

// GET /admin/products  ->  list of all products
router.get("/products", async (req, res, next) => {
    try {
        const products = await Product.find().sort({ createdAt: -1, _id: -1 });
        res.render("admin/products", { title: "Admin Products | COUGAR", products: products });
    } catch (error) {
        next(error);
    }
});

module.exports = router;

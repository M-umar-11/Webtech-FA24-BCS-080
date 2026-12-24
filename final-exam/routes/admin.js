// routes/admin.js
// Admin pages. Mounted in app.js at /admin, so "/login" here means "/admin/login".

const express = require("express");
const mongoose = require("mongoose");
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

// GET /admin/products  ->  table of all products
router.get("/products", async (req, res, next) => {
    try {
        const products = await Product.find().sort({ createdAt: -1, _id: -1 });
        res.render("admin/products", { title: "Admin Products | COUGAR", products: products });
    } catch (error) {
        next(error);
    }
});

// ===== Helpers used by create and edit =====

// The category list comes from the enum in models/Product.js
const CATEGORIES = Product.schema.path("category").enumValues;

// Takes only the fields we allow from the form (nothing else can be saved)
function readProductForm(body) {
    return {
        name: body.name,
        price: body.price,
        category: body.category,
        image: body.image,
        description: body.description,
        // an empty stock field means "use the default" (10) when creating
        stock: body.stock === "" ? undefined : body.stock
    };
}

// Turns a Mongoose ValidationError into a list of simple messages
function getErrorMessages(error) {
    return Object.values(error.errors).map((fieldError) => {
        // e.g. price "abc" -> CastError; show a friendly message instead of the technical one
        if (fieldError.name === "CastError") {
            return `${fieldError.path} must be a number`;
        }
        return fieldError.message;
    });
}

// Shows the 404 page (used for unknown or invalid product ids)
function showNotFound(res) {
    res.status(404).render("404", { title: "Product not found", message: "Product not found" });
}

// ===== Create =====

// GET /admin/products/new  ->  empty form
router.get("/products/new", (req, res) => {
    res.render("admin/form", {
        title: "Add Product | COUGAR",
        heading: "Add New Product",
        action: "/admin/products",
        product: {},
        categories: CATEGORIES,
        errors: []
    });
});

// POST /admin/products  ->  save the new product
router.post("/products", async (req, res, next) => {
    const formData = readProductForm(req.body);

    try {
        await Product.create(formData);   // Mongoose checks the schema rules here

        req.flash("success", "Product created");
        res.redirect("/admin/products");   // post/redirect/get
    } catch (error) {
        if (error.name === "ValidationError") {
            // 422: show the form again with every message and the values the user typed
            return res.status(422).render("admin/form", {
                title: "Add Product | COUGAR",
                heading: "Add New Product",
                action: "/admin/products",
                product: formData,
                categories: CATEGORIES,
                errors: getErrorMessages(error)
            });
        }
        next(error);   // any other error -> 500 page
    }
});

// ===== Edit =====

// GET /admin/products/:id/edit  ->  form filled with the product
router.get("/products/:id/edit", async (req, res, next) => {
    try {
        if (!mongoose.isValidObjectId(req.params.id)) return showNotFound(res);

        const product = await Product.findById(req.params.id);
        if (!product) return showNotFound(res);

        res.render("admin/form", {
            title: "Edit Product | COUGAR",
            heading: "Edit Product",
            action: `/admin/products/${product._id}`,
            product: product,
            categories: CATEGORIES,
            errors: []
        });
    } catch (error) {
        next(error);
    }
});

// POST /admin/products/:id  ->  save the changes
router.post("/products/:id", async (req, res, next) => {
    const id = req.params.id;
    const formData = readProductForm(req.body);

    try {
        if (!mongoose.isValidObjectId(id)) return showNotFound(res);

        // runValidators: true -> the schema rules are also checked on update
        // returnDocument: "after" -> return the product after the change
        //   (this is the new name for the old option new: true, which Mongoose 9 warns about)
        const product = await Product.findByIdAndUpdate(id, formData, { runValidators: true, returnDocument: "after" });
        if (!product) return showNotFound(res);

        req.flash("success", "Product updated");
        res.redirect("/admin/products");
    } catch (error) {
        // Updates throw a CastError (not a ValidationError) for "abc" in a number field
        if (error.name === "ValidationError" || error.name === "CastError") {
            const errors = error.name === "CastError"
                ? [`${error.path} must be a number`]
                : getErrorMessages(error);

            return res.status(422).render("admin/form", {
                title: "Edit Product | COUGAR",
                heading: "Edit Product",
                action: `/admin/products/${id}`,
                product: formData,
                categories: CATEGORIES,
                errors: errors
            });
        }
        next(error);
    }
});

// ===== Delete =====

// POST /admin/products/:id/delete  ->  remove the product
router.post("/products/:id/delete", async (req, res, next) => {
    try {
        if (!mongoose.isValidObjectId(req.params.id)) return showNotFound(res);

        const product = await Product.findByIdAndDelete(req.params.id);
        if (!product) return showNotFound(res);

        req.flash("success", "Product deleted");
        res.redirect("/admin/products");
    } catch (error) {
        next(error);
    }
});

module.exports = router;

// models/Product.js
// Describes what a product looks like in the database.

const mongoose = require("mongoose");

const productSchema = new mongoose.Schema(
    {
        // Simple number id (1, 2, 3...) used in URLs like /api/products/3
        id: { type: Number, required: true, unique: true },
        name: { type: String, required: true, trim: true },
        price: { type: Number, required: true, min: 0 },
        image: { type: String, required: true },
        category: {
            type: String,
            required: true,
            enum: ["tshirts", "shirts", "footwear"]
        },
        description: { type: String, default: "" }
    },
    {
        timestamps: true, // adds createdAt and updatedAt automatically
        id: false         // we use our own "id" field, so turn off Mongoose's built-in one
    }
);

module.exports = mongoose.model("Product", productSchema);
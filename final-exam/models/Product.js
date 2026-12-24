// models/Product.js
// Describes what a product looks like in the database.
// (Reused from my assignment-4 and changed to the lab final schema:
//  no own numeric "id" any more, MongoDB's _id is used with findById.)

const mongoose = require("mongoose");

const productSchema = new mongoose.Schema(
    {
        name: {
            type: String,
            required: [true, "Name is required"],
            trim: true
        },
        price: {
            type: Number,
            required: [true, "Price is required"],
            min: [0, "Price cannot be below 0"]
        },
        category: {
            type: String,
            required: [true, "Category is required"],
            enum: {
                values: ["tshirts", "shirts", "footwear"],
                message: "Category must be tshirts, shirts or footwear"
            }
        },
        image: { type: String, default: "" },        // e.g. /Images/T-shirt.webp
        description: { type: String, default: "" },
        stock: {
            type: Number,
            min: [0, "Stock cannot be below 0"],
            default: 10
        }
    },
    { timestamps: true }   // adds createdAt and updatedAt automatically
);

module.exports = mongoose.model("Product", productSchema);

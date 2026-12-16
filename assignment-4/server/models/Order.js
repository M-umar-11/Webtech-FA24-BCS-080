// models/Order.js
// Describes an order in the database. Every order belongs to a user.

const mongoose = require("mongoose");

// One line of the order (a product and how many)
const orderItemSchema = new mongoose.Schema(
    {
        productId: { type: Number, required: true },
        name: { type: String, required: true },
        price: { type: Number, required: true },  // price at the time of ordering
        quantity: { type: Number, required: true, min: 1 }
    },
    { _id: false }
);

const orderSchema = new mongoose.Schema(
    {
        // Link to the user who placed the order
        user: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },
        items: { type: [orderItemSchema], required: true },
        customer: {
            name: { type: String, required: true },
            email: { type: String, required: true },
            phone: { type: String, required: true },
            address: { type: String, required: true }
        },
        total: { type: Number, required: true },
        status: { type: String, default: "placed" }
    },
    { timestamps: true }
);

module.exports = mongoose.model("Order", orderSchema);
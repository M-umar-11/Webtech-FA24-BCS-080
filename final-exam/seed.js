// seed.js
// Fills the database with the products from data/products.json.
// Run with: npm run seed (safe to run many times: it always ends with exactly 8 products)
// (Reused from my assignment-4.)

require("dotenv").config();

const mongoose = require("mongoose");
const connectDB = require("./config/db");
const Product = require("./models/Product");
const products = require("./data/products.json");

async function seedProducts() {
    await connectDB();

    // Remove old products first, so running the script twice
    // does not create duplicates
    await Product.deleteMany({});

    const inserted = await Product.insertMany(products);
    console.log(`${inserted.length} products added to the database`);

    await mongoose.connection.close();
}

seedProducts().catch(async (error) => {
    console.error("Seeding failed:", error.message);
    await mongoose.connection.close();
    process.exit(1);
});
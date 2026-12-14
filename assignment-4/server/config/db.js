// config/db.js
// Connects the app to MongoDB using Mongoose.

const mongoose = require("mongoose");

async function connectDB() {
    try {
        await mongoose.connect(process.env.MONGO_URI);
        console.log("Connected to MongoDB");
    } catch (error) {
        console.error("MongoDB connection failed:", error.message);
        process.exit(1); // stop the app, it cannot work without a database
    }
}

module.exports = connectDB;
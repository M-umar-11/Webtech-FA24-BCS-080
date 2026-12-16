// models/User.js
// Describes a user account in the database.
// The password is always stored as a bcrypt hash, never as plain text.

const mongoose = require("mongoose");

const userSchema = new mongoose.Schema(
    {
        name: { type: String, required: true, trim: true },
        email: {
            type: String,
            required: true,
            unique: true,     // one account per email
            lowercase: true,  // "Umar@Gmail.com" is saved as "umar@gmail.com"
            trim: true
        },
        password: { type: String, required: true } // hashed password
    },
    { timestamps: true }
);

module.exports = mongoose.model("User", userSchema);
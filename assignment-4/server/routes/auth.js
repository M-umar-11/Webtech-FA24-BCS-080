// routes/auth.js
// Register and login API.
// Passwords are hashed with bcrypt, and login returns a JWT token.

const express = require("express");
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");
const User = require("../models/User");

const router = express.Router();

const EMAIL_PATTERN = /^[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Za-z]{2,}$/;
const MIN_PASSWORD_LENGTH = 6;

// POST /api/auth/register
router.post("/register", async (req, res) => {
    const { name, email, password } = req.body || {};

    // 400: something is missing or in the wrong format
    if (!name || !email || !password) {
        return res.status(400).json({ message: "Name, email and password are required" });
    }

    if (!EMAIL_PATTERN.test(email)) {
        return res.status(400).json({ message: "Please enter a valid email address" });
    }

    if (password.length < MIN_PASSWORD_LENGTH) {
        return res.status(400).json({
            message: `Password must be at least ${MIN_PASSWORD_LENGTH} characters`
        });
    }

    try {
        // 409: this email already has an account
        const existingUser = await User.findOne({ email: email.toLowerCase() });
        if (existingUser) {
            return res.status(409).json({ message: "An account with this email already exists" });
        }

        // Hash the password (10 = salt rounds, how much work hashing takes)
        const hashedPassword = await bcrypt.hash(password, 10);

        const user = await User.create({
            name: name.trim(),
            email: email,
            password: hashedPassword
        });

        // 201: a new account was created
        res.status(201).json({
            message: "Account created successfully",
            user: { id: user._id, name: user.name, email: user.email }
        });
    } catch (error) {
        console.error("Register error:", error.message);
        res.status(500).json({ message: "Could not create account" });
    }
});

// POST /api/auth/login
router.post("/login", async (req, res) => {
    const { email, password } = req.body || {};

    // 400: fields missing
    if (!email || !password) {
        return res.status(400).json({ message: "Email and password are required" });
    }

    try {
        const user = await User.findOne({ email: email.toLowerCase() });

        // Compare the typed password with the saved hash
        const passwordMatches = user ? await bcrypt.compare(password, user.password) : false;

        // 401: same message for "no such email" and "wrong password",
        // so nobody can find out which emails are registered
        if (!user || !passwordMatches) {
            return res.status(401).json({ message: "Invalid email or password" });
        }

        // Create a signed token that proves who the user is
        const token = jwt.sign(
            { userId: user._id, name: user.name },
            process.env.JWT_SECRET,
            { expiresIn: "2h" }
        );

        res.status(200).json({
            message: "Login successful",
            token: token,
            user: { id: user._id, name: user.name, email: user.email }
        });
    } catch (error) {
        console.error("Login error:", error.message);
        res.status(500).json({ message: "Could not log in" });
    }
});

module.exports = router;
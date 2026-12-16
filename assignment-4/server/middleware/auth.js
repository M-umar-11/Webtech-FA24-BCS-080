// middleware/auth.js
// Custom middleware that protects routes: only requests with a valid
// login token (JWT) are allowed through. Others get 401 Unauthorized.

const jwt = require("jsonwebtoken");

function requireAuth(req, res, next) {
    // The frontend sends:  Authorization: Bearer <token>
    const authHeader = req.headers.authorization || "";
    const [scheme, token] = authHeader.split(" ");

    if (scheme !== "Bearer" || !token) {
        return res.status(401).json({ message: "Please log in to continue" });
    }

    try {
        // Checks the signature with our secret key and the expiry time
        const payload = jwt.verify(token, process.env.JWT_SECRET);

        // Make the logged-in user available to the route
        req.user = { id: payload.userId, name: payload.name };

        next();
    } catch (error) {
        return res.status(401).json({ message: "Your session has expired. Please log in again" });
    }
}

module.exports = requireAuth;
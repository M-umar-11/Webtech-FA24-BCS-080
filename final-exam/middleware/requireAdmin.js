// middleware/requireAdmin.js
// Protects the admin pages: only a logged-in admin may continue.

function requireAdmin(req, res, next) {
    // req.session.isAdmin is set to true in POST /admin/login
    if (req.session.isAdmin) {
        return next();   // logged in: go on to the route
    }

    // Not logged in: remember a message for the next page and send them to the login form
    req.flash("error", "Please log in first");
    res.redirect("/admin/login");
}

module.exports = requireAdmin;

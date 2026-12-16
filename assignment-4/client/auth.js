// auth.js
// Shared login helpers used on every page:
// saves the token after login, reads it, logs out,
// and shows LOGIN or "Hi, name / LOGOUT" in the header.

const TOKEN_KEY = "cougarToken";
const USER_KEY = "cougarUser";

// Save the token and user info after a successful login
function saveLogin(token, user) {
    localStorage.setItem(TOKEN_KEY, token);
    localStorage.setItem(USER_KEY, JSON.stringify(user));
}

function getToken() {
    return localStorage.getItem(TOKEN_KEY);
}

function getCurrentUser() {
    try {
        return JSON.parse(localStorage.getItem(USER_KEY));
    } catch (error) {
        return null;
    }
}

function isLoggedIn() {
    return Boolean(getToken());
}

// Remove the saved login and go to the homepage
function logout() {
    localStorage.removeItem(TOKEN_KEY);
    localStorage.removeItem(USER_KEY);
    window.location.href = "index.html";
}

// Show LOGIN, or "Hi, name" + LOGOUT, inside <span id="auth-links">
function updateAuthLinks() {
    const authLinks = document.getElementById("auth-links");

    if (!authLinks) {
        return;
    }

    const user = getCurrentUser();

    if (isLoggedIn() && user) {
        authLinks.innerHTML = `
            <span class="auth-greeting"></span>
            <button type="button" class="auth-link" id="logout-btn">LOGOUT</button>
        `;

        // textContent (not innerHTML) so a name can never run as HTML
        const firstName = user.name.split(" ")[0];
        authLinks.querySelector(".auth-greeting").textContent = `Hi, ${firstName}`;

        document.getElementById("logout-btn").addEventListener("click", logout);
    } else {
        authLinks.innerHTML = `<a href="login.html" class="auth-link">LOGIN</a>`;
    }
}

updateAuthLinks();
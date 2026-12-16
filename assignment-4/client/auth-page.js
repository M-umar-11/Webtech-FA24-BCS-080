// auth-page.js
// Handles the login form (login.html) and the register form (register.html).
// Needs auth.js to be loaded first (uses saveLogin).

const loginForm = document.getElementById("login-form");
const registerForm = document.getElementById("register-form");
const formMessage = document.getElementById("form-message");

// Shows a green (success) or red (error) message above the form
function showFormMessage(text, type) {
    formMessage.textContent = text;
    formMessage.className = `form-message ${type}`;
    formMessage.hidden = false;
}

// Sends JSON to the API with a POST request and returns the result
async function postJSON(url, data) {
    const response = await fetch(url, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data)
    });

    const result = await response.json();
    return { ok: response.ok, result: result };
}

// ----- Register page -----
if (registerForm) {
    registerForm.addEventListener("submit", async (event) => {
        event.preventDefault();

        const name = document.getElementById("name").value.trim();
        const email = document.getElementById("email").value.trim();
        const password = document.getElementById("password").value;
        const confirmPassword = document.getElementById("confirm-password").value;

        // Quick checks before calling the server
        if (!name || !email || !password) {
            showFormMessage("Please fill in all fields.", "error");
            return;
        }

        if (password !== confirmPassword) {
            showFormMessage("Passwords do not match.", "error");
            return;
        }

        try {
            const { ok, result } = await postJSON("/api/auth/register", { name, email, password });

            if (!ok) {
                // e.g. 400 (bad email / short password) or 409 (email already used)
                showFormMessage(result.message, "error");
                return;
            }

            showFormMessage("Account created! Taking you to the login page...", "success");
            registerForm.reset();

            setTimeout(() => {
                window.location.href = "login.html";
            }, 1500);
        } catch (error) {
            console.error("Register request failed:", error);
            showFormMessage("Could not reach the server. Please try again.", "error");
        }
    });
}

// ----- Login page -----
if (loginForm) {
    loginForm.addEventListener("submit", async (event) => {
        event.preventDefault();

        const email = document.getElementById("email").value.trim();
        const password = document.getElementById("password").value;

        if (!email || !password) {
            showFormMessage("Please enter your email and password.", "error");
            return;
        }

        try {
            const { ok, result } = await postJSON("/api/auth/login", { email, password });

            if (!ok) {
                // e.g. 401 Invalid email or password
                showFormMessage(result.message, "error");
                return;
            }

            // Keep the token so protected requests can use it
            saveLogin(result.token, result.user);
            showFormMessage(`Welcome, ${result.user.name}! Logging you in...`, "success");

            // Go back to the page that sent the user here (e.g. checkout), or home
            const redirectPage = new URLSearchParams(window.location.search).get("redirect");
            const safePage = /^[a-z-]+\.html$/.test(redirectPage || "") ? redirectPage : "index.html";

            setTimeout(() => {
                window.location.href = safePage;
            }, 1000);
        } catch (error) {
            console.error("Login request failed:", error);
            showFormMessage("Could not reach the server. Please try again.", "error");
        }
    });
}
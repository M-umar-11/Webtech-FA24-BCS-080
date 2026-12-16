// checkout.js
// Validates the checkout form with regular expressions, then sends the
// order to the protected API (POST /api/orders) with the login token.
// Needs auth.js and cart.js to be loaded first.

const checkoutForm = document.getElementById("checkout-form");
const checkoutMessage = document.getElementById("checkout-message");
const submitButton = checkoutForm.querySelector(".checkout-submit-btn");

// Regular expressions for each field
const patterns = {
    // Letters and spaces only, 3 to 50 characters
    name: /^[A-Za-z ]{3,50}$/,

    // something@something.something (e.g. umar@gmail.com)
    email: /^[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Za-z]{2,}$/,

    // Pakistani mobile: 03XX-XXXXXXX (the dash is optional)
    phone: /^03[0-9]{2}-?[0-9]{7}$/,

    // Any characters, at least 10 (so the address is not too short)
    address: /^[\s\S]{10,200}$/
};

// Error message for each field when the format is wrong
const errorMessages = {
    name: "Name should contain only letters and spaces (at least 3 characters).",
    email: "Please enter a valid email address, e.g. name@example.com",
    phone: "Please enter a valid phone number, e.g. 0300-1234567",
    address: "Address should be at least 10 characters long."
};

// Shows an error under a field
function showError(field, message) {
    const errorElement = document.getElementById(`${field.id}-error`);
    errorElement.textContent = message;
    field.classList.add("input-error");
}

// Removes the error from a field
function clearError(field) {
    const errorElement = document.getElementById(`${field.id}-error`);
    errorElement.textContent = "";
    field.classList.remove("input-error");
}

// Checks one field and returns true (valid) or false (invalid)
function validateField(field) {
    const value = field.value.trim();

    if (value === "") {
        showError(field, "This field is required.");
        return false;
    }

    if (!patterns[field.id].test(value)) {
        showError(field, errorMessages[field.id]);
        return false;
    }

    clearError(field);
    return true;
}

// Green (success) or red (error) message above the form
function showCheckoutMessage(text, type) {
    checkoutMessage.textContent = text;
    checkoutMessage.className = `form-message ${type}`;
    checkoutMessage.hidden = false;
}

// Message with a login link for users who are not logged in
function showLoginNotice() {
    checkoutMessage.innerHTML =
        'Please <a href="login.html?redirect=checkout.html">log in</a> to place your order.';
    checkoutMessage.className = "form-message error";
    checkoutMessage.hidden = false;
}

// When the page opens: fill in name/email for logged-in users,
// or tell logged-out users to log in
const currentUser = getCurrentUser();

if (isLoggedIn() && currentUser) {
    document.getElementById("name").value = currentUser.name;
    document.getElementById("email").value = currentUser.email;
} else {
    showLoginNotice();
}

const fields = checkoutForm.querySelectorAll("input, textarea");

// Check a field as soon as the user leaves it
fields.forEach((field) => {
    field.addEventListener("blur", () => validateField(field));
});

// Place the order when the form is submitted
checkoutForm.addEventListener("submit", async (event) => {
    // Stop the browser from reloading the page
    event.preventDefault();

    // Only logged-in users can order: send others to the login page
    if (!isLoggedIn()) {
        window.location.href = "login.html?redirect=checkout.html";
        return;
    }

    if (cart.length === 0) {
        showCheckoutMessage("Your cart is empty. Please add some products first.", "error");
        return;
    }

    // map: validate every field (so every error is shown, not just the first)
    const results = Array.from(fields).map(validateField);
    const isFormValid = results.every((result) => result === true);

    if (!isFormValid) {
        checkoutMessage.hidden = true;
        return; // invalid: order is NOT sent
    }

    // Only ids and quantities are sent; the server looks up the real prices
    const orderData = {
        items: cart.map((item) => ({ id: item.id, quantity: item.quantity })),
        customer: {
            name: document.getElementById("name").value.trim(),
            email: document.getElementById("email").value.trim(),
            phone: document.getElementById("phone").value.trim(),
            address: document.getElementById("address").value.trim()
        }
    };

    submitButton.disabled = true; // stop double clicks while sending

    try {
        const response = await fetch("/api/orders", {
            method: "POST",
            headers: {
                "Content-Type": "application/json",
                "Authorization": `Bearer ${getToken()}`
            },
            body: JSON.stringify(orderData)
        });

        const result = await response.json();

        // 401: token missing or expired -> log in again, then come back here
        if (response.status === 401) {
            localStorage.removeItem(TOKEN_KEY);
            localStorage.removeItem(USER_KEY);
            window.location.href = "login.html?redirect=checkout.html";
            return;
        }

        // 400 / 500: show the server's message
        if (!response.ok) {
            showCheckoutMessage(result.message, "error");
            return;
        }

        // 201: order created
        showCheckoutMessage(
            `Thank you, ${orderData.customer.name}! Your order has been placed. Total: ${formatPrice(result.order.total)}`,
            "success"
        );

        cart = [];
        saveCart();
        updateCartCount();
        checkoutForm.reset();
    } catch (error) {
        console.error("Order request failed:", error);
        showCheckoutMessage("Could not reach the server. Please try again.", "error");
    } finally {
        submitButton.disabled = false;
    }
});
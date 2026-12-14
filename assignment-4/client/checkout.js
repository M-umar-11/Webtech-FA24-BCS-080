// checkout.js
// Validates the checkout form with regular expressions.
// Invalid fields show an error and the order is not placed.
// Needs cart.js to be loaded first (uses cart, saveCart, updateCartCount).

const checkoutForm = document.getElementById("checkout-form");
const successMessage = document.getElementById("success-message");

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

const fields = checkoutForm.querySelectorAll("input, textarea");

// Check a field as soon as the user leaves it
fields.forEach((field) => {
    field.addEventListener("blur", () => validateField(field));
});

// Check every field when the form is submitted
checkoutForm.addEventListener("submit", (event) => {
    // Stop the browser from reloading the page / sending the form
    event.preventDefault();

    // map: validate every field (so every error is shown, not just the first)
    const results = Array.from(fields).map(validateField);
    const isFormValid = results.every((result) => result === true);

    if (!isFormValid) {
        successMessage.hidden = true;
        return; // invalid: order is NOT placed
    }

    // Valid: show a thank-you message and empty the cart
    const customerName = document.getElementById("name").value.trim();
    successMessage.textContent = `Thank you, ${customerName}! Your order has been placed.`;
    successMessage.hidden = false;

    cart = [];
    saveCart();
    updateCartCount();

    checkoutForm.reset();
});

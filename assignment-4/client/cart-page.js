// cart-page.js
// Shows the cart items on cart.html, lets the user change quantity
// or remove an item, and calculates the total.
// Needs cart.js to be loaded first (uses cart, saveCart, formatPrice, updateCartCount).

const cartItemsContainer = document.getElementById("cart-items");
const cartTotalElement = document.getElementById("cart-total");
const cartSummary = document.getElementById("cart-summary");
const emptyCartMessage = document.getElementById("empty-cart-message");

const MIN_QUANTITY = 1;
const MAX_QUANTITY = 10;

// Builds the HTML for one cart row
function createCartItem(item) {
    return `
        <div class="cart-item">
            <img src="${item.image}" alt="${item.name}" class="cart-item-image">

            <div class="cart-item-info">
                <h3>${item.name}</h3>
                <p>${formatPrice(item.price)}</p>
            </div>

            <div class="cart-item-quantity">
                <label for="qty-${item.id}">Qty</label>
                <input
                    type="number"
                    id="qty-${item.id}"
                    class="quantity-input"
                    data-id="${item.id}"
                    min="${MIN_QUANTITY}"
                    max="${MAX_QUANTITY}"
                    value="${item.quantity}"
                >
            </div>

            <p class="cart-item-subtotal">${formatPrice(item.price * item.quantity)}</p>

            <button type="button" class="remove-btn" data-id="${item.id}">
                Remove
            </button>
        </div>
    `;
}

// Draws the whole cart again from the cart array
function renderCart() {
    if (cart.length === 0) {
        cartItemsContainer.innerHTML = "";
        emptyCartMessage.hidden = false;
        cartSummary.hidden = true;
    } else {
        emptyCartMessage.hidden = true;
        cartSummary.hidden = false;

        // map: turn every cart item into a row of HTML
        cartItemsContainer.innerHTML = cart.map(createCartItem).join("");
    }

    // reduce: add up (price x quantity) of every item
    const total = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);
    cartTotalElement.textContent = formatPrice(total);

    updateCartCount();
}

// Removes one product from the cart
function removeFromCart(productId) {
    // filter: keep every item except the one being removed
    cart = cart.filter((item) => item.id !== productId);

    saveCart();
    renderCart();
}

// Changes the quantity of one product
function changeQuantity(productId, newQuantity) {
    // Keep the quantity between 1 and 10
    if (Number.isNaN(newQuantity) || newQuantity < MIN_QUANTITY) {
        newQuantity = MIN_QUANTITY;
    }

    if (newQuantity > MAX_QUANTITY) {
        newQuantity = MAX_QUANTITY;
    }

    // map: make a new array where only the matching item gets the new quantity
    cart = cart.map((item) =>
        item.id === productId ? { ...item, quantity: newQuantity } : item
    );

    saveCart();
    renderCart();
}

// Event delegation: one listener on the parent handles every Remove button
cartItemsContainer.addEventListener("click", (event) => {
    if (event.target.classList.contains("remove-btn")) {
        removeFromCart(Number(event.target.dataset.id));
    }
});

// Event delegation: one listener on the parent handles every quantity box
cartItemsContainer.addEventListener("change", (event) => {
    if (event.target.classList.contains("quantity-input")) {
        changeQuantity(Number(event.target.dataset.id), Number(event.target.value));
    }
});

// Show the cart when the page opens
renderCart();
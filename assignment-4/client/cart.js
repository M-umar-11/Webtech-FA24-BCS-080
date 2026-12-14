// cart.js
// Shared cart logic used on every page:
// keeps the cart array, saves it to localStorage,
// adds items and updates the cart count in the header.

// Name of the key under which the cart is saved in localStorage
const CART_KEY = "cougarCartA3";

// Converts a number like 1499 into "Rs. 1,499"
const formatPrice = (price) => `Rs. ${price.toLocaleString("en-US")}`;

// Reads the saved cart from localStorage (or returns an empty array)
function loadCart() {
    try {
        const savedCart = localStorage.getItem(CART_KEY);
        return savedCart ? JSON.parse(savedCart) : [];
    } catch (error) {
        return [];
    }
}

// The in-memory cart: an array of items like
// { id: 1, name: "Classic T-Shirt", price: 1499, image: "...", quantity: 2 }
let cart = loadCart();

// Saves the current cart array into localStorage
function saveCart() {
    localStorage.setItem(CART_KEY, JSON.stringify(cart));
}

// Adds a product to the cart (or increases its quantity if already there)
function addToCart(product, quantity = 1) {
    const existingItem = cart.find((item) => item.id === product.id);

    if (existingItem) {
        existingItem.quantity += quantity;
    } else {
        cart.push({
            id: product.id,
            name: product.name,
            price: product.price,
            image: product.image,
            quantity: quantity
        });
    }

    saveCart();
    updateCartCount();
}

// Shows the total number of items in the header
function updateCartCount() {
    const countElement = document.getElementById("cart-count");

    if (!countElement) {
        return;
    }

    // reduce: add up the quantity of every item
    const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);
    countElement.textContent = totalItems;
}

// Show the saved count as soon as any page opens
updateCartCount();
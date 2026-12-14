// product-page.js
// Makes the "Add to Cart" button work on the product detail page.
// Needs cart.js to be loaded first (uses addToCart).

const detailCartButton = document.querySelector(".detail-cart-btn");
const quantitySelect = document.getElementById("quantity");

detailCartButton.addEventListener("click", async () => {
    try {
        // Get the product data from the same products.json file
        const response = await fetch("products.json");

        if (!response.ok) {
            throw new Error(`Request failed with status ${response.status}`);
        }

        const products = await response.json();

        const productId = Number(detailCartButton.dataset.id);
        const product = products.find((item) => item.id === productId);
        const quantity = Number(quantitySelect.value);

        addToCart(product, quantity);
    } catch (error) {
        console.error("Could not add product to cart:", error);
    }
});
// products.js
// Loads products from the backend API (GET /api/products)
// and creates the product cards on the homepage.
// Needs cart.js to be loaded first (uses formatPrice and addToCart).

// Builds the HTML for one product card
function createProductCard(product) {
    return `
        <div class="col-6 col-md-4 col-lg-3">
            <article class="product-card">
                <a href="product.html?id=${product.id}">
                    <img src="${product.image}" class="product-image" alt="${product.name}">
                </a>
                <h3>${product.name}</h3>
                <p>${formatPrice(product.price)}</p>
                <button type="button" class="add-cart-btn" data-id="${product.id}">
                    Add to Cart
                </button>
            </article>
        </div>
    `;
}

// Puts each product into its own category section
function renderProducts(products) {
    const categories = ["tshirts", "shirts", "footwear"];

    categories.forEach((category) => {
        const grid = document.getElementById(`${category}-grid`);

        // filter: keep only the products of this category
        const categoryProducts = products.filter(
            (product) => product.category === category
        );

        // map: turn each product object into card HTML, then join into one string
        grid.innerHTML = categoryProducts.map(createProductCard).join("");
    });
}

// Gives every "Add to Cart" button a click event
function attachAddToCartEvents(products) {
    const buttons = document.querySelectorAll(".add-cart-btn");

    buttons.forEach((button) => {
        button.addEventListener("click", () => {
            const productId = Number(button.dataset.id);
            const product = products.find((item) => item.id === productId);

            addToCart(product, 1);
        });
    });
}

// Shows a message if the products could not be loaded
function showProductsError() {
    const grids = document.querySelectorAll("#tshirts-grid, #shirts-grid, #footwear-grid");

    grids.forEach((grid) => {
        grid.innerHTML = `<p class="text-center">Sorry, products could not be loaded.</p>`;
    });
}

// Fetches all products from the API when the page loads
async function loadProducts() {
    try {
        const response = await fetch("/api/products");

        if (!response.ok) {
            throw new Error(`Request failed with status ${response.status}`);
        }

        const products = await response.json();
        renderProducts(products);
        attachAddToCartEvents(products);
    } catch (error) {
        console.error("Could not load products:", error);
        showProductsError();
    }
}

loadProducts();
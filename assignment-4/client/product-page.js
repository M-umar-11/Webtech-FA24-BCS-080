// product-page.js
// Shows one product on product.html using GET /api/products/:id
// The id comes from the page URL, e.g. product.html?id=3
// Needs cart.js to be loaded first (uses formatPrice and addToCart).

const categoryLabels = {
    tshirts: "MEN / T-SHIRTS",
    shirts: "MEN / SHIRTS",
    footwear: "MEN / FOOTWEAR"
};

const productMessage = document.getElementById("product-message");
const productDetail = document.getElementById("product-detail");
const detailCartButton = document.querySelector(".detail-cart-btn");
const quantitySelect = document.getElementById("quantity");

// The product currently shown on the page
let currentProduct = null;

// Fills the page with the product's data
function showProduct(product) {
    document.title = `${product.name} | COUGAR`;

    const image = document.getElementById("product-image");
    image.src = product.image;
    image.alt = product.name;

    document.getElementById("product-category").textContent = categoryLabels[product.category];
    document.getElementById("product-title").textContent = product.name;
    document.getElementById("product-price").textContent = formatPrice(product.price);
    document.getElementById("product-description").textContent = product.description;

    productMessage.hidden = true;
    productDetail.hidden = false;
}

// Shows a message instead of the product (e.g. product not found)
function showMessage(text) {
    productMessage.textContent = text;
    productMessage.hidden = false;
    productDetail.hidden = true;
}

// Reads the id from the URL and asks the API for that product
async function loadProduct() {
    // e.g. "?id=3" -> "3". If there is no id, show the first product.
    const params = new URLSearchParams(window.location.search);
    const productId = params.get("id") || "1";

    try {
        const response = await fetch(`/api/products/${productId}`);

        // 400 (bad id) or 404 (no such product): show the API's message
        if (response.status === 400 || response.status === 404) {
            const data = await response.json();
            showMessage(data.message);
            return;
        }

        if (!response.ok) {
            throw new Error(`Request failed with status ${response.status}`);
        }

        currentProduct = await response.json();
        showProduct(currentProduct);
    } catch (error) {
        console.error("Could not load product:", error);
        showMessage("Sorry, the product could not be loaded.");
    }
}

// Add the selected quantity of the current product to the cart
detailCartButton.addEventListener("click", () => {
    if (!currentProduct) {
        return;
    }

    addToCart(currentProduct, Number(quantitySelect.value));
});

loadProduct();
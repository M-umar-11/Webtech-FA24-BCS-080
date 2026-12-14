# Cougar Men E-Commerce Website — Assignment 3

**Making It Interactive: Cart, Validation, and Live Data**

- **Student:** Muhammad Umar
- **Roll Number:** FA24-BCS-080
- **Course:** Web Technologies (CSC336)

## Reference Website
Same reference site as Assignment 2.

- **Website Name:** Cougar Pakistan
- **Website URL:** https://cougar.com.pk/

## Project Overview
This assignment takes the static pages from Assignment 2 and makes them work using plain JavaScript (no framework). The design and layout from Assignment 2 are kept the same.

## Technologies Used
- HTML5
- CSS3
- Bootstrap 5.3.3 (CDN)
- JavaScript (ES6+), no frameworks or libraries

## Features
1. **Working Add to Cart:** Every product's Add to Cart button adds the item to an in-memory cart array and updates the item count in the header. The cart is saved in `localStorage` so it stays the same across pages.
2. **Cart page (`cart.html`):** Lists all cart items, lets the user change the quantity or remove an item, and shows the running total. Everything is rendered with JavaScript using `map`, `filter` and `reduce`.
3. **Checkout form (`checkout.html`):** Name, email, phone and address are checked with regular expressions. Invalid fields show a clear error message and the order is not placed.
4. **Products loaded from JSON:** Product data is stored in `products.json` and loaded with the Fetch API (`async`/`await`) when the homepage opens. The product grid is built from this data instead of hardcoded HTML.

## Project Structure
| File | Purpose |
|---|---|
| `index.html` | Homepage; product grid is filled by JavaScript |
| `product.html` | Classic T-Shirt detail page with quantity selector |
| `cart.html` | Cart page |
| `checkout.html` | Checkout form |
| `products.json` | Product data (id, name, price, image, category) |
| `cart.js` | Shared cart logic: load/save cart, add to cart, header count, price format (used on every page) |
| `products.js` | Fetches `products.json` and renders the product cards on the homepage |
| `product-page.js` | Add to Cart on the product detail page |
| `cart-page.js` | Renders the cart, changes quantity, removes items, calculates the total |
| `checkout.js` | Regular-expression validation for the checkout form |
| `style.css` | Website styling (Assignment 2 styles + cart and checkout styles) |
| `Images/` | Website images |

## JavaScript Concepts Used
- `let`, `const`, arrow functions, template literals, default parameters, spread operator
- Array methods: `map`, `filter`, `reduce`, `find`, `forEach`, `every`
- DOM manipulation: `getElementById`, `querySelectorAll`, `innerHTML`, `textContent`, `classList`, `hidden`
- Events: `click`, `change`, `blur`, `submit`, event delegation, `preventDefault()`
- Regular expressions with `test()`
- Fetch API, Promises, `async`/`await`, `try...catch`
- `localStorage` with `JSON.stringify()` and `JSON.parse()`

## How to Run
1. Download or clone this repository.
2. Open the `assignment-3` folder in VS Code.
3. Right-click `index.html` and choose **Open with Live Server**.

**Note:** The page must be opened through a local server (such as Live Server). If `index.html` is opened directly by double-clicking, the browser blocks `fetch()` from loading `products.json`, and the products will not appear.

## Note
This is an academic front-end project. There is no backend or database. Orders are not actually sent anywhere; a confirmation message is shown and the cart is cleared.

## Author
Muhammad Umar
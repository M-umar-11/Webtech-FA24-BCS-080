// config/limits.js
// My personal numbers from the roll number FA24-BCS-080 (N = 80).
// Change them here and every page uses the new value.

// S = (80 mod 4) + 4 = 4  ->  products on one page of the product list
const PRODUCTS_PER_PAGE = 4;

// L = (80 mod 6) + 2 = 4  ->  "Low stock" label when 0 < stock < 4
const LOW_STOCK_LIMIT = 4;

module.exports = { PRODUCTS_PER_PAGE, LOW_STOCK_LIMIT };

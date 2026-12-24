# COUGAR – Lab Final (Express + EJS + MongoDB)

**Name:** Muhammad Umar
**Roll number:** FA24-BCS-080

## My personal numbers

| Number | Formula | Value | Used for |
|---|---|---|---|
| N | last two digits of the roll number | **80** | |
| P | (N mod 5) + 8 = (80 mod 5) + 8 | **8** | products seeded into the database |
| S | (N mod 4) + 4 = (80 mod 4) + 4 | **4** | products on one page of the product list |
| L | (N mod 6) + 2 = (80 mod 6) + 2 | **4** | "Low stock" label when 0 < stock < 4 |

S and L are in `config/limits.js` (`PRODUCTS_PER_PAGE`, `LOW_STOCK_LIMIT`).

## Notes

- The exam folder is **`final-exam/`** (instead of `final/`), as instructed by my instructor.
  The baseline commit "final: baseline copy" is an unchanged copy of my assignment-2.
- `config/db.js`, `models/Product.js`, `data/products.json` and `seed.js` were reused from my
  assignment-4 with the instructor's permission, and changed for this exam (the Product model now
  uses MongoDB's `_id` and has a `stock` field; image paths start with `/Images/`).

## How to run

Requirements: Node.js and MongoDB (running locally, e.g. as a Windows service).

1. Create a `.env` file in this folder (copy `.env.example`) with these variables:

   | Variable | Meaning |
   |---|---|
   | `PORT` | port of the server (3000 if not set) |
   | `MONGO_URI` | MongoDB connection string, e.g. `mongodb://127.0.0.1:27017/cougar_final` |
   | `ADMIN_PASSWORD` | password for the admin login |
   | `SESSION_SECRET` | long random string used to sign the session cookie |

2. Install the packages: `npm install`
3. Fill the database with the 8 products: `npm run seed` (safe to run many times)
4. Start the server: `npm start`
5. Open http://localhost:3000 — the admin login is at http://localhost:3000/admin/login

## Routes

| Method | Route | What it does |
|---|---|---|
| GET | `/` | Home page; products from MongoDB with `q`, `category`, `sort`, `page` (4 per page) |
| GET | `/products/:id` | Product page (404 page for an invalid or unknown id) |
| GET | `/admin/login` | Admin login form |
| POST | `/admin/login` | Checks the password with `ADMIN_PASSWORD` (401 when wrong) |
| POST | `/admin/logout` | Destroys the session and goes back to the login page |
| GET | `/admin` | Redirects to `/admin/products` |
| GET | `/admin/products` | Table of all products with Edit and Delete (admin only) |
| GET | `/admin/products/new` | Form to add a product (admin only) |
| POST | `/admin/products` | Creates a product (422 with errors when validation fails) |
| GET | `/admin/products/:id/edit` | Form to edit a product (admin only) |
| POST | `/admin/products/:id` | Saves the changes with `findByIdAndUpdate` and `runValidators` |
| POST | `/admin/products/:id/delete` | Deletes a product |
| any | any other URL | Styled 404 "Page not found" page |

Every `/admin` route except `GET` and `POST /admin/login` is protected by the `requireAdmin`
middleware. Server errors are shown as a generic 500 page by the error-handling middleware.

## Files I added or changed

Added:
- `app.js` – Express server, sessions, flash, routes, 404 and 500 handlers
- `package.json`, `package-lock.json` – packages and the `start` / `seed` scripts
- `.gitignore` – keeps `node_modules/` and `.env` out of Git
- `.env.example` – placeholder values for the environment variables
- `config/db.js` – MongoDB connection (from assignment-4)
- `config/limits.js` – my numbers S and L
- `data/products.json` – the 8 seed products (from assignment-4, changed)
- `models/Product.js` – Product schema (from assignment-4, changed)
- `seed.js` – deletes all products and inserts the 8 products (from assignment-4)
- `middleware/requireAdmin.js` – only lets a logged-in admin through
- `routes/shop.js` – home page and product page
- `routes/admin.js` – admin login, logout and product management
- `views/partials/header.ejs`, `views/partials/footer.ejs` – my header and footer
- `views/partials/messages.ejs` – flash messages
- `views/index.ejs` – home page (converted from `index.html`)
- `views/product.ejs` – product page (converted from `product.html`)
- `views/404.ejs`, `views/500.ejs` – error pages
- `views/admin/login.ejs`, `views/admin/products.ejs`, `views/admin/form.ejs` – admin pages

Changed / moved:
- `style.css` → `public/style.css` (my own CSS, new rules only added at the end)
- `Images/` → `public/Images/`
- `index.html`, `product.html` – removed after converting them to EJS views
- `README.md` – this file

## AI tools used

Claude (Claude Code in VS Code).

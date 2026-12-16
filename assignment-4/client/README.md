# Cougar Men E-Commerce Website — Assignment 4

**A Real Backend: API, Database, and Login**

- **Student:** Muhammad Umar
- **Roll Number:** FA24-BCS-080
- **Course:** Web Technologies (CSC336)

## Reference Website
Same reference site as Assignment 2.

- **Website Name:** Cougar Pakistan
- **Website URL:** https://cougar.com.pk/

## Project Overview
In Assignment 3 the product data came from a local `products.json` file and the cart only lived in the browser.
In this assignment the `products.json` file is replaced by a real backend server and a MongoDB database,
and user accounts are added. Only logged-in users can place an order, and every order is saved in the database
together with the user who placed it.

## Technologies Used
- **Frontend:** HTML5, CSS3, Bootstrap 5.3.3, JavaScript (ES6+), Fetch API
- **Backend:** Node.js, Express
- **Database:** MongoDB with Mongoose
- **Authentication:** bcryptjs (password hashing), jsonwebtoken (JWT)

## Features
- Products are loaded from the database through `GET /api/products`.
- Every product has its own detail page (`product.html?id=3`) loaded through `GET /api/products/:id`.
- Register and login pages; passwords are stored as bcrypt hashes.
- Login returns a JWT token; the header shows "Hi, name" and a LOGOUT button.
- Checkout sends the cart to the protected `POST /api/orders` route with the token.
  Logged-out users are sent to the login page first.
- Correct HTTP status codes (200, 201, 400, 401, 404, 409) and two custom middlewares (request logger and auth check).

## Project Structure
```
assignment-4/
├── client/     frontend (HTML, CSS, JavaScript, images)
├── server/     backend (Express API, Mongoose models) — see server/README.md
└── README.md
```

## How to Run
Full steps are in `server/README.md`. In short:

1. Make sure MongoDB is running on `mongodb://127.0.0.1:27017`.
2. In the `server` folder: `npm install`, create `.env` from `.env.example`, then `npm run seed`.
3. Start the server with `npm run dev`.
4. Open **http://localhost:3000**.

## Note
This is an academic project. Orders are saved in the database, but no real payment or delivery takes place.

## Author
Muhammad Umar
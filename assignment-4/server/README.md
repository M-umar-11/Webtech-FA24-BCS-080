# COUGAR Backend (Assignment 4)

Node.js + Express REST API for the COUGAR store, using MongoDB (Mongoose) as the database.
The same server also serves the frontend from the `client` folder.

## Requirements
- **Node.js** 18 or newer (tested with Node.js v24)
- **MongoDB Community Server** running locally on `mongodb://127.0.0.1:27017`
  - The database `cougar_store` is created automatically.
  - Collections used: `products`, `users`, `orders`

## How to run
Run these commands inside the `server` folder:

```bash
# 1. Install packages (node_modules is not included in the repository)
npm install

# 2. Create the .env file from the example (Windows PowerShell)
Copy-Item .env.example .env
#    then open .env and set your own JWT_SECRET

# 3. Put the 8 products into the database (run once)
npm run seed

# 4. Start the server
npm run dev      # restarts automatically when a file is saved
# or
npm start
```

Then open **http://localhost:3000** in the browser.
Do not use Live Server: the pages need the API, which only runs on port 3000.

## Environment variables (`.env`)
| Name | Example | Purpose |
|---|---|---|
| `PORT` | `3000` | Port the server runs on |
| `MONGO_URI` | `mongodb://127.0.0.1:27017/cougar_store` | MongoDB connection string |
| `JWT_SECRET` | any long random text | Secret key used to sign login tokens |

## API endpoints
| Method | Endpoint | Login needed | Status codes |
|---|---|---|---|
| GET | `/api/products` | No | 200, 500 |
| GET | `/api/products/:id` | No | 200, 400 (bad id), 404 (not found) |
| POST | `/api/auth/register` | No | 201, 400 (missing/invalid data), 409 (email already used) |
| POST | `/api/auth/login` | No | 200 (returns token), 400, 401 (wrong email/password) |
| POST | `/api/orders` | **Yes** (`Authorization: Bearer <token>`) | 201, 400 (empty cart/invalid data), 401 (no or expired token) |

Unknown `/api/...` routes return **404**.

## Middleware
- `middleware/logger.js`: custom request logger. Prints method, URL, status code and time for every request.
- `middleware/auth.js`: custom auth check. Verifies the JWT token and blocks the request with 401 if it is missing, invalid or expired. Protects `POST /api/orders`.

## Security
- Passwords are hashed with **bcrypt** before saving; plain-text passwords are never stored or returned.
- Login uses **JWT** tokens that expire after 2 hours.
- Order prices are taken from the database, not from the browser.
- `.env` and `node_modules` are listed in `.gitignore`.

## Folder structure
```
server/
├── config/db.js            MongoDB connection
├── data/products.json      product data used by the seed script
├── middleware/logger.js    request logger
├── middleware/auth.js      JWT auth check
├── models/                 Product, User, Order (Mongoose schemas)
├── routes/                 products, auth, orders
├── seed.js                 fills the products collection
├── server.js               starts the app
├── .env.example            example settings
└── package.json
```
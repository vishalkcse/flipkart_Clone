# Flipkart Clone - Full-Stack E-Commerce Web Application

Developed by **Vishal Kumar** ([GitHub](https://github.com/vishalkcse))

- **Live Frontend (Vercel)**: https://flipkart-clone-mu-two.vercel.app/
- **Live Backend API (Render)**: https://flipkart-clone-api-ha35.onrender.com/api/health

A full-stack e-commerce web application modeled after Flipkart, built with **React**, **Redux + Redux Thunk**, **Material UI**, **Node.js**, **Express**, and **MongoDB** (with automatic local JSON store fallback when no MongoDB URI is configured).

## Features

- **Storefront & Navigation**
  - Sticky Flipkart-style header with live autocomplete product search dropdown
  - Multi-level hover category mega-menu and category icon bar
  - Auto-advancing hero banner carousel, Deals of the Day shelf with live countdown timer, promotional grids, and category carousels
- **Catalog Filtering & Sorting**
  - Sidebar filters for Category, Price Range, Customer Ratings, RAM, and Flipkart Assured
  - Sorting by Popularity, Price Low to High, Price High to Low, and Discount
- **Product Details & Customer Reviews**
  - Variant/size selector, bank offers, delivery date estimator, highlights, specifications table, similar products strip, and customer ratings/reviews submission
- **Cart & Wishlist**
  - Persistent cart (backend-synced for authenticated users, localStorage-backed for guests)
  - Quantity controls, price savings breakdown, Save for Later, and Wishlist page
- **Multi-Step Checkout & Order Tracking**
  - 4-step checkout flow: Login verification, Delivery Address management (add/edit/delete), Order Summary review, and Payment Options (UPI, Card, Net Banking, Cash on Delivery)
  - Order history, 4-stage visual order tracker (`Ordered -> Packed -> Shipped -> Delivered`), and printable invoice
- **Seller Admin Dashboard (`/admin`)**
  - Inventory and order statistics overview
  - Add or delete catalog products and update customer order statuses

## Tech Stack

- **Frontend**: React 18, Vite, Redux, Redux Thunk, React Router v6, Material UI, Axios
- **Backend**: Node.js, Express, Mongoose, JSON Web Tokens (JWT), bcryptjs

## API Endpoints

| Method | Endpoint | Description |
| --- | --- | --- |
| GET | `/api/health` | Server health and active storage mode |
| POST | `/api/auth/signup` | Register a new customer account |
| POST | `/api/auth/login` | Authenticate user and return JWT |
| GET | `/api/auth/profile` | Fetch authenticated user profile |
| POST | `/api/auth/address` | Save or update delivery address |
| DELETE | `/api/auth/address/:addressId` | Delete a saved address |
| POST | `/api/auth/wishlist/toggle` | Add or remove a product from wishlist |
| GET | `/api/categories` | Fetch nested category catalog |
| GET | `/api/products` | Filter, search, and sort products |
| GET | `/api/products/:id` | Fetch single product details |
| POST | `/api/products/:id/reviews` | Submit a product rating and review |
| GET | `/api/cart` | Fetch authenticated user cart |
| POST | `/api/cart/add` | Add product item to cart |
| PUT | `/api/cart/update` | Update cart item quantity |
| POST | `/api/orders` | Place an order and clear cart |
| GET | `/api/orders/my-orders` | Fetch user order history |
| GET | `/api/orders/:orderId` | Fetch single order tracking details |
| GET | `/api/orders/admin/all` | Admin: fetch all customer orders |
| PATCH | `/api/orders/admin/:orderId/status` | Admin: update order delivery stage |

## Project Structure

```text
flipkart-clone-vishal/
  client/
    public/images/products/
    src/
      components/
      data/
      pages/
      redux/
      services/
      utils/
  server/
    config/
    controllers/
    data/
    middleware/
    models/
    routes/
    server.js
  package.json
  README.md
```

## Getting Started

1. Clone the repository:
   ```bash
   git clone https://github.com/vishalkcse/flipkart_Clone.git
   cd flipkart_Clone
   ```
2. Install dependencies for both server and client:
   ```bash
   npm run install:all
   ```
3. Configure environment variables in `server/.env` (optional: leave `MONGO_URI` empty to use the built-in local JSON store, or set a MongoDB connection string):
   ```env
   PORT=5000
   JWT_SECRET=your_jwt_secret_key
   MONGO_URI=
   CLIENT_URL=http://localhost:5173
   ```
4. Start the backend server (`http://localhost:5000`):
   ```bash
   npm run server
   ```
5. In another terminal, start the frontend dev server (`http://localhost:5173`):
   ```bash
   npm run client
   ```

## Demo Accounts

- **Customer**: `vishal@example.com` / `Vishal@123`
- **Admin**: `admin@flipkartclone.in` / `Admin@123`

## Author

**Vishal Kumar**

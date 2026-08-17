# ShopSphere — Production-Ready MERN E-Commerce Platform

A high-performance, full-stack MERN e-commerce application built for the **Novoz Infinity Full Stack Developer Intern** technical evaluation. ShopSphere features a custom **"Aetherial Editorial"** design system, full JWT authentication, robust input validation, server-side pagination, soft deletion, optimistic cart updates, and centralized error handling.

---

## Tech Stack

- **Frontend**: React 18, Vite, React Router v6, Lucide React, React Hot Toast
- **Design System & Styling**: Custom *Aetherial Editorial* design tokens (Vanilla CSS, zero heavy UI frameworks)
- **Backend**: Node.js, Express.js (ES Modules)
- **Database**: MongoDB Atlas, Mongoose 8.x
- **Authentication**: JWT (JSON Web Tokens), bcryptjs
- **Validation**: express-validator, fail-fast environment validation
- **Security & Reliability**: express-rate-limit, regex escaping, soft-delete pattern, immutable order snapshots
- **Deployment Targets**: Vercel (Frontend) + Render / Railway (Backend)

---

## Core & Bonus Features

### Customer Storefront
- **Editorial Responsive Design**: Curated hero showcase, 4-pillar trust bar, department grid, and handpicked highlights.
- **Product Catalog & Discovery**: Server-side pagination (`page`, `limit`), search with regex ReDoS protection, category filtering, and sorting (Featured, Newest, Rating, Price Low/High).
- **Product Details**: Breadcrumb hierarchy, stock availability badges (`In Stock`, `Low Stock`, `Out of Stock`), quantity modifiers, specifications table, and category recommendations.
- **User Authentication**: Secure customer registration, login with 8-character password validation, JWT storage, and global 401 response interceptor.
- **Persistent Cart**: Unified cart for guest and authenticated sessions with auto-sync on login, optimistic UI updates, and rollback on network failure.
- **Checkout & Orders**: Multi-step delivery address form with validation, mock payment gateway, order confirmation screen, tracking timeline, and order history.
- **Loading & Empty States**: Polished pulsing skeleton loaders across product grids and detail views; dedicated 404 page and zero-result filter reset.

### Admin Operations Portal
- **KPI Metrics Dashboard**: Live aggregate revenue, lifetime orders placed, active catalog items, and registered customers.
- **Product CRUD & Inventory Management**: Create and edit products with validation, real-time catalog search, and soft deletion (`isDeleted` flag).
- **Category Management**: Create and organize departments with automatic slug generation.
- **Order Processing**: Review customer orders with shipping details and transition statuses (`Pending` -> `Confirmed` -> `Shipped` -> `Delivered` -> `Cancelled`).
- **Server-Side RBAC**: Strict server-side `adminOnly` middleware enforcement across all mutating admin routes.

---

## Architecture Decisions

1. **Authentication Strategy**: Stateless JWT bearer tokens signed with secret and expiration. Tokens are securely verified on protected routes via `protect` middleware, while sensitive fields (like password hashes) are excluded using Mongoose `select: false`.
2. **Indexing Strategy**: Compound indexes on `{ user: 1, orderStatus: 1 }` and `{ isDeleted: 1, category: 1, createdAt: -1 }`, single index on `category`, and text search indexes on product `name` and `description` to ensure sub-millisecond query performance at scale.
3. **Layered Request Validation**: Declarative route-level validation chains using `express-validator` execute before controllers run. Malformed bodies, negative prices, and weak passwords immediately return structured `400 Bad Request` responses.
4. **Centralized Error Handling**: A unified Express error middleware catches standard errors, Mongoose schema `ValidationError`, `CastError`, duplicate key `11000`, and custom `AppError` instances, returning a predictable JSON payload `{ success: false, message: string, errors?: array }`.
5. **Referential Integrity & Order Snapshots**: Orders snapshot immutable product details (`name`, `price`, `image`, `quantity`) at the moment of checkout. Products use soft deletion (`isDeleted: true`), guaranteeing historical orders remain intact even if catalog items are updated or removed.
6. **Optimistic Cart UI with Rollback**: Cart quantity changes update UI state immediately for instant feedback and seamlessly roll back to the previous snapshot if the network request fails.

---

## API Endpoints

### Health Check
```text
GET  /health
GET  /api/health
```

### Authentication (Rate Limited)
```text
POST /api/auth/register       (Body: name, email, password [min 8 chars, 1 number])
POST /api/auth/login          (Body: email, password)
GET  /api/auth/me             (Protected)
```

### Products
```text
GET    /api/products          (Query: search, category, sort, page, limit, featured)
GET    /api/products/:id
POST   /api/products          (Admin only, validated body)
PUT    /api/products/:id      (Admin only, validated body)
DELETE /api/products/:id      (Admin only, soft delete)
```

### Categories
```text
GET    /api/categories
POST   /api/categories        (Admin only, validated body)
PUT    /api/categories/:id    (Admin only, validated body)
DELETE /api/categories/:id    (Admin only)
```

### Cart
```text
GET    /api/cart              (Protected)
POST   /api/cart/items        (Protected, Body: productId, quantity)
PUT    /api/cart/items/:id    (Protected, Body: quantity)
DELETE /api/cart/items/:id    (Protected)
DELETE /api/cart              (Protected, clear cart)
```

### Orders
```text
POST /api/orders              (Protected, Body: shippingAddress)
GET  /api/orders/my-orders    (Protected)
GET  /api/orders/:id          (Protected, Owner or Admin)
```

### Admin Operations
```text
GET /api/admin/dashboard      (Admin only)
GET /api/admin/orders         (Admin only)
PUT /api/admin/orders/:id/status (Admin only, Body: status)
```

---

## Environment Variables

### Backend (`server/.env`)
```env
PORT=5000
MONGO_URI=mongodb+srv://<username>:<password>@<cluster>.mongodb.net/shopsphere?retryWrites=true&w=majority
JWT_SECRET=your_super_secret_jwt_key_at_least_32_characters
CLIENT_URL=http://localhost:5173,http://127.0.0.1:5173
NODE_ENV=development
```

### Frontend (`client/.env`)
```env
VITE_API_URL=http://localhost:5000/api
```

---

## Local Setup & Development

### 1. Prerequisites
- Node.js 18+ or 20+
- MongoDB Atlas cluster or local MongoDB instance

### 2. Install Dependencies
```bash
# Root install
npm install

# Install both backend and frontend dependencies
npm run install-all
```

### 3. Database Seeding (Non-Destructive)
```bash
# Populates 7 categories and 48 curated products with verified images
npm run seed
```

### 4. Run Development Servers
```bash
# Run backend (Port 5000)
npm run server

# In a separate terminal, run frontend (Port 5173)
npm run client
```

---

## Test Credentials

| Role | Email | Password | Access |
| :--- | :--- | :--- | :--- |
| **Administrator** | `admin@shopsphere.dev` | `Admin@12345` | Admin Dashboard, Product CRUD, Categories, Orders |
| **Customer** | `customer@shopsphere.dev` (or self-registered) | `Customer@123` | Full Storefront, Cart, Checkout, Order History |

> **Note on Demo Credentials**: `admin@shopsphere.dev` / `Admin@12345` is a public demo/seed credential provided exclusively for technical assessment and local evaluation; in production, rotate this credential immediately and manage admin privileges via environment-configured bootstrap scripts.

---

## Deployment Guide

### Backend (Render / Railway)
1. Set Root Directory to `server`.
2. Build Command: `npm install`.
3. Start Command: `node server.js`.
4. Configure Environment Variables: `MONGO_URI`, `JWT_SECRET`, `CLIENT_URL` (production frontend domain), `NODE_ENV=production`.

### Frontend (Vercel)
1. Set Root Directory to `client`.
2. Framework Preset: `Vite`.
3. Build Command: `npm run build`.
4. Output Directory: `dist`.
5. Configure Environment Variable: `VITE_API_URL=https://your-backend-service.onrender.com/api`.

---

## Known Limitations
- **Demo Admin Account**: The `admin@shopsphere.dev` / `Admin@12345` account is a predefined seed credential intended solely for demonstration and automated testing in public repositories.
- **Mock Checkout**: Payment gateway uses simulated mock authorization (meets evaluation requirements).
- **External Image Assets**: Product images load from high-resolution Unsplash CDN URLs (ready for Cloudinary / S3 integration).

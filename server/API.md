# ShopSphere API Reference

Base URL:

```text
http://localhost:5000/api
```

Authentication:

```text
Authorization: Bearer <JWT>
```

## Auth

### Register

`POST /auth/register`

```json
{
  "name": "Kushal",
  "email": "user@example.com",
  "password": "Password123"
}
```

### Login

`POST /auth/login`

### Current User

`GET /auth/me`

Requires JWT.

## Products

`GET /products`

Optional query parameters:

- `search`
- `category`
- `sort=newest`
- `sort=rating`
- `sort=price-asc`
- `sort=price-desc`
- `featured=true`

Admin only:

- `POST /products`
- `PUT /products/:id`
- `DELETE /products/:id`

## Categories

Public:

- `GET /categories`

Admin:

- `POST /categories`
- `PUT /categories/:id`
- `DELETE /categories/:id`

## Cart

Requires JWT:

- `GET /cart`
- `POST /cart/items`
- `PUT /cart/items/:productId`
- `DELETE /cart/items/:productId`
- `DELETE /cart`

## Orders

Requires JWT:

- `POST /orders`
- `GET /orders/my-orders`
- `GET /orders/:id`

## Admin

Requires JWT + admin role:

- `GET /admin/dashboard`
- `GET /admin/orders`
- `PUT /admin/orders/:id/status`

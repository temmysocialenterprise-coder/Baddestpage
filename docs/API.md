# API Documentation

## Base URL
```
http://localhost:5000/api
```

## Authentication

All protected endpoints require a JWT token in the Authorization header:

```
Authorization: Bearer <token>
```

## Endpoints

### Auth

#### Register User
```
POST /auth/register
Content-Type: application/json

{
  "email": "user@example.com",
  "password": "securepassword123",
  "name": "John Doe",
  "role": "buyer" | "seller"
}

Response (201):
{
  "message": "User registered",
  "token": "eyJhbGc...",
  "user": {
    "id": "user-id",
    "email": "user@example.com",
    "name": "John Doe",
    "role": "buyer"
  }
}
```

#### Login
```
POST /auth/login
Content-Type: application/json

{
  "email": "user@example.com",
  "password": "securepassword123"
}

Response (200):
{
  "message": "Login successful",
  "token": "eyJhbGc...",
  "user": { ... }
}
```

### Products

#### Get All Products
```
GET /products

Response (200):
[
  {
    "id": "1",
    "type": "TextPlus",
    "title": "Premium TextPlus Account",
    "price": 9.99,
    "seller": "seller-id",
    "rating": 4.8
  },
  ...
]
```

#### Get Product by ID
```
GET /products/:id

Response (200):
{
  "id": "1",
  "type": "TextPlus",
  ...
}
```

### Cart

#### Get Cart (Protected)
```
GET /cart
Authorization: Bearer <token>

Response (200):
{
  "items": [...],
  "total": 29.98
}
```

#### Add to Cart (Protected)
```
POST /cart/items
Authorization: Bearer <token>
Content-Type: application/json

{
  "productId": "1",
  "quantity": 1
}

Response (200):
{
  "message": "Item added to cart"
}
```

#### Checkout (Protected)
```
POST /cart/checkout
Authorization: Bearer <token>
Content-Type: application/json

{
  "paymentMethod": "stripe",
  "token": "stripe-token"
}

Response (200):
{
  "message": "Checkout successful",
  "orderId": "ORD-001"
}
```

### Orders

#### Get Orders (Protected)
```
GET /orders
Authorization: Bearer <token>

Response (200):
[
  {
    "id": "ORD-001",
    "items": [...],
    "total": 29.98,
    "status": "completed",
    "createdAt": "2024-01-15T10:30:00Z"
  },
  ...
]
```

#### Get Order Details (Protected)
```
GET /orders/:id
Authorization: Bearer <token>

Response (200):
{
  "id": "ORD-001",
  ...
}
```

#### Create Order (Protected)
```
POST /orders
Authorization: Bearer <token>
Content-Type: application/json

{
  "items": [{"productId": "1", "quantity": 1}],
  "shippingAddress": {...}
}

Response (201):
{
  "id": "ORD-001",
  "status": "pending"
}
```

## Error Responses

```
{
  "error": {
    "status": 400,
    "message": "Invalid request",
    "code": "VALIDATION_ERROR"
  }
}
```

Common error codes:
- `VALIDATION_ERROR` - Request validation failed
- `UNAUTHORIZED` - Authentication required
- `FORBIDDEN` - Insufficient permissions
- `NOT_FOUND` - Resource not found
- `INTERNAL_ERROR` - Server error

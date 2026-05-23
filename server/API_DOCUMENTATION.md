# API Documentation - Restoran Mizuka

Base URL: `http://localhost:3000/api`

## Authentication

Semua endpoint yang memerlukan autentikasi harus menyertakan header:
```
Authorization: Bearer <token>
```

Token didapat dari endpoint `/api/auth/login`

---

## Public Endpoints (Tanpa Auth)

### 1. Get Available Menus
**GET** `/api/public/menus`

Response:
```json
{
  "success": true,
  "message": "Success",
  "data": [
    {
      "id": 1,
      "name": "Nasi Goreng Spesial",
      "description": "Nasi goreng dengan telur, ayam, dan sayuran",
      "price": 25000,
      "category": "Makanan Utama",
      "image_url": "/uploads/menus/menu-1234567890.jpg"
    }
  ]
}
```

### 2. Create Order
**POST** `/api/public/orders`

Request Body:
```json
{
  "table_number": 5,
  "items": [
    {
      "menu_id": 1,
      "quantity": 2,
      "notes": "Pedas sedang"
    },
    {
      "menu_id": 3,
      "quantity": 1,
      "notes": ""
    }
  ]
}
```

Response:
```json
{
  "success": true,
  "message": "Pesanan berhasil dibuat",
  "data": {
    "order_id": 1,
    "order_token": "550e8400-e29b-41d4-a716-446655440000",
    "table_number": 5,
    "total_price": 80000
  }
}
```

### 3. Get Order by Token
**GET** `/api/public/orders/:token`

Response:
```json
{
  "success": true,
  "message": "Success",
  "data": {
    "id": 1,
    "order_token": "550e8400-e29b-41d4-a716-446655440000",
    "table_number": 5,
    "status": "baru",
    "total_price": 80000,
    "created_at": "2024-01-15T10:30:00.000Z",
    "items": [
      {
        "id": 1,
        "menu_name": "Nasi Goreng Spesial",
        "category": "Makanan Utama",
        "quantity": 2,
        "price": 25000,
        "subtotal": 50000,
        "notes": "Pedas sedang"
      }
    ]
  }
}
```

---

## Auth Endpoints

### 1. Login
**POST** `/api/auth/login`

Request Body:
```json
{
  "email": "admin@mizuka.com",
  "password": "admin123"
}
```

Response:
```json
{
  "success": true,
  "message": "Login berhasil",
  "data": {
    "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...",
    "user": {
      "id": 1,
      "email": "admin@mizuka.com",
      "name": "Admin Mizuka",
      "role": "admin"
    }
  }
}
```

---

## Waiter Endpoints (Role: pramusaji)

### 1. Get New Orders
**GET** `/api/waiter/orders/status/baru`

Headers: `Authorization: Bearer <token>`

Response:
```json
{
  "success": true,
  "message": "Success",
  "data": [
    {
      "id": 1,
      "order_token": "550e8400-e29b-41d4-a716-446655440000",
      "table_number": 5,
      "status": "baru",
      "total_price": 80000,
      "created_at": "2024-01-15T10:30:00.000Z",
      "item_count": 3
    }
  ]
}
```

### 2. Get Order Details
**GET** `/api/waiter/orders/:id`

Headers: `Authorization: Bearer <token>`

### 3. Confirm Order
**PATCH** `/api/waiter/orders/:id/confirm`

Headers: `Authorization: Bearer <token>`

Response:
```json
{
  "success": true,
  "message": "Status pesanan berhasil diupdate",
  "data": null
}
```

### 4. Cancel Order
**PATCH** `/api/waiter/orders/:id/cancel`

Headers: `Authorization: Bearer <token>`

---

## Chef Endpoints (Role: koki)

### 1. Get Confirmed Orders
**GET** `/api/chef/orders/status/dikonfirmasi`

Headers: `Authorization: Bearer <token>`

### 2. Get Cooking Orders
**GET** `/api/chef/orders/status/dimasak`

Headers: `Authorization: Bearer <token>`

### 3. Get Order Details
**GET** `/api/chef/orders/:id`

Headers: `Authorization: Bearer <token>`

### 4. Start Cooking
**PATCH** `/api/chef/orders/:id/cooking`

Headers: `Authorization: Bearer <token>`

Response:
```json
{
  "success": true,
  "message": "Status pesanan berhasil diupdate",
  "data": null
}
```

### 5. Mark as Ready
**PATCH** `/api/chef/orders/:id/ready`

Headers: `Authorization: Bearer <token>`

---

## Admin Endpoints (Role: admin)

### Menu Management

#### 1. Get All Menus
**GET** `/api/admin/menus`

Headers: `Authorization: Bearer <token>`

#### 2. Get Menu by ID
**GET** `/api/admin/menus/:id`

Headers: `Authorization: Bearer <token>`

#### 3. Create Menu
**POST** `/api/admin/menus`

Headers: 
- `Authorization: Bearer <token>`
- `Content-Type: multipart/form-data`

Form Data:
- `name` (string, required)
- `description` (string, optional)
- `price` (number, required)
- `category` (string, required)
- `image` (file, optional)

Response:
```json
{
  "success": true,
  "message": "Menu berhasil ditambahkan",
  "data": {
    "id": 10
  }
}
```

#### 4. Update Menu
**PUT** `/api/admin/menus/:id`

Headers: 
- `Authorization: Bearer <token>`
- `Content-Type: multipart/form-data`

Form Data: (sama seperti Create Menu)

#### 5. Delete Menu
**DELETE** `/api/admin/menus/:id`

Headers: `Authorization: Bearer <token>`

#### 6. Toggle Menu Availability
**PATCH** `/api/admin/menus/:id/toggle`

Headers: `Authorization: Bearer <token>`

### User Management

#### 1. Get All Users
**GET** `/api/admin/users`

Headers: `Authorization: Bearer <token>`

Response:
```json
{
  "success": true,
  "message": "Success",
  "data": [
    {
      "id": 1,
      "email": "admin@mizuka.com",
      "name": "Admin Mizuka",
      "role": "admin",
      "created_at": "2024-01-15T10:00:00.000Z"
    }
  ]
}
```

#### 2. Create User
**POST** `/api/admin/users`

Headers: `Authorization: Bearer <token>`

Request Body:
```json
{
  "email": "pramusaji@mizuka.com",
  "password": "password123",
  "name": "Pramusaji 1",
  "role": "pramusaji"
}
```

Valid roles: `admin`, `pramusaji`, `koki`

#### 3. Delete User
**DELETE** `/api/admin/users/:id`

Headers: `Authorization: Bearer <token>`

### Order Management

#### 1. Get All Orders
**GET** `/api/admin/orders`

Headers: `Authorization: Bearer <token>`

#### 2. Get Order Details
**GET** `/api/admin/orders/:id`

Headers: `Authorization: Bearer <token>`

### Reports

#### 1. Get Daily Report
**GET** `/api/admin/reports/daily`

Headers: `Authorization: Bearer <token>`

Response:
```json
{
  "success": true,
  "message": "Success",
  "data": {
    "total_orders": 25,
    "total_revenue": 1250000,
    "top_menus": [
      {
        "menu_name": "Nasi Goreng Spesial",
        "total_sold": 45
      },
      {
        "menu_name": "Es Teh Manis",
        "total_sold": 38
      }
    ]
  }
}
```

---

## Status Codes

- `200` - Success
- `201` - Created
- `400` - Bad Request
- `401` - Unauthorized
- `403` - Forbidden
- `404` - Not Found
- `500` - Internal Server Error

## Error Response Format

```json
{
  "success": false,
  "message": "Error message here",
  "errors": null
}
```

## Order Status Flow

```
baru → dikonfirmasi → dimasak → siap
  ↓
dibatalkan
```

- `baru` - Pesanan baru dari pelanggan
- `dikonfirmasi` - Dikonfirmasi oleh pramusaji
- `dimasak` - Sedang dimasak oleh koki
- `siap` - Siap disajikan
- `dibatalkan` - Dibatalkan oleh pramusaji

# Seller API Documentation

## Overview

This document describes the Seller API endpoints implemented for the backend application. All seller endpoints require authentication and SELLER role authorization.

## Base URL

```
/api/seller
```

## Authentication

All endpoints require:

- Valid JWT token in Authorization header or cookie
- User must have SELLER role

## Endpoints

### 1. Seller Profile

#### Get Seller Profile

```
GET /seller/profile
```

**Description:** Get the authenticated seller's profile information.

**Response:**

```json
{
  "success": true,
  "data": {
    "type": "success",
    "message": "Seller profile retrieved successfully",
    "data": {
      "id": "seller_id",
      "storeName": "My Store",
      "bio": "Store description",
      "verified": false,
      "location": {...},
      "contactNumber": "+1234567890",
      "user": {...},
      "documents": [...],
      "products": [...]
    }
  }
}
```

#### Update Seller Profile

```
PATCH /seller/profile
```

**Description:** Update seller profile information.

**Request Body:**

```json
{
  "storeName": "Updated Store Name",
  "bio": "Updated bio",
  "contactNumber": "+1234567890"
}
```

**Validation:**

- `storeName`: String, min 3, max 100 characters
- `bio`: String, max 500 characters
- `contactNumber`: String, valid phone number pattern

**Response:**

```json
{
  "success": true,
  "data": {
    "type": "success",
    "message": "Seller profile updated successfully",
    "data": {...}
  }
}
```

### 2. Seller Statistics

#### Get Seller Statistics

```
GET /seller/stats
```

**Description:** Get seller statistics including product count, order count, and total revenue.

**Response:**

```json
{
  "success": true,
  "data": {
    "type": "success",
    "message": "Statistics retrieved successfully",
    "data": {
      "productCount": 25,
      "orderCount": 150,
      "totalRevenue": 50000.0
    }
  }
}
```

### 3. Verification Documents

#### Upload Verification Document

```
POST /seller/documents
```

**Description:** Upload a verification document (citizenship, license, or business certificate).

**Request:**

- Content-Type: multipart/form-data
- Field: `document` (file)
- Field: `type` (string) - One of: CITIZENSHIP, LICENSE, BUSINESS_CERT

**Validation:**

- Maximum 3 documents per type
- File must be PDF

**Response:**

```json
{
  "success": true,
  "data": {
    "type": "success",
    "message": "Document uploaded successfully",
    "data": {
      "id": "doc_id",
      "type": "CITIZENSHIP",
      "fileUrl": "https://...",
      "createdAt": "2024-01-01T00:00:00.000Z"
    }
  }
}
```

#### Get Seller Documents

```
GET /seller/documents
```

**Description:** Get all verification documents for the authenticated seller.

**Response:**

```json
{
  "success": true,
  "data": {
    "type": "success",
    "message": "Documents retrieved successfully",
    "data": [...]
  }
}
```

#### Delete Verification Document

```
DELETE /seller/documents/:documentId
```

**Description:** Delete a specific verification document.

**Response:**

```json
{
  "success": true,
  "data": {
    "type": "success",
    "message": "Document deleted successfully",
    "data": {}
  }
}
```

### 4. Products

#### Create Product

```
POST /seller/products
```

**Description:** Create a new product.

**Request:**

- Content-Type: multipart/form-data
- Field: `images` (files) - Multiple image files (1-10 required)
- Field: `name` (string, required)
- Field: `description` (string, required)
- Field: `category` (string, required)
- Field: `price` (number, required)
- Field: `currency` (string, default: "RS")
- Field: `quantity` (number, default: 1)
- Field: `condition` (string, required)
- Field: `material` (string, optional)
- Field: `era` (string, optional)

**Validation:**

- `name`: String, min 3, max 200 characters
- `description`: String, min 10, max 2000 characters
- `price`: Number, positive
- `quantity`: Number, integer, minimum 1
- At least 1 image required, maximum 10 images

**Response:**

```json
{
  "success": true,
  "data": {
    "type": "success",
    "message": "Product created successfully",
    "data": {
      "id": "product_id",
      "name": "Product Name",
      "description": "Product description",
      "category": "Electronics",
      "price": 99.99,
      "currency": "RS",
      "quantity": 1,
      "condition": "New",
      "images": ["https://...", "https://..."],
      "createdAt": "2024-01-01T00:00:00.000Z"
    }
  }
}
```

#### Get Seller Products

```
GET /seller/products?page=1&limit=10
```

**Description:** Get paginated list of products for the authenticated seller.

**Query Parameters:**

- `page`: Number (default: 1)
- `limit`: Number (default: 10)

**Response:**

```json
{
  "success": true,
  "data": {
    "type": "success",
    "message": "Products retrieved successfully",
    "data": [...]
  }
}
```

#### Get Product by ID

```
GET /seller/products/:productId
```

**Description:** Get detailed information about a specific product.

**Response:**

```json
{
  "success": true,
  "data": {
    "type": "success",
    "message": "Product retrieved successfully",
    "data": {
      "id": "product_id",
      "name": "Product Name",
      "description": "Product description",
      "category": "Electronics",
      "price": 99.99,
      "images": [...],
      "seller": {...},
      "reviews": [...]
    }
  }
}
```

#### Update Product

```
PATCH /seller/products/:productId
```

**Description:** Update product information.

**Request Body:**

```json
{
  "name": "Updated Product Name",
  "description": "Updated description",
  "price": 89.99,
  "quantity": 5
}
```

**Validation:**

- Same validation rules as create product
- All fields optional

**Response:**

```json
{
  "success": true,
  "data": {
    "type": "success",
    "message": "Product updated successfully",
    "data": {...}
  }
}
```

#### Delete Product

```
DELETE /seller/products/:productId
```

**Description:** Delete a product.

**Response:**

```json
{
  "success": true,
  "data": {
    "type": "success",
    "message": "Product deleted successfully",
    "data": {}
  }
}
```

## Error Responses

All endpoints return consistent error responses:

```json
{
  "success": false,
  "data": {
    "type": "failure",
    "message": "Error message",
    "data": {}
  }
}
```

Common HTTP status codes:

- `200` - Success
- `201` - Created
- `400` - Bad Request (validation errors)
- `401` - Unauthorized (invalid or missing token)
- `403` - Forbidden (insufficient permissions)
- `404` - Not Found
- `500` - Internal Server Error

## Notes

1. All seller endpoints require authentication and SELLER role
2. Images are uploaded to Google Cloud Storage
3. Documents are limited to 3 per type (CITIZENSHIP, LICENSE, BUSINESS_CERT)
4. Products can have 1-10 images
5. Pagination is supported for product listings
6. Seller statistics include product count, order count, and total revenue

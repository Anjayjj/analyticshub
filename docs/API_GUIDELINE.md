# API Guideline

## 1. REST Conventions

### 1.1 URL Structure

```
GET    /api/v1/products              # List products
GET    /api/v1/products/:id          # Get product
POST   /api/v1/products              # Create product
PATCH  /api/v1/products/:id          # Update product
DELETE /api/v1/products/:id          # Delete product

# Nested resources
GET    /api/v1/products/:id/reviews  # List reviews for product
POST   /api/v1/products/:id/reviews  # Create review for product
```

### 1.2 HTTP Methods

| Method | Usage                | Idempotent |
| ------ | -------------------- | ---------- |
| GET    | Retrieve resource(s) | Yes        |
| POST   | Create resource      | No         |
| PATCH  | Partial update       | Yes        |
| PUT    | Full replacement     | Yes        |
| DELETE | Delete resource      | Yes        |

### 1.3 Status Codes

| Code | Meaning               | Usage                          |
| ---- | --------------------- | ------------------------------ |
| 200  | OK                    | Successful GET, PATCH, PUT     |
| 201  | Created               | Successful POST                |
| 204  | No Content            | Successful DELETE              |
| 400  | Bad Request           | Validation error               |
| 401  | Unauthorized          | Missing/invalid auth           |
| 403  | Forbidden             | Insufficient permissions       |
| 404  | Not Found             | Resource doesn't exist         |
| 409  | Conflict              | Duplicate/constraint violation |
| 422  | Unprocessable         | Semantic error                 |
| 429  | Too Many Requests     | Rate limit exceeded            |
| 500  | Internal Server Error | Unexpected server error        |

## 2. Request/Response Format

### 2.1 Success Response

```json
{
  "success": true,
  "data": {},
  "message": "Optional success message",
  "meta": {
    "page": 1,
    "limit": 10,
    "total": 100
  }
}
```

### 2.2 Error Response

```json
{
  "success": false,
  "error": "ERROR_CODE",
  "message": "Human-readable error message",
  "details": [
    {
      "field": "email",
      "message": "Email is required"
    }
  ]
}
```

### 2.3 Validation Error

```json
{
  "success": false,
  "error": "VALIDATION_ERROR",
  "message": "Request validation failed",
  "details": [
    {
      "field": "email",
      "message": "Invalid email format"
    }
  ]
}
```

## 3. Validation

### 3.1 Request Validation

**Rule**: All incoming requests must be validated with Zod.  
**Rule**: Validation must happen before any business logic.  
**Rule**: Return 400 with validation details for invalid requests.

### 3.2 Response Validation

**Rule**: All outgoing responses must match the expected schema.  
**Rule**: Use `zod` to validate response data before sending.

## 4. Authentication

### 3.1 Auth Headers

```
Authorization: Bearer <token>
```

### 3.2 Auth Requirements

- Public endpoints: No auth required.
- Protected endpoints: Valid session/token required.
- Admin endpoints: Admin role required.

## 5. Rate Limiting

- Implement rate limiting on all public endpoints.
- Use sliding window algorithm.
- Return 429 with `Retry-After` header.
- Log rate limit violations.

## 6. Pagination

### 6.1 Query Parameters

```
GET /api/v1/products?page=1&limit=12&sort=newest
```

### 6.2 Response Format

```json
{
  "success": true,
  "data": [],
  "meta": {
    "page": 1,
    "limit": 12,
    "total": 100,
    "totalPages": 9
  }
}
```

## 7. Filtering & Sorting

### 7.1 Filtering

```
GET /api/v1/products?category=finance&minPrice=10&maxPrice=100
```

### 7.2 Sorting

```
GET /api/v1/products?sort=price_asc
GET /api/v1/products?sort=created_at desc
```

### 7.3 Search

```
GET /api/v1/products?search=finance+dashboard
```

## 8. Server Actions

### 8.1 Naming

```
createProduct
updateProduct
deleteProduct
searchProducts
```

### 8.2 Validation

**Rule**: All server actions must validate input with Zod.  
**Rule**: All server actions must handle errors gracefully.  
**Rule**: All server actions must return typed responses.

### 8.3 Error Handling

```typescript
"use server";
import { z } from "zod";

const schema = z.object({
  title: z.string().min(1),
  price: z.number().positive(),
});

export async function createProduct(formData: FormData) {
  try {
    const data = schema.parse({
      title: formData.get("title"),
      price: Number(formData.get("price")),
    });
    // Business logic
    return { success: true, data: product };
  } catch (error) {
    if (error instanceof z.ZodError) {
      return { success: false, error: "VALIDATION_ERROR", details: error.errors };
    }
    return { success: false, error: "INTERNAL_ERROR" };
  }
}
```

## 9. Versioning

- Use URL versioning: `/api/v1/`
- Deprecate old versions with warning headers.
- Maintain backward compatibility for at least 2 versions.

## 10. Documentation

- All endpoints must be documented in OpenAPI/Swagger.
- Include request/response examples.
- Document error codes and their meanings.
- Keep documentation in sync with code.

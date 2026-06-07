# POSTMAN TESTS

This document contains step-by-step instructions to test the TeamVault API endpoints using Postman.

## Base URL
`http://localhost:5000`

---

## 1. Register API

**Purpose:** Register a new user.

- **Method:** `POST`
- **URL:** `http://localhost:5000/api/auth/register`
- **Headers:** `Content-Type: application/json`
- **Body (raw JSON):**
```json
{
  "name": "Demo User",
  "email": "demo@example.com",
  "password": "DemoPassword123"
}
```

**Expected Success Response (201 Created):**
```json
{
  "success": true,
  "message": "Registration successful",
  "user": {
    "id": "...",
    "name": "Demo User",
    "email": "demo@example.com",
    "role": "member",
    "avatarColor": "bg-blue-500"
  }
}
```

---

## 2. Login API

**Purpose:** Login an existing user and get a JWT token.

- **Method:** `POST`
- **URL:** `http://localhost:5000/api/auth/login`
- **Headers:** `Content-Type: application/json`
- **Body (raw JSON):**
```json
{
  "email": "demo@example.com",
  "password": "DemoPassword123"
}
```

**Expected Success Response (200 OK):**
```json
{
  "success": true,
  "message": "Login successful",
  "token": "eyJhbGciOiJIUzI1NiIsInR...",
  "user": {
    "id": "...",
    "name": "Demo User",
    "email": "demo@example.com",
    "role": "member",
    "avatarColor": "bg-blue-500"
  }
}
```

*Note: Copy the `token` value for the next request.*

---

## 3. Profile API

**Purpose:** Access protected route to get logged-in user profile.

- **Method:** `GET`
- **URL:** `http://localhost:5000/api/auth/profile`
- **Headers:** 
  - `Authorization: Bearer <paste_token_here>`

**Expected Success Response (200 OK):**
```json
{
  "success": true,
  "user": {
    "id": "...",
    "name": "Demo User",
    "email": "demo@example.com",
    "role": "member",
    "avatarColor": "bg-blue-500",
    "createdAt": "2023-10-25T10:00:00.000Z"
  }
}
```

**Expected Error Response (401 Unauthorized - No Token):**
```json
{
  "success": false,
  "message": "Not authorized, no token"
}
```

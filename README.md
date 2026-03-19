# 📚 Bookstore REST API

A clean, production-ready RESTful API for managing a book catalogue. Built with **Node.js**, **Express**, and **MongoDB (Mongoose)**, following the **MVC pattern**.

---

## ✨ Features

- Full **CRUD** operations (Create, Read, Update, Delete)
- **Input validation** via `express-validator`
- **Pagination & filtering** on the GET all endpoint
- Consistent JSON error responses with proper HTTP status codes
- Environment variable protection for secrets
- Health check endpoint

---

## 🧰 Prerequisites

- [Node.js](https://nodejs.org/) v18 or higher
- [MongoDB](https://www.mongodb.com/) installed locally **or** a MongoDB Atlas account

---

## 🚀 Installation

```bash
# 1. Extract the zip and open the folder
cd bookstore-api

# 2. Install dependencies
npm install

# 3. Start the server
npm run dev
```

The `.env` file is already included and set up for local MongoDB.

---

## ⚙️ Environment Variables

The `.env` file is already configured for local MongoDB:

```env
PORT=5000
MONGO_URI=mongodb://localhost:27017/bookstore
```

To use **MongoDB Atlas** instead, replace `MONGO_URI` with your Atlas connection string.

---

## ▶️ Running the Server

```bash
# Development (auto-restart on changes)
npm run dev

# Production
npm start
```

You should see:
```
✅ MongoDB connected successfully
🚀 Server running at http://localhost:5000
```

Visit `http://localhost:5000` in your browser to see all available endpoints.

---

## 📖 API Endpoints

**Base URL:** `http://localhost:5000/api`

| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | `/books` | Create a new book |
| GET | `/books` | Get all books |
| GET | `/books/:id` | Get a single book |
| PUT | `/books/:id` | Update a book |
| DELETE | `/books/:id` | Delete a book |

---

### POST /api/books — Create a book

**Request Body:**
```json
{
  "title": "Atomic Habits",
  "author": "James Clear",
  "price": 20,
  "isbn": "9780735211292",
  "publishedDate": "2018-10-16"
}
```

**Response `201 Created`:**
```json
{
  "success": true,
  "data": {
    "_id": "665f1a2b3c4d5e6f7a8b9c0d",
    "title": "Atomic Habits",
    "author": "James Clear",
    "price": 20,
    "isbn": "9780735211292",
    "publishedDate": "2018-10-16T00:00:00.000Z",
    "createdAt": "2024-06-05T10:00:00.000Z",
    "updatedAt": "2024-06-05T10:00:00.000Z"
  }
}
```

---

### GET /api/books — Get all books

**Optional query parameters:**

| Parameter | Example | Description |
|-----------|---------|-------------|
| `author` | `?author=james` | Filter by author (case-insensitive) |
| `minPrice` | `?minPrice=10` | Minimum price |
| `maxPrice` | `?maxPrice=50` | Maximum price |
| `page` | `?page=1` | Page number (default: 1) |
| `limit` | `?limit=10` | Results per page (default: 10) |

**Response `200 OK`:**
```json
{
  "success": true,
  "count": 1,
  "total": 1,
  "page": 1,
  "pages": 1,
  "data": [ ... ]
}
```

---

### GET /api/books/:id — Get one book

**Response `200 OK`:**
```json
{
  "success": true,
  "data": { ... }
}
```

---

### PUT /api/books/:id — Update a book

**Request Body (all fields optional):**
```json
{
  "price": 15.99
}
```

**Response `200 OK`:**
```json
{
  "success": true,
  "data": { ...updatedBook }
}
```

---

### DELETE /api/books/:id — Delete a book

**Response `200 OK`:**
```json
{
  "success": true,
  "message": "Book \"Atomic Habits\" deleted successfully.",
  "data": { ...deletedBook }
}
```

---

## 🔢 HTTP Status Codes

| Code | Meaning | When |
|------|---------|------|
| `200` | OK | Successful GET, PUT, DELETE |
| `201` | Created | Successful POST |
| `400` | Bad Request | Validation failure or bad ID |
| `404` | Not Found | Book ID doesn't exist |
| `409` | Conflict | Duplicate ISBN |
| `500` | Server Error | Unexpected failure |

---

## 📂 Project Structure

```
bookstore-api/
├── controllers/
│   └── bookController.js
├── models/
│   └── Book.js
├── routes/
│   └── bookRoutes.js
├── app.js
├── .env
├── .env.example
├── .gitignore
├── package.json
└── README.md
```

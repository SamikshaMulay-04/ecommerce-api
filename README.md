# 🛒 E-commerce Product Management API

A RESTful API for managing products in an e-commerce store — built with Node.js, Express.js and MongoDB.

---

## ⚡ Tech Stack

`Node.js` `Express.js` `MongoDB` `Mongoose` `dotenv` `Nodemon`

---

## 🚀 Quick Start

```bash
# Clone the repo
git clone https://github.com/SamikshaMulay-04/ecommerce-api.git
cd ecommerce-api

# Install dependencies
npm install

# Add environment variables
# Create a .env file with:
PORT=5000
NODE_ENV=development
MONGO_URI=mongodb://localhost:27017/your_database_name

# Start the server
npm run dev
```

---

## 📡 API Endpoints

| Method | Endpoint | Description |
|--------|----------|-------------|
| `GET` | `/products` | Get all products |
| `POST` | `/products` | Add a new product |
| `PUT` | `/products/:id` | Update a product |
| `DELETE` | `/products/:id` | Delete a product |

---

## 📦 Sample Request

```json
POST /products

{
  "name": "Gaming Mouse",
  "price": 1999,
  "description": "High precision gaming mouse with 7 programmable buttons",
  "stock": 75
}
```

---

## 📁 Project Structure

```
src/
├── config/        → MongoDB connection
├── controllers/   → Business logic
├── middleware/    → Validation & error handling
├── models/        → Mongoose schema
├── routes/        → API endpoints
└── app.js         → Express setup
```

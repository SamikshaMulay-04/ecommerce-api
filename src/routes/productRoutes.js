// productRoutes.js — All product URL endpoints

const express = require('express');
const router = express.Router();

// Import all four controller functions
const {
  getAllProducts,
  addProduct,
  updateProduct,
  deleteProduct
} = require('../controllers/productController');

// Import validation middleware
const validateProduct = require('../middleware/validateProduct');

// ─────────────────────────────────────────
// ALL ROUTES — COMPLETE
// ─────────────────────────────────────────

// GET    /products      → get all products
router.get('/',    getAllProducts);

// POST   /products      → add a new product
router.post('/',   validateProduct, addProduct);

// PUT    /products/:id  → update a product
router.put('/:id', validateProduct, updateProduct);

// DELETE /products/:id  → delete a product
// No validation middleware needed —
// DELETE only needs the ID from URL, no request body
router.delete('/:id', deleteProduct);

module.exports = router;
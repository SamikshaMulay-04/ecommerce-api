// validateProduct.js — Middleware that validates product input
// This runs BEFORE the controller
// Think of it as the BOUNCER at the door

const validateProduct = (req, res, next) => {

  // Destructure all expected fields from the request body
  const { name, price, description, stock } = req.body;

  // ─────────────────────────────────────
  // RULE 1: All fields must be present
  // ─────────────────────────────────────

  // Check if any field is missing or empty string
  if (
    !name        || name.toString().trim() === '' ||
    !description || description.toString().trim() === '' ||
    price  === undefined || price  === null ||
    stock  === undefined || stock  === null
  ) {
    return res.status(400).json({
      success: false,
      message: 'All fields are required: name, price, description, stock'
    });
  }

  // ─────────────────────────────────────
  // RULE 2: Name must be a non-empty string
  // ─────────────────────────────────────

  if (typeof name !== 'string' || name.trim().length < 2) {
    return res.status(400).json({
      success: false,
      message: 'Name must be a string with at least 2 characters'
    });
  }

  // ─────────────────────────────────────
  // RULE 3: Price must be a positive number
  // ─────────────────────────────────────

  if (typeof price !== 'number' || price <= 0) {
    return res.status(400).json({
      success: false,
      message: 'Price must be a positive number greater than 0'
    });
  }

  // ─────────────────────────────────────
  // RULE 4: Stock must be a non-negative integer
  // ─────────────────────────────────────

  // Stock can be 0 (out of stock) but not negative
  if (typeof stock !== 'number' || stock < 0 || !Number.isInteger(stock)) {
    return res.status(400).json({
      success: false,
      message: 'Stock must be a non-negative whole number (0 or more)'
    });
  }

  // ─────────────────────────────────────
  // RULE 5: Description must be meaningful
  // ─────────────────────────────────────

  if (typeof description !== 'string' || description.trim().length < 10) {
    return res.status(400).json({
      success: false,
      message: 'Description must be a string with at least 10 characters'
    });
  }

  // ─────────────────────────────────────
  // ALL CHECKS PASSED — call next()
  // ─────────────────────────────────────

  // next() passes control to the next function
  // in the chain — which is our controller
  // Without calling next(), the request hangs forever!
  next();
};

module.exports = validateProduct;
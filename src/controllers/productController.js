// productController.js — Now uses MongoDB instead of array
const Product = require('../models/productModel');


// GET ALL PRODUCTS
// Route  : GET /products
// Access : Public


const getAllProducts = async (req, res) => {
  try {

    const products = await Product.find();

    res.status(200).json({
      success: true,
      count: products.length,
      data: products
    });

  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Server error while fetching products',
      error: error.message
    });
  }
};


// ADD NEW PRODUCT
// Route  : POST /products
// Access : Public


const addProduct = async (req, res) => {
  try {

    const { name, price, description, stock } = req.body;

    const newProduct = await Product.create({
      name,
      price,
      description,
      stock
    });

    res.status(201).json({
      success: true,
      message: 'Product added successfully',
      data: newProduct
    });

  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Server error while adding product',
      error: error.message
    });
  }
};


// UPDATE A PRODUCT
// Route  : PUT /products/:id
// Access : Public


const updateProduct = async (req, res) => {
  try {

    const { id } = req.params;
    const { name, price, description, stock } = req.body;

    const updatedProduct = await Product.findByIdAndUpdate(
      id,
      { name, price, description, stock },
      { new: true, runValidators: true }
    );

    if (!updatedProduct) {
      return res.status(404).json({
        success: false,
        message: `Product with ID ${id} not found`
      });
    }

    res.status(200).json({
      success: true,
      message: 'Product updated successfully',
      data: updatedProduct
    });

  } catch (error) {

    if (error.name === 'CastError') {
      return res.status(400).json({
        success: false,
        message: 'Invalid product ID format'
      });
    }

    res.status(500).json({
      success: false,
      message: 'Server error while updating product',
      error: error.message
    });
  }
};


// DELETE A PRODUCT
// Route  : DELETE /products/:id
// Access : Public


const deleteProduct = async (req, res) => {
  try {

    const { id } = req.params;

    const deletedProduct = await Product.findByIdAndDelete(id);

    if (!deletedProduct) {
      return res.status(404).json({
        success: false,
        message: `Product with ID ${id} not found`
      });
    }

    res.status(200).json({
      success: true,
      message: 'Product deleted successfully',
      data: deletedProduct
    });

  } catch (error) {

    if (error.name === 'CastError') {
      return res.status(400).json({
        success: false,
        message: 'Invalid product ID format'
      });
    }

    res.status(500).json({
      success: false,
      message: 'Server error while deleting product',
      error: error.message
    });
  }
};

module.exports = {
  getAllProducts,
  addProduct,
  updateProduct,
  deleteProduct
};
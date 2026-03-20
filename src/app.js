// app.js — Configures and sets up the Express application

const express = require('express');
const app = express();


// MIDDLEWARE


app.use(express.json());


// ROUTES


const productRoutes = require('./routes/productRoutes');

// Health check
app.get('/', (req, res) => {
  res.status(200).json({
    success: true,
    message: 'E-commerce Product API is running!',
    version: '1.0.0'
  });
});

// Product routes
app.use('/products', productRoutes);


// 404 HANDLER — Unknown routes
// Must be AFTER all valid routes


app.use('*path', (req, res) => {
  res.status(404).json({
    success: false,
    message: `Route ${req.originalUrl} not found on this server`
  });
});


// GLOBAL ERROR HANDLER
// Must be the VERY LAST middleware
// Express identifies it by its 4 parameters


const errorHandler = require('./middleware/errorHandler');
app.use(errorHandler);

module.exports = app;
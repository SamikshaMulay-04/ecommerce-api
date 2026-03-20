// products.js — Our temporary in-memory data store
// This acts as our "database" until we connect MongoDB

// We use a counter to simulate auto-incrementing IDs
// Just like how a real database assigns unique IDs
let nextId = 4;

// Sample products to start with so our API isn't empty
// Each product has: id, name, price, description, stock
const products = [
  {
    id: 1,
    name: 'Wireless Headphones',
    price: 2999,
    description: 'High quality noise cancelling wireless headphones',
    stock: 50
  },
  {
    id: 2,
    name: 'Mechanical Keyboard',
    price: 4599,
    description: 'RGB backlit mechanical keyboard with tactile switches',
    stock: 30
  },
  {
    id: 3,
    name: 'USB-C Hub',
    price: 1499,
    description: '7-in-1 USB-C hub with HDMI, USB 3.0 and SD card slots',
    stock: 100
  }
];

// We export both the array AND the nextId counter
// so our controller can read and modify them
module.exports = { products, getNextId: () => nextId++ };
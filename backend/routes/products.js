const express = require('express');
const router = express.Router();
const Product = require('../models/Product');

// Initialize mock products (run once)
const initializeProducts = async () => {
  const count = await Product.countDocuments();
  if (count === 0) {
    const mockProducts = [
      {
        id: 1,
        name: "Wireless Headphones Pro",
        price: 299.99,
        description: "Premium noise-cancelling wireless headphones with 30hr battery",
        image: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=500&h=500&fit=crop",
        category: "Electronics",
        rating: 4.8,
        stock: 50
      },
      {
        id: 2,
        name: "Smart Watch Ultra",
        price: 399.99,
        description: "Advanced fitness tracking with heart rate monitor",
        image: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=500&h=500&fit=crop",
        category: "Electronics",
        rating: 4.6,
        stock: 75
      },
      {
        id: 3,
        name: "Designer Backpack",
        price: 89.99,
        description: "Stylish and durable backpack for everyday use",
        image: "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=500&h=500&fit=crop",
        category: "Fashion",
        rating: 4.7,
        stock: 120
      },
      {
        id: 4,
        name: "Premium Coffee Maker",
        price: 149.99,
        description: "Programmable coffee maker with thermal carafe",
        image: "https://images.unsplash.com/photo-1517668808822-9ebb02f2a0e6?w=500&h=500&fit=crop",
        category: "Home",
        rating: 4.5,
        stock: 60
      },
      {
        id: 5,
        name: "Running Shoes Elite",
        price: 129.99,
        description: "Professional running shoes with advanced cushioning",
        image: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=500&h=500&fit=crop",
        category: "Sports",
        rating: 4.9,
        stock: 85
      },
      {
        id: 6,
        name: "Bluetooth Speaker",
        price: 79.99,
        description: "Portable waterproof speaker with 360° sound",
        image: "https://images.unsplash.com/photo-1608043152269-423dbba4e7e1?w=500&h=500&fit=crop",
        category: "Electronics",
        rating: 4.4,
        stock: 95
      },
      {
        id: 7,
        name: "Yoga Mat Premium",
        price: 49.99,
        description: "Extra thick non-slip yoga mat with carry strap",
        image: "https://images.unsplash.com/photo-1601925260368-ae2f83cf8b7f?w=500&h=500&fit=crop",
        category: "Sports",
        rating: 4.6,
        stock: 150
      },
      {
        id: 8,
        name: "Mechanical Keyboard RGB",
        price: 159.99,
        description: "Gaming keyboard with customizable RGB lighting",
        image: "https://images.unsplash.com/photo-1587829741301-dc798b83add3?w=500&h=500&fit=crop",
        category: "Electronics",
        rating: 4.7,
        stock: 40
      },
      {
        id: 9,
        name: "Sunglasses Classic",
        price: 199.99,
        description: "UV protection polarized sunglasses",
        image: "https://images.unsplash.com/photo-1572635196237-14b3f281503f?w=500&h=500&fit=crop",
        category: "Fashion",
        rating: 4.5,
        stock: 110
      },
      {
        id: 10,
        name: "Water Bottle Insulated",
        price: 34.99,
        description: "Stainless steel vacuum insulated water bottle",
        image: "https://images.unsplash.com/photo-1602143407151-7111542de6e8?w=500&h=500&fit=crop",
        category: "Sports",
        rating: 4.8,
        stock: 200
      }
    ];
    await Product.insertMany(mockProducts);
    console.log('✅ Mock products initialized');
  }
};

// GET /api/products - Get all products
router.get('/', async (req, res, next) => {
  try {
    await initializeProducts();
    const products = await Product.find().sort({ id: 1 });
    res.json({
      success: true,
      count: products.length,
      data: products
    });
  } catch (error) {
    next(error);
  }
});

// GET /api/products/:id - Get single product
router.get('/:id', async (req, res, next) => {
  try {
    const product = await Product.findOne({ id: parseInt(req.params.id) });
    if (!product) {
      return res.status(404).json({ success: false, message: 'Product not found' });
    }
    res.json({ success: true, data: product });
  } catch (error) {
    next(error);
  }
});

module.exports = router;
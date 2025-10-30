const express = require('express');
const router = express.Router();
const { body, validationResult } = require('express-validator');
const Cart = require('../models/Cart');
const Product = require('../models/Product');

// GET /api/cart - Get cart with total
router.get('/', async (req, res, next) => {
  try {
    const userId = req.query.userId || 'guest';
    let cart = await Cart.findOne({ userId });
    
    if (!cart) {
      cart = new Cart({ userId, items: [], total: 0 });
      await cart.save();
    }
    
    cart.calculateTotal();
    await cart.save();
    
    res.json({
      success: true,
      data: {
        items: cart.items,
        total: cart.total,
        itemCount: cart.items.reduce((sum, item) => sum + item.quantity, 0)
      }
    });
  } catch (error) {
    next(error);
  }
});

// POST /api/cart - Add item to cart
router.post('/', [
  body('productId').isInt({ min: 1 }).withMessage('Valid product ID required'),
  body('quantity').isInt({ min: 1 }).withMessage('Quantity must be at least 1')
], async (req, res, next) => {
  try {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({ success: false, errors: errors.array() });
    }

    const { productId, quantity } = req.body;
    const userId = req.body.userId || 'guest';

    // Validate product exists
    const product = await Product.findOne({ id: productId });
    if (!product) {
      return res.status(404).json({ success: false, message: 'Product not found' });
    }

    // Check stock
    if (product.stock < quantity) {
      return res.status(400).json({ 
        success: false, 
        message: `Only ${product.stock} items available in stock` 
      });
    }

    let cart = await Cart.findOne({ userId });
    if (!cart) {
      cart = new Cart({ userId, items: [] });
    }

    // Check if item already in cart
    const existingItemIndex = cart.items.findIndex(item => item.productId === productId);
    
    if (existingItemIndex > -1) {
      cart.items[existingItemIndex].quantity += quantity;
    } else {
      cart.items.push({
        productId: product.id,
        name: product.name,
        price: product.price,
        quantity: quantity,
        image: product.image
      });
    }

    cart.calculateTotal();
    await cart.save();

    res.status(201).json({
      success: true,
      message: 'Item added to cart',
      data: {
        items: cart.items,
        total: cart.total,
        itemCount: cart.items.reduce((sum, item) => sum + item.quantity, 0)
      }
    });
  } catch (error) {
    next(error);
  }
});

// PUT /api/cart/:id - Update cart item quantity
router.put('/:id', [
  body('quantity').isInt({ min: 0 }).withMessage('Quantity must be 0 or greater')
], async (req, res, next) => {
  try {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({ success: false, errors: errors.array() });
    }

    const productId = parseInt(req.params.id);
    const { quantity } = req.body;
    const userId = req.query.userId || 'guest';

    const cart = await Cart.findOne({ userId });
    if (!cart) {
      return res.status(404).json({ success: false, message: 'Cart not found' });
    }

    if (quantity === 0) {
      cart.items = cart.items.filter(item => item.productId !== productId);
    } else {
      const itemIndex = cart.items.findIndex(item => item.productId === productId);
      if (itemIndex === -1) {
        return res.status(404).json({ success: false, message: 'Item not in cart' });
      }
      cart.items[itemIndex].quantity = quantity;
    }

    cart.calculateTotal();
    await cart.save();

    res.json({
      success: true,
      message: 'Cart updated',
      data: {
        items: cart.items,
        total: cart.total,
        itemCount: cart.items.reduce((sum, item) => sum + item.quantity, 0)
      }
    });
  } catch (error) {
    next(error);
  }
});

// DELETE /api/cart/:id - Remove item from cart
router.delete('/:id', async (req, res, next) => {
  try {
    const productId = parseInt(req.params.id);
    const userId = req.query.userId || 'guest';

    const cart = await Cart.findOne({ userId });
    if (!cart) {
      return res.status(404).json({ success: false, message: 'Cart not found' });
    }

    const initialLength = cart.items.length;
    cart.items = cart.items.filter(item => item.productId !== productId);

    if (cart.items.length === initialLength) {
      return res.status(404).json({ success: false, message: 'Item not found in cart' });
    }

    cart.calculateTotal();
    await cart.save();

    res.json({
      success: true,
      message: 'Item removed from cart',
      data: {
        items: cart.items,
        total: cart.total,
        itemCount: cart.items.reduce((sum, item) => sum + item.quantity, 0)
      }
    });
  } catch (error) {
    next(error);
  }
});

// DELETE /api/cart - Clear entire cart
router.delete('/', async (req, res, next) => {
  try {
    const userId = req.query.userId || 'guest';
    const cart = await Cart.findOne({ userId });
    
    if (cart) {
      cart.items = [];
      cart.total = 0;
      await cart.save();
    }

    res.json({
      success: true,
      message: 'Cart cleared',
      data: { items: [], total: 0, itemCount: 0 }
    });
  } catch (error) {
    next(error);
  }
});

module.exports = router;
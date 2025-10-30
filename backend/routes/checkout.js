const express = require('express');
const router = express.Router();
const { body, validationResult } = require('express-validator');
const Order = require('../models/Order');
const Cart = require('../models/Cart');

// POST /api/checkout - Process checkout
router.post('/', [
  body('customerName').trim().notEmpty().withMessage('Name is required'),
  body('customerEmail').isEmail().withMessage('Valid email is required'),
  body('cartItems').isArray({ min: 1 }).withMessage('Cart must have at least one item')
], async (req, res, next) => {
  try {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({ success: false, errors: errors.array() });
    }

    const { customerName, customerEmail, cartItems, userId = 'guest' } = req.body;

    // Calculate total
    const total = cartItems.reduce((sum, item) => sum + (item.price * item.quantity), 0);

    // Generate order ID
    const orderId = `ORD-${Date.now()}-${Math.random().toString(36).substr(2, 9).toUpperCase()}`;

    // Create order
    const order = new Order({
      orderId,
      userId,
      customerName,
      customerEmail,
      items: cartItems,
      total,
      timestamp: new Date()
    });

    await order.save();

    // Clear cart after successful checkout
    const cart = await Cart.findOne({ userId });
    if (cart) {
      cart.items = [];
      cart.total = 0;
      await cart.save();
    }

    // Send mock receipt
    res.status(201).json({
      success: true,
      message: 'Order placed successfully',
      data: {
        orderId: order.orderId,
        customerName: order.customerName,
        customerEmail: order.customerEmail,
        items: order.items,
        total: order.total,
        timestamp: order.timestamp,
        status: order.status,
        estimatedDelivery: new Date(Date.now() + 5 * 24 * 60 * 60 * 1000) // 5 days from now
      }
    });
  } catch (error) {
    next(error);
  }
});

// GET /api/checkout/orders - Get all orders (for user)
router.get('/orders', async (req, res, next) => {
  try {
    const userId = req.query.userId || 'guest';
    const orders = await Order.find({ userId }).sort({ timestamp: -1 });
    
    res.json({
      success: true,
      count: orders.length,
      data: orders
    });
  } catch (error) {
    next(error);
  }
});

// GET /api/checkout/orders/:orderId - Get specific order
router.get('/orders/:orderId', async (req, res, next) => {
  try {
    const order = await Order.findOne({ orderId: req.params.orderId });
    
    if (!order) {
      return res.status(404).json({ success: false, message: 'Order not found' });
    }

    res.json({
      success: true,
      data: order
    });
  } catch (error) {
    next(error);
  }
});

module.exports = router;
import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { FiShoppingCart, FiTrash2 } from 'react-icons/fi';
import { Link } from 'react-router-dom';
import CartItem from '../components/CartItem';
import CheckoutModal from '../components/CheckoutModal';
import useCartStore from '../store/cartStore';
import './Cart.css';

const Cart = () => {
  const { items, total, itemCount, fetchCart, clearCart } = useCartStore();
  const [isCheckoutOpen, setIsCheckoutOpen] = useState(false);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadCart();
  }, []);

  const loadCart = async () => {
    await fetchCart();
    setLoading(false);
  };

  const handleClearCart = () => {
    if (window.confirm('Are you sure you want to clear your cart?')) {
      clearCart();
    }
  };

  if (loading) {
    return (
      <div className="cart-page">
        <div className="container">
          <div className="loading-container">
            <div className="loading-spinner" />
            <p>Loading cart...</p>
          </div>
        </div>
      </div>
    );
  }

  if (items.length === 0) {
    return (
      <div className="cart-page">
        <div className="container">
          <motion.div
            className="empty-cart"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
          >
            <div className="empty-icon">
              <FiShoppingCart />
            </div>
            <h2>Your cart is empty</h2>
            <p>Add some products to get started!</p>
            <Link to="/" className="btn btn-primary">
              Start Shopping
            </Link>
          </motion.div>
        </div>
      </div>
    );
  }

  return (
    <div className="cart-page">
      <div className="container">
        <motion.div
          className="cart-header"
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
        >
          <div>
            <h1>Shopping Cart</h1>
            <p>{itemCount} {itemCount === 1 ? 'item' : 'items'} in your cart</p>
          </div>
          <motion.button
            className="btn btn-danger"
            onClick={handleClearCart}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            <FiTrash2 />
            Clear Cart
          </motion.button>
        </motion.div>

        <div className="cart-content">
          <div className="cart-items">
            {items.map((item) => (
              <CartItem key={item.productId} item={item} />
            ))}
          </div>

          <motion.div
            className="cart-summary"
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.2 }}
          >
            <h2>Order Summary</h2>

            <div className="summary-row">
              <span>Subtotal</span>
              <span>${total.toFixed(2)}</span>
            </div>

            <div className="summary-row">
              <span>Shipping</span>
              <span className="free-badge">FREE</span>
            </div>

            <div className="summary-row">
              <span>Tax (Estimated)</span>
              <span>${(total * 0.1).toFixed(2)}</span>
            </div>

            <div className="summary-divider" />

            <div className="summary-row total-row">
              <span>Total</span>
              <span className="total-amount">${(total * 1.1).toFixed(2)}</span>
            </div>

            <motion.button
              className="btn btn-primary checkout-btn"
              onClick={() => setIsCheckoutOpen(true)}
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
            >
              Proceed to Checkout
            </motion.button>

            <Link to="/" className="continue-shopping">
              ← Continue Shopping
            </Link>

            <div className="payment-methods">
              <span>We accept:</span>
              <div className="payment-icons">
                <span>💳</span>
                <span>🏦</span>
                <span>💰</span>
              </div>
            </div>
          </motion.div>
        </div>
      </div>

      <CheckoutModal
        isOpen={isCheckoutOpen}
        onClose={() => setIsCheckoutOpen(false)}
      />
    </div>
  );
};

export default Cart;
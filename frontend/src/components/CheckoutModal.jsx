import React, { useState } from 'react';
import ReactDOM from 'react-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { FiX, FiCheckCircle, FiMail, FiUser } from 'react-icons/fi';
import { checkout } from '../services/api';
import useCartStore from '../store/cartStore';
import toast from 'react-hot-toast';
import './CheckoutModal.css';

const CheckoutModal = ({ isOpen, onClose }) => {
  const { items, total, clearCart } = useCartStore();
  const [loading, setLoading] = useState(false);
  const [orderComplete, setOrderComplete] = useState(false);
  const [orderData, setOrderData] = useState(null);
  const [formData, setFormData] = useState({
    customerName: '',
    customerEmail: ''
  });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    if (!formData.customerName || !formData.customerEmail) {
      toast.error('Please fill in all fields');
      return;
    }

    setLoading(true);

    try {
      const response = await checkout({
        ...formData,
        cartItems: items,
        userId: 'guest'
      });

      setOrderData(response.data);
      setOrderComplete(true);
      await clearCart();
      toast.success('Order placed successfully!');
    } catch (error) {
      console.error('Checkout error:', error);
      toast.error(error.response?.data?.message || 'Checkout failed');
    } finally {
      setLoading(false);
    }
  };

  const handleClose = () => {
    setOrderComplete(false);
    setOrderData(null);
    setFormData({ customerName: '', customerEmail: '' });
    onClose();
  };

  return ReactDOM.createPortal(
    <AnimatePresence>
      {isOpen && (
        <>
          <motion.div
            className="modal-overlay"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={handleClose}
          />
          
          <motion.div
            className="checkout-modal"
            initial={{ opacity: 0, scale: 0.9, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.9, y: 20 }}
            transition={{ type: 'spring', damping: 25 }}
          >
            <button className="modal-close" onClick={handleClose}>
              <FiX />
            </button>
            
            <div className="modal-content-wrapper">
            {!orderComplete ? (
              <>
                <h2 className="modal-title">Checkout</h2>
                
                <div className="order-summary">
                  <h3>Order Summary</h3>
                  <div className="summary-items">
                    {items.map((item) => (
                      <div key={item.productId} className="summary-item">
                        <span>{item.name} x {item.quantity}</span>
                        <span>${(item.price * item.quantity).toFixed(2)}</span>
                      </div>
                    ))}
                  </div>
                  <div className="summary-total">
                    <span>Total</span>
                    <span className="total-amount">${total.toFixed(2)}</span>
                  </div>
                </div>

                <form onSubmit={handleSubmit} className="checkout-form">
                  <div className="form-group">
                    <label htmlFor="customerName">
                      <FiUser /> Full Name
                    </label>
                    <input
                      type="text"
                      id="customerName"
                      name="customerName"
                      value={formData.customerName}
                      onChange={handleChange}
                      placeholder="John Doe"
                      required
                    />
                  </div>

                  <div className="form-group">
                    <label htmlFor="customerEmail">
                      <FiMail /> Email Address
                    </label>
                    <input
                      type="email"
                      id="customerEmail"
                      name="customerEmail"
                      value={formData.customerEmail}
                      onChange={handleChange}
                      placeholder="john@example.com"
                      required
                    />
                  </div>

                  <motion.button
                    type="submit"
                    className="btn btn-primary submit-btn"
                    disabled={loading}
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                  >
                    {loading ? 'Processing...' : `Place Order - $${total.toFixed(2)}`}
                  </motion.button>
                </form>
              </>
            ) : (
              <motion.div
                className="order-success"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
              >
                <motion.div
                  className="success-icon"
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  transition={{ delay: 0.2, type: 'spring', stiffness: 200 }}
                >
                  <FiCheckCircle />
                </motion.div>

                <h2>Order Placed Successfully!</h2>
                <p className="order-id">Order ID: <strong>{orderData?.orderId}</strong></p>

                <div className="receipt">
                  <h3>Receipt</h3>
                  <div className="receipt-row">
                    <span>Customer:</span>
                    <span>{orderData?.customerName}</span>
                  </div>
                  <div className="receipt-row">
                    <span>Email:</span>
                    <span>{orderData?.customerEmail}</span>
                  </div>
                  <div className="receipt-row">
                    <span>Date:</span>
                    <span>{new Date(orderData?.timestamp).toLocaleDateString()}</span>
                  </div>
                  <div className="receipt-row">
                    <span>Time:</span>
                    <span>{new Date(orderData?.timestamp).toLocaleTimeString()}</span>
                  </div>
                  <div className="receipt-divider" />
                  <div className="receipt-row total-row">
                    <span>Total Amount:</span>
                    <span className="total-amount">${orderData?.total.toFixed(2)}</span>
                  </div>
                  <div className="receipt-row">
                    <span>Status:</span>
                    <span className="status-badge">{orderData?.status}</span>
                  </div>
                  <div className="receipt-row">
                    <span>Est. Delivery:</span>
                    <span>{new Date(orderData?.estimatedDelivery).toLocaleDateString()}</span>
                  </div>
                </div>

                <motion.button
                  className="btn btn-primary"
                  onClick={handleClose}
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                >
                  Continue Shopping
                </motion.button>
              </motion.div>
            )}
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>,
    document.getElementById('modal-root')
  );
};

export default CheckoutModal;
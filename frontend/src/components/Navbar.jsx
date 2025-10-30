import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { FiShoppingCart, FiHome, FiPackage } from 'react-icons/fi';
import { motion } from 'framer-motion';
import useCartStore from '../store/cartStore';
import './Navbar.css';

const Navbar = () => {
  const { itemCount } = useCartStore();
  const location = useLocation();

  return (
    <motion.nav 
      className="navbar"
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.5 }}
    >
      <div className="container">
        <div className="navbar-content">
          <Link to="/" className="navbar-brand">
            <motion.div
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              <span className="brand-icon">⚡</span>
              <span className="brand-name">Vibe Commerce</span>
            </motion.div>
          </Link>

          <div className="navbar-links">
            <Link 
              to="/" 
              className={`nav-link ${location.pathname === '/' ? 'active' : ''}`}
            >
              <FiHome />
              <span>Home</span>
            </Link>

            <Link 
              to="/orders" 
              className={`nav-link ${location.pathname === '/orders' ? 'active' : ''}`}
            >
              <FiPackage />
              <span>Orders</span>
            </Link>

            <Link 
              to="/cart" 
              className={`nav-link cart-link ${location.pathname === '/cart' ? 'active' : ''}`}
            >
              <div className="cart-icon-wrapper">
                <FiShoppingCart />
                {itemCount > 0 && (
                  <motion.span 
                    className="cart-badge"
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    transition={{ type: 'spring', stiffness: 500 }}
                  >
                    {itemCount}
                  </motion.span>
                )}
              </div>
              <span>Cart</span>
            </Link>
          </div>
        </div>
      </div>
    </motion.nav>
  );
};

export default Navbar;
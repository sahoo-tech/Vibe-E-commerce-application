import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import * as api from '../services/api';
import toast from 'react-hot-toast';

const useCartStore = create(
  persist(
    (set, get) => ({
      items: [],
      total: 0,
      itemCount: 0,
      loading: false,
      
      // Fetch cart from API
      fetchCart: async () => {
        try {
          set({ loading: true });
          const response = await api.getCart();
          set({
            items: response.data.items,
            total: response.data.total,
            itemCount: response.data.itemCount,
            loading: false
          });
        } catch (error) {
          console.error('Error fetching cart:', error);
          set({ loading: false });
          toast.error('Failed to load cart');
        }
      },

      // Add item to cart
      addItem: async (product, quantity = 1) => {
        try {
          const response = await api.addToCart(product.id, quantity);
          set({
            items: response.data.items,
            total: response.data.total,
            itemCount: response.data.itemCount
          });
          toast.success(`${product.name} added to cart!`);
        } catch (error) {
          console.error('Error adding to cart:', error);
          toast.error(error.response?.data?.message || 'Failed to add item');
        }
      },

      // Update item quantity
      updateQuantity: async (productId, quantity) => {
        try {
          const response = await api.updateCartItem(productId, quantity);
          set({
            items: response.data.items,
            total: response.data.total,
            itemCount: response.data.itemCount
          });
        } catch (error) {
          console.error('Error updating cart:', error);
          toast.error('Failed to update quantity');
        }
      },

      // Remove item from cart
      removeItem: async (productId) => {
        try {
          const response = await api.removeFromCart(productId);
          set({
            items: response.data.items,
            total: response.data.total,
            itemCount: response.data.itemCount
          });
          toast.success('Item removed from cart');
        } catch (error) {
          console.error('Error removing from cart:', error);
          toast.error('Failed to remove item');
        }
      },

      // Clear cart
      clearCart: async () => {
        try {
          await api.clearCart();
          set({ items: [], total: 0, itemCount: 0 });
          toast.success('Cart cleared');
        } catch (error) {
          console.error('Error clearing cart:', error);
          toast.error('Failed to clear cart');
        }
      }
    }),
    {
      name: 'cart-storage',
      partialize: (state) => ({ items: state.items, total: state.total, itemCount: state.itemCount })
    }
  )
);

export default useCartStore;
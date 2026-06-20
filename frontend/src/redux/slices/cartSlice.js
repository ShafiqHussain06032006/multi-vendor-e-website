import { createSlice } from '@reduxjs/toolkit';
import toast from 'react-hot-toast';

// Load cart from localStorage (persisted cart)
const loadCartFromStorage = () => {
  try {
    const saved = localStorage.getItem('nexmart_cart');
    return saved ? JSON.parse(saved) : [];
  } catch {
    return [];
  }
};

const saveCartToStorage = (items) => {
  localStorage.setItem('nexmart_cart', JSON.stringify(items));
};

const cartSlice = createSlice({
  name: 'cart',
  initialState: {
    items: loadCartFromStorage(),
    isOpen: false, // Cart sidebar open/close state
  },
  reducers: {
    addToCart: (state, action) => {
      const { product, quantity = 1, selectedColor } = action.payload;
      const existingIndex = state.items.findIndex(
        (item) => item._id === product._id && item.selectedColor === selectedColor
      );

      if (existingIndex >= 0) {
        const newQty = state.items[existingIndex].quantity + quantity;
        state.items[existingIndex].quantity = Math.min(newQty, product.stock || 99);
      } else {
        state.items.push({ ...product, quantity, selectedColor });
      }

      saveCartToStorage(state.items);
      toast.success('Added to cart!');
    },

    removeFromCart: (state, action) => {
      state.items = state.items.filter(
        (item) => !(item._id === action.payload._id && item.selectedColor === action.payload.selectedColor)
      );
      saveCartToStorage(state.items);
      toast.success('Removed from cart');
    },

    updateQuantity: (state, action) => {
      const { _id, selectedColor, quantity } = action.payload;
      const item = state.items.find(
        (i) => i._id === _id && i.selectedColor === selectedColor
      );
      if (item) {
        item.quantity = Math.max(1, Math.min(quantity, item.stock || 99));
        saveCartToStorage(state.items);
      }
    },

    clearCart: (state) => {
      state.items = [];
      localStorage.removeItem('nexmart_cart');
    },

    toggleCart: (state) => {
      state.isOpen = !state.isOpen;
    },

    openCart: (state) => {
      state.isOpen = true;
    },

    closeCart: (state) => {
      state.isOpen = false;
    },
  },
});

// Selectors
export const selectCartTotal = (state) =>
  state.cart.items.reduce((sum, item) => sum + item.discountPrice * item.quantity, 0);

export const selectCartCount = (state) =>
  state.cart.items.reduce((sum, item) => sum + item.quantity, 0);

export const { addToCart, removeFromCart, updateQuantity, clearCart, toggleCart, openCart, closeCart } =
  cartSlice.actions;

export default cartSlice.reducer;

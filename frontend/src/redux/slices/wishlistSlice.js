import { createSlice } from '@reduxjs/toolkit';
import toast from 'react-hot-toast';

const loadWishlistFromStorage = () => {
  try {
    const saved = localStorage.getItem('nexmart_wishlist');
    return saved ? JSON.parse(saved) : [];
  } catch {
    return [];
  }
};

const wishlistSlice = createSlice({
  name: 'wishlist',
  initialState: {
    items: loadWishlistFromStorage(),
  },
  reducers: {
    toggleWishlist: (state, action) => {
      const product = action.payload;
      const exists = state.items.some((item) => item._id === product._id);

      if (exists) {
        state.items = state.items.filter((item) => item._id !== product._id);
        toast.success('Removed from wishlist');
      } else {
        state.items.push(product);
        toast.success('Added to wishlist ❤️');
      }

      localStorage.setItem('nexmart_wishlist', JSON.stringify(state.items));
    },

    removeFromWishlist: (state, action) => {
      state.items = state.items.filter((item) => item._id !== action.payload);
      localStorage.setItem('nexmart_wishlist', JSON.stringify(state.items));
    },

    clearWishlist: (state) => {
      state.items = [];
      localStorage.removeItem('nexmart_wishlist');
    },
  },
});

export const selectIsWishlisted = (state, productId) =>
  state.wishlist.items.some((item) => item._id === productId);

export const { toggleWishlist, removeFromWishlist, clearWishlist } = wishlistSlice.actions;
export default wishlistSlice.reducer;

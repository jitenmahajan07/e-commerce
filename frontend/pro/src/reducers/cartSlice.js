import { createSlice } from '@reduxjs/toolkit';

const cartSlice = createSlice({
  name: 'cart',
  initialState: {
    items: [],
  },
  reducers: {
    addToCart: (state, action) => {
      const product = action.payload;
      const existingItem = state.items.find(item => item.id === product.id);
      if (existingItem) {
        existingItem.quantity += 1;
      } else {
        state.items.push({ ...product, quantity: 1 });
      }
    },
    removeFromCart: (state, action) => {
      const id = action.payload;
      state.items = state.items.filter(item => item.id !== id);
    },
    clearCart: (state) => {
      state.items = [];
    },
   
updateQuantity: (state, action) => {
    const { id, amount } = action.payload;
    const item = state.items.find(item => item.id === id);
    if (item) {
      item.quantity += amount;
      if (item.quantity <= 0) {
        state.items = state.items.filter(item => item.id !== id); 
      }
    }
  },
  
  },
});

export const { addToCart, removeFromCart, clearCart,updateQuantity } = cartSlice.actions;
export default cartSlice.reducer;

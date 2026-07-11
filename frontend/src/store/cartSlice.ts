import { createSlice } from '@reduxjs/toolkit';

const cartSlice = createSlice({
  name: 'cart',
  initialState: { items: [], total: 0 },
  reducers: {
    addToCart: (state, action) => {
      state.items.push(action.payload);
      state.total += action.payload.price;
    },
    removeFromCart: (state, action) => {
      const item = state.items.find((i: any) => i.id === action.payload);
      if (item) {
        state.total -= item.price;
        state.items = state.items.filter((i: any) => i.id !== action.payload);
      }
    },
  },
});

export default cartSlice.reducer;

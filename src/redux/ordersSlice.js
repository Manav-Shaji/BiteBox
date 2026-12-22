import { createSlice } from "@reduxjs/toolkit";

const ORDERS_STORAGE_KEY = "bitebox-orders";

function loadOrders() {
  try {
    const saved = localStorage.getItem(ORDERS_STORAGE_KEY);
    if (!saved) return [];
    const parsed = JSON.parse(saved);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

const ordersSlice = createSlice({
  name: "orders",
  initialState: loadOrders(),
  reducers: {
    foodOrderPlaced(state, action) {
      state.push(action.payload);
    },
  },
});

export const { foodOrderPlaced } = ordersSlice.actions;
export default ordersSlice.reducer;

import { createSlice } from "@reduxjs/toolkit";

export const ORDER_STATUSES = ["PLACED", "CONFIRMED", "PREPARING", "OUT FOR DELIVERY", "DELIVERED", "CANCELLED"];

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
    foodOrderItemStatusUpdated(state, action) {
      const { orderId, itemId, status, currentUser } = action.payload;
      if (!ORDER_STATUSES.includes(status)) return;
      const order = state.find((order) => order.id === orderId);
      if (!order || !currentUser) return;

      const item = order.items.find((item) => item.id === itemId);
      if (!item) return;

      // An admin may update any dish. A seller may update only their own.
      const isAdmin = currentUser.role === "admin";
      const ownsDish = currentUser.role === "seller" &&
        currentUser.email &&
        item.sellerEmail === currentUser.email;
      if (!isAdmin && !ownsDish) return;

      item.orderStatus = status;
    },
  },
});

export const { foodOrderPlaced, foodOrderItemStatusUpdated } = ordersSlice.actions;
export default ordersSlice.reducer;

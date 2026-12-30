import { configureStore } from "@reduxjs/toolkit";
import themeReducer from "./themeSlice.js";
import userReducer from "./userSlice.js";
import { foods, restoreFoodImage } from "../data/foods.js";
import foodsReducer from "./foodsSlice.js";
import ordersReducer from "./ordersSlice.js";

const USER_STORAGE_KEY = "bitebox-user-state";
const SESSION_STORAGE_KEY = "bitebox-user";

export function loadFromStorage(key, fallback) {
  try {
    return JSON.parse(localStorage.getItem(key)) || fallback;
  } catch {
    return fallback;
  }
}
const savedUserState = loadFromStorage(USER_STORAGE_KEY, {});
const users = (savedUserState.users || []).map((user) => ({
  ...user,
  status: user.status === "Inactive" ? "Inactive" : "Active",
}));
const savedEmail = localStorage.getItem(SESSION_STORAGE_KEY);
const account = users.find((user) => user.email === savedEmail);
const favoritesByUser = savedUserState.favoritesByUser || {};
if (!favoritesByUser.guest) {
  favoritesByUser.guest = loadFromStorage("bitebox-favorites", []);
}
let currentUser = null;
if (account && account.status !== "Inactive") {
  currentUser = {
    name: account.name,
    email: account.email,
    phone: account.phone || "",
    address: account.address || "",
    role: account.role || "user",
    status: account.status || "Active",
  };
}
const initialFoods = loadFromStorage("bitebox-menu", foods).map(restoreFoodImage);
// Older orders did not keep the kitchen owner with the dish.
const savedOrders = loadFromStorage("bitebox-orders", []);
function restoreOrder(order) {
  const items = (order.items || []).map((item) => {
    const currentFood = initialFoods.find((food) => food.id === item.id);
    return {
      ...restoreFoodImage(item),
      sellerEmail: item.sellerEmail ?? currentFood?.sellerEmail ?? "",
      orderStatus: item.orderStatus || "PLACED",
    };
  });

  return { ...order, items };
}

const initialOrders = Array.isArray(savedOrders)
  ? savedOrders.map(restoreOrder)
  : [];

// Each saved data group loads into its own Redux slice.
const store = configureStore({
  reducer: {
    theme: themeReducer,
    user: userReducer,
    foods: foodsReducer,
    orders: ordersReducer,
  },
  preloadedState: { user: { users, currentUser, favoritesByUser }, foods: initialFoods, orders: initialOrders },
});
let currentTheme = store.getState().theme.mode;
document.documentElement.dataset.theme = currentTheme;
// Save only the data that changed after an action.
let previousState = null;

store.subscribe(() => {
  const state = store.getState();
  const { mode } = state.theme;
  if (state.theme !== previousState?.theme) {
    localStorage.setItem("theme", mode);
  }
  if (state.foods !== previousState?.foods) {
    localStorage.setItem("bitebox-menu", JSON.stringify(state.foods));
  }
  if (state.orders !== previousState?.orders) {
    localStorage.setItem("bitebox-orders", JSON.stringify(state.orders));
  }
  if (state.user !== previousState?.user) {
    localStorage.setItem(
      USER_STORAGE_KEY,
      JSON.stringify({
        users: state.user.users,
        favoritesByUser: state.user.favoritesByUser,
      }),
    );
    if (state.user.currentUser) {
      localStorage.setItem(SESSION_STORAGE_KEY, state.user.currentUser.email);
    } else {
      localStorage.removeItem(SESSION_STORAGE_KEY);
    }
  }
  previousState = state;

  if (mode !== currentTheme) {
    currentTheme = mode;
    document.documentElement.dataset.theme = mode;
  }
});

export default store;

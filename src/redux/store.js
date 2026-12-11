import { configureStore } from "@reduxjs/toolkit";
import themeReducer from "./themeSlice.js";
import userReducer from "./userSlice.js";
import { foods } from "../data/foods.js";
import foodsReducer from "./foodsSlice.js";

const USER_STORAGE_KEY = "bitebox-user-state";
const SESSION_STORAGE_KEY = "bitebox-user";

function loadUserState(availableFoods) {
  try {
    const savedState = localStorage.getItem(USER_STORAGE_KEY);
    const parsedState = savedState ? JSON.parse(savedState) : {};
    const users = Array.isArray(parsedState.users)
      ? parsedState.users.filter(
          (user) =>
            user &&
            typeof user.email === "string" &&
            typeof user.password === "string",
        )
      : [];
    const savedEmail = localStorage.getItem(SESSION_STORAGE_KEY);
    const account = users.find((user) => user.email === savedEmail);
    const savedFavoritesByUser =
      parsedState.favoritesByUser &&
      typeof parsedState.favoritesByUser === "object"
        ? parsedState.favoritesByUser
        : {};
    const validFoodIds = new Set(availableFoods.map((food) => food.id));
    const favoritesByUser = Object.fromEntries(
      Object.entries(savedFavoritesByUser)
        .filter(([, favoriteIds]) => Array.isArray(favoriteIds))
        .map(([key, favoriteIds]) => [
          key,
          [...new Set(favoriteIds.filter((id) => validFoodIds.has(id)))],
        ]),
    );

    if (!favoritesByUser.guest) {
      const legacyFavorites = localStorage.getItem("bitebox-favorites");
      const parsedLegacy = legacyFavorites ? JSON.parse(legacyFavorites) : [];
      favoritesByUser.guest = Array.isArray(parsedLegacy)
        ? [...new Set(parsedLegacy.filter((id) => validFoodIds.has(id)))]
        : [];
    }

    return {
      users,
      currentUser: account
        ? {
            name: account.name,
            email: account.email,
            phone: account.phone || "",
            address: account.address || "",
            role: account.role || "user",
          }
        : null,
      favoritesByUser,
    };
  } catch (error) {
    console.error("Could not read BiteBox account data.", error);
    return { users: [], currentUser: null, favoritesByUser: {} };
  }
}

function loadFoods() {
  try {
    const savedFoods = localStorage.getItem("bitebox-menu");
    if (!savedFoods) return foods;
    const parsedFoods = JSON.parse(savedFoods);
    if (!Array.isArray(parsedFoods)) {
      throw new TypeError("Saved BiteBox menu must be a list.");
    }
    return parsedFoods.filter(
      (food) =>
        food &&
        Number.isSafeInteger(food.id) &&
        typeof food.name === "string" &&
        typeof food.category === "string" &&
        Number.isFinite(food.price),
    );
  } catch (error) {
    console.error("Could not read the saved BiteBox menu.", error);
    return foods;
  }
}

const initialFoods = loadFoods();

const store = configureStore({
  reducer: {
    theme: themeReducer,
    user: userReducer,
    foods: foodsReducer,
  },
  preloadedState: {
    user: loadUserState(initialFoods),
    foods: initialFoods,
  },
});

let currentTheme = store.getState().theme.mode;
document.documentElement.dataset.theme = currentTheme;

store.subscribe(() => {
  const { mode } = store.getState().theme;
  try {
    localStorage.setItem("theme", mode);
    localStorage.setItem("bitebox-menu", JSON.stringify(store.getState().foods));
    const userState = store.getState().user;
    localStorage.setItem(
      USER_STORAGE_KEY,
      JSON.stringify({
        users: userState.users,
        favoritesByUser: userState.favoritesByUser,
      }),
    );
    if (userState.currentUser) {
      localStorage.setItem(SESSION_STORAGE_KEY, userState.currentUser.email);
    } else {
      localStorage.removeItem(SESSION_STORAGE_KEY);
    }
  } catch (error) {
    console.error("Could not save BiteBox application state.", error);
  }

  if (mode !== currentTheme) {
    currentTheme = mode;
    document.documentElement.dataset.theme = mode;
  }
});

export default store;

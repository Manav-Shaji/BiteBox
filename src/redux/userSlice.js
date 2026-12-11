import { createSlice } from "@reduxjs/toolkit";

export const DEMO_ADMIN_EMAIL = "admin@bitebox.demo";

function getUserKey(state) {
  return state.currentUser?.email || "guest";
}

const userSlice = createSlice({
  name: "user",
  initialState: {
    users: [],
    currentUser: null,
    favoritesByUser: {},
  },
  reducers: {
    userRegister(state, action) {
      state.users.push({
        ...action.payload,
        role: action.payload.email === DEMO_ADMIN_EMAIL ? "admin" : "user",
      });
    },
    userLogin(state, action) {
      state.currentUser = action.payload;
    },
    userLogout(state) {
      state.currentUser = null;
    },
    favoriteToggled(state, action) {
      const key = getUserKey(state);
      const favorites = state.favoritesByUser[key] || [];
      state.favoritesByUser[key] = favorites.includes(action.payload)
        ? favorites.filter((id) => id !== action.payload)
        : [...favorites, action.payload];
    },
    profileUpdated(state, action) {
      const { name, phone = "", address = "" } = action.payload;
      const email = state.currentUser?.email;
      if (!email) return;

      const user = state.users.find((account) => account.email === email);
      if (!user) return;

      Object.assign(user, { name, phone, address });
      state.currentUser = { ...state.currentUser, name, phone, address };
    },
  },
});

export const {
  userRegister,
  userLogin,
  userLogout,
  favoriteToggled,
  profileUpdated,
} = userSlice.actions;
export default userSlice.reducer;

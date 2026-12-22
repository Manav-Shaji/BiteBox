import { createSlice } from "@reduxjs/toolkit";

export const DEMO_ADMIN_EMAIL = "admin@bitebox.demo";
export const USER_ROLES = ["admin", "seller", "user"];
export const USER_STATUSES = ["Active", "Inactive"];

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
        status: "Active",
      });
    },
    userLogin(state, action) {
      state.currentUser = action.payload;
    },
    userLogout(state) {
      state.currentUser = null;
    },
    changeUserRole(state, action) {
      const { email, role } = action.payload;
      if (!USER_ROLES.includes(role) || email === DEMO_ADMIN_EMAIL) {
        return;
      }
      const account = state.users.find((item) => item.email === email);
      if (!account) {
        return;
      }
      account.role = role;
      if (state.currentUser?.email === email) {
        state.currentUser.role = role;
      }
    },
    changeUserStatus(state, action) {
      const { email, status } = action.payload;
      if (!USER_STATUSES.includes(status) || email === DEMO_ADMIN_EMAIL) {
        return;
      }
      const account = state.users.find((item) => item.email === email);
      if (!account || account.role === "admin") {
        return;
      }
      account.status = status;
      if (state.currentUser?.email === email) {
        if (status === "Inactive") {
          state.currentUser = null;
        } else {
          state.currentUser.status = status;
        }
      }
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
  changeUserRole,
  changeUserStatus,
  favoriteToggled,
  profileUpdated,
} = userSlice.actions;
export default userSlice.reducer;

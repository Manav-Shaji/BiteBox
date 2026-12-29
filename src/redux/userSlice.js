import { createSlice } from "@reduxjs/toolkit";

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
        role: "user",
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
      if (state.currentUser?.role !== "admin" || !USER_ROLES.includes(role)) {
        return;
      }
      const account = state.users.find((item) => item.email === email);
      if (!account || account.role === "admin") {
        return;
      }
      account.role = role;
      if (state.currentUser?.email === email) {
        state.currentUser.role = role;
      }
    },
    changeUserStatus(state, action) {
      const { email, status } = action.payload;
      if (state.currentUser?.role !== "admin" || !USER_STATUSES.includes(status)) {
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
      const foodId = action.payload;
      if (favorites.includes(foodId)) {
        state.favoritesByUser[key] = favorites.filter((id) => id !== foodId);
      } else {
        state.favoritesByUser[key] = [...favorites, foodId];
      }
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

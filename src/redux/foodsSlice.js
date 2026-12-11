import { createSlice } from "@reduxjs/toolkit";
import { foods as starterFoods } from "../data/foods.js";

const foodsSlice = createSlice({
  name: "foods",
  initialState: starterFoods,
  reducers: {
    foodAdded(state, action) {
      const nextId = Math.max(Date.now(), ...state.map((food) => food.id + 1));
      state.push({ ...action.payload, id: nextId });
    },
    foodUpdated(state, action) {
      const index = state.findIndex((food) => food.id === action.payload.id);
      if (index !== -1) state[index] = action.payload;
    },
    foodDeleted(state, action) {
      return state.filter((food) => food.id !== action.payload);
    },
  },
});

export const { foodAdded, foodUpdated, foodDeleted } = foodsSlice.actions;
export default foodsSlice.reducer;

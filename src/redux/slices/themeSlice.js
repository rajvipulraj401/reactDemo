// import { createSlice } from "@reduxjs/toolkit";

// // Step 1:-- Import the createSlice function from @reduxjs/toolkit
// // step2:-- use the createSlice function to create a slice object of the state and reducer function
// // step3:-- reducers  have all the actions that can be performed on the state and the

// // ⭐⭐ REDUX AUTOMATICALLY:
// // 1. State aur Action object ko reducer mein pass kar raha hai
// // 2. Aapko manually kuch pass karne ki zarurat nahi!
// /**
//  * REDUX ACTION OBJECT EXAMPLE:
//  * {
//  *   type: "theme/setThemeColor",
//  *   payload: "red"  // 🎯 Ye aapka color data hai!
//  * }
//  *
//  * REDUX AUTOMATICALLY:
//  * - toggleTheme() -> No payload needed (just flips boolean)
//  * - setThemeColor("red") -> Payload needed (to know which color)
//  */
// // to the reducer function
// const themeSlice = createSlice({
//   name: "theme",
//   initialState: {
//     isDarkMode: false,
//   },
//   reducers: {
//     toggleTheme: (state) => {
//       state.isDarkMode = !state.isDarkMode;
//       //step3:-- Immer allows us to mutate the state directly
//     },
//   },
// });

// export const { toggleTheme } = themeSlice.actions;
// export default themeSlice.reducer;

// ---v2 revsion---

import { createSlice } from "@reduxjs/toolkit";

const themeSlice = createSlice({
  name: "theme",
  initialState: {
    isDarkMode: false,
  },
  reducers: {
    toggleTheme: (state) => {
      state.isDarkMode = !state.isDarkMode;
    },
  },
});

export const { toggleTheme } = themeSlice.actions;
export default themeSlice.reducer;

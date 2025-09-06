import { configureStore } from "@reduxjs/toolkit";
import themeReducer from "./slices/themeSlice";

/*  step 1:-- import the configureStore function from @reduxjs/toolkit
    step 2:-- import the all the slices from the slices folder
    step 3:-- create the store object by using the configureStore function
    step 4:-- pass the all the slices as a reducer to the store
 *  */

const store = configureStore({
  reducer: {
    theme: themeReducer,
  },
});

export default store;

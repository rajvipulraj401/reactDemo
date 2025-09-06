// // PROPS DRILLING VERSION (COMMENTED OUT):
// import React, { useContext } from "react";
// const GrandChild = ({ toggleTheme, isDarkMode }) => {
//   // create a backgroundStyle to add theme color
//   const backgroundStyles = {
//     backgroundColor: isDarkMode ? "black" : "white",
//     color: isDarkMode ? "white" : "black",
//   };

//   return (
//     <>
//       <div className="grandchild-container" style={backgroundStyles}>
//         GrandChild{/*........................---------------  */}
//         <button onClick={(e) => toggleTheme(e)}>click me</button>
//       </div>
//     </>
//   );
// };

// // METHOD 2:--CONTEXT API VERSION (CURRENT):

// // how to consume the context value from the provider using the useContext hook
// //   Logice -- how to consume the context value from the provider
// import React, { useContext } from "react";
// // step 1:-- import the ThemeContext from the ThemeProvider component
// import { ThemeContext } from "../../context/ThemeProvider/ThemeProvider";

// const GrandChild = () => {
//   // create a backgroundStyle to add theme color
//   //   step 2:-- use the useContext hook to consume the context value from the provider

//   const { isDarkMode, HandleThemeToggle } = useContext(ThemeContext);
//   //   Step3 :-- Destructure the context value from the provider

//   const backgroundStyles = {
//     backgroundColor: isDarkMode ? "black" : "white",
//     color: isDarkMode ? "white" : "black",
//   };

//   return (
//     <>
//       <div className="grandchild-container" style={backgroundStyles}>
//         GrandChild{/*........................---------------  */}
//         <button onClick={(e) => HandleThemeToggle(e)}>click me</button>
//       </div>
//     </>
//   );
// };

// export default GrandChild;

// -----------METHOD 3:----------RTK VERSION

/*  step 1:-- import the useSelector and useDispatch from the react-redux library
    step 2:-- import the toggleTheme action from the themeSlice.js file
    step 3:-- use the useSelector hook to get the isDarkMode state from the store
    (this  useSelector hook is used to get the current value of the state from the store)
    step 4:-- use the useDispatch hook to get the toggleTheme action from the themeSlice.js file
    step 5:-- on btn click dispatch the toggleTheme action
    step 6:-- create a backgroundStyle to add theme color
    step 3:-- create the GrandChild component
    step 4:-- return the GrandChild component
    step 5:-- export the GrandChild component
    */

import React from "react";
import { useSelector, useDispatch } from "react-redux";
import { toggleTheme } from "../../redux/slices/themeSlice";

const GrandChild = () => {
  const isDarkMode = useSelector((state) => state.theme.isDarkMode);

  const dispatch = useDispatch();

  const backgroundStyles = {
    backgroundColor: isDarkMode ? "black" : "white",
    color: isDarkMode ? "white" : "black",
  };

  return (
    <>
      <div className="grandchild-container" style={backgroundStyles}>
        GrandChild{/*........................---------------  */}
        <button onClick={() => dispatch(toggleTheme())}>click me</button>
      </div>
    </>
  );
};

export default GrandChild;

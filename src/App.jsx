// // METHOD 1: PROPS DRILLING WAY (COMMENTED OUT):
// import React, { useState } from "react";
// import Parent from "./components/Parent/Parent";
// import "./App.css";

// function App() {
//   const [isDarkMode, setIsDarkMode] = useState(false);

//   const HandleThemeToggle = (e) => setIsDarkMode(!isDarkMode);

//   return (
//     <>
//       {/* <div>Fresh</div> */}
//       <div className="app-container">
//         <Parent
//           toggleTheme={HandleThemeToggle}
//           isDarkMode={isDarkMode}
//         ></Parent>
//       </div>
//     </>
//   );
// }

// // METHOD 2: CONTEXT VERSION (CURRENT):
// import React from "react";
// import Parent from "./components/Parent/Parent";
// import "./App.css";
// import { ThemeProvider } from "./context/ThemeProvider/ThemeProvider";
// function App() {
//   return (
//     <>
//       {/* <div>Fresh</div> */}
//       {/* step 1:-- wrap everything in the ThemeProvider component where all
//        the context logic is present */}
//       <ThemeProvider>
//         <div className="app-container">
//           <Parent></Parent>
//         </div>
//       </ThemeProvider>
//     </>
//   );
// }

// export default App;

// ----METHOD 3:------ RTK VERSION

/* 
  step 1:-- import the store from the store.js file
  step 2:-- import the Provider from the react-redux library
  step 3:-- import the Parent component from the Parent.jsx file
  step 4:-- import the App.css file
  step 5:-- create the App function
  step 6:-- wrap everything in the Provider component and return the Provider component
  step 7:-- export the App function
  */

import React from "react";
import store from "./redux/store";
import { Provider } from "react-redux";
import Parent from "./components/Parent/Parent";
import "./App.css";

function App() {
  return (
    <Provider store={store}>
      <div className="app-container">
        <Parent></Parent>
      </div>
    </Provider>
  );
}

export default App;

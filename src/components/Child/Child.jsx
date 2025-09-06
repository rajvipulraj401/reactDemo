import React from "react";
import GrandChild from "../GrandChild/GrandChild";

// // METHOD 1: PROPS DRILLING WAY (COMMENTED OUT):
// const Child = ({ toggleTheme, isDarkMode }) => {
//   return (
//     <>
//       <div className="child-container">
//         Child{/*........................---------------  */}
//         <GrandChild
//           toggleTheme={toggleTheme}
//           isDarkMode={isDarkMode}
//         ></GrandChild>
//       </div>
//     </>
//   );
// };

// // METHOD 2: CONTEXT VERSION (COMMENTED OUT):
// const Child = () => {
//   return (
//     <>
//       <div className="child-container">
//         Child{/*........................---------------  */}
//         <GrandChild></GrandChild>
//       </div>
//     </>
//   );
// };

// -----------METHOD 3:----------RTK VERSION

/*  step 1:-- import the GrandChild component from the GrandChild.jsx file
    step 2:-- create the Child component
    step 3:-- return the Child component with GrandChild component
    step 4:-- export the Child component
    */

const Child = () => {
  return (
    <>
      <div className="child-container">
        Child{/*........................---------------  */}
        <GrandChild></GrandChild>
      </div>
    </>
  );
};

export default Child;

import React from "react";
import Child from "../Child/Child";

// // METHOD 1: PROPS DRILLING WAY (COMMENTED OUT):
// const Parent = ({ toggleTheme, isDarkMode }) => {
//   return (
//     <>
//       <div className="parent-container">
//         Parent {/*........................---------------  */}
//         <Child toggleTheme={toggleTheme} isDarkMode={isDarkMode}></Child>
//       </div>
//     </>
//   );
// };

// // METHOD 2: CONTEXT VERSION (COMMENTED OUT):
// const Parent = () => {
//   return (
//     <>
//       <div className="parent-container">
//         Parent {/*........................---------------  */}
//         <Child></Child>
//       </div>
//     </>
//   );
// };

// -----------METHOD 3:----------RTK VERSION

/*  step 1:-- import the Child component from the Child.jsx file
    step 2:-- create the Parent component
    step 3:-- return the Parent component with Child component
    step 4:-- export the Parent component
    */

const Parent = () => {
  return (
    <>
      <div className="parent-container">
        Parent {/*........................---------------  */}
        <Child></Child>
      </div>
    </>
  );
};

export default Parent;

import React from "react";
// step 1:-- import the createContext
import { createContext, useState } from "react";

//step 2:-- create the context object by using createContex function
export const ThemeContext = createContext({
  isDarkMode: false,
  HandleThemeToggle: () => {},
});

//step 3:-- give some default value to the context object

export const ThemeProvider = ({ children }) => {
  const [isDarkMode, setIsDarkMode] = useState(false);

  const HandleThemeToggle = () => setIsDarkMode(!isDarkMode);

  //   step 4:-- create the value object to pass as a value to the provider
  // step 5----Context value (simple object to provide as a value for the provider))
  const value = {
    isDarkMode, // A state
    HandleThemeToggle,
    // And a Toggle function (which we wanted to pass as a props
    // and hence we are providing it as value)
  };

  return (
    <>
      {/* <div>ThemeProvider</div> */}
      {/* <ThemeContext.Provider value={value}>{children}</ThemeContext.Provider> */}
      <ThemeContext.Provider value={value}>{children}</ThemeContext.Provider>
    </>
  );
};

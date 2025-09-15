import { createContext, useContext, useState, useEffect } from "react";
const AppContext = createContext();

const getintialDarkMod = () => {
  const preperDarkmod = window.matchMedia(
    "(prepers-color-scheme:dark)"
  ).matches;
  console.log(preperDarkmod);
  return preperDarkmod;
};
export const AppProvider = ({ children }) => {
  const [isDarkThem, setIsdarkThem] = useState(getintialDarkMod());
  const [searchTerm, setsearchTerm] = useState("cat");

  const tooglDarkThem = () => {
    const newDarkThem = !isDarkThem;
    setIsdarkThem(newDarkThem);
    console.log(typeof localStorage.setItem("darkmod", newDarkThem));
  };

  useEffect(() => {
    document.body.classList.toggle("dark-Theme", isDarkThem);
  }, [isDarkThem]);
  return (
    <AppContext.Provider
      value={{ isDarkThem, tooglDarkThem, searchTerm, setsearchTerm }}
    >
      {children}
    </AppContext.Provider>
  );
};

export const useGlobalContext = () => useContext(AppContext);

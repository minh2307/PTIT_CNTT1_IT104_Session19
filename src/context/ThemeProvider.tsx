import { useState, useEffect } from "react";
import { Content } from "../component/Content";
import { Header } from "../component/Header";
import { ThemeContext } from "./ThemeContext";

export const ThemeProvider = () => {
  const [theme, setTheme] = useState("light");

  useEffect(() => {
    document.body.className = theme;
  }, [theme]);

  const toggleTheme = () => setTheme(theme === "light" ? "dark" : "light");

  return (
    <ThemeContext.Provider value={{ theme, toggleTheme }}>
      <Header />
      <Content />
    </ThemeContext.Provider>
  );
};

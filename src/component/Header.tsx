import { useContext, useEffect } from "react";
import { ThemeContext } from "../context/ThemeContext";

export const Header = () => {
  const theme = useContext(ThemeContext);

  const handleToggleTheme = () => {
    theme?.toggleTheme();
  };

  useEffect(() => {
    console.log(theme);
  }, [theme]);

  return (
    <div>
      <div>My Themed App</div>
      <button onClick={handleToggleTheme}>Toggle Theme</button>
    </div>
  );
};

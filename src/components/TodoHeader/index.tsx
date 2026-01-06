import { themeConfig } from "../../contexts/theme";
import { ThemeContext } from "../../contexts/ThemeContext";
import { useContext } from "react";

const TodoHeader = () => {
  const { theme, toggleTheme } = useContext(ThemeContext);

  return (
    <header className="flex justify-between mb-6 pt-20">
      <h1 className="text-white text-4xl sm-text-[2.5rem] font-bold tracking-[1rem]">
        TODO
      </h1>

      <button onClick={toggleTheme} className="cursor-pointer">
        <img className="w-8 h-8" src={`${themeConfig[theme].icon}`} alt="alternador de tema" />
      </button>
    </header>
  );
};

export default TodoHeader;

import { useContext } from "react";
import { ThemeContext } from "./ThemeContext";

function ThemeButton() {
    const context = useContext(ThemeContext);

    if (!context) {
        throw new Error("ThemeButton must be used within ThemeProvider");
    }

    const { theme, toggleTheme } = context;

    return (
        <div className={`container min-h-screen min-w-screen flex items-center justify-center ${theme === "dark" ? "bg-black" : "bg-white"}`} >
            <button onClick={toggleTheme}>
                Tema actual: {theme}
            </button>
        </div>
    );
}

export default ThemeButton;
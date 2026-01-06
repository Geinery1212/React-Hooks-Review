import { useState } from "react";
import { ThemeContext, type Theme } from "./ThemeContext";

type Props = {
    children: React.ReactNode;
};

export function ThemeProvider({ children }: Props) {
    const [theme, setTheme] = useState<Theme>("light");

    const toggleTheme = () => {
        setTheme(prev => (prev === "light" ? "dark" : "light"));
    };

    return (
        <ThemeContext.Provider value={{ theme, toggleTheme }}>
            {children}
        </ThemeContext.Provider>
    );
}
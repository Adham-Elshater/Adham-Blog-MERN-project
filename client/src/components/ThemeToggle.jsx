import { useContext } from "react";
import { ThemeContext } from "../context/ThemeContext";

export default function ThemeToggle() {
  const { theme, toggleTheme } = useContext(ThemeContext);

  return (
    <button 
      onClick={toggleTheme}
      style={{
        position: "fixed",
        top: "20px",
        right: "20px",
        width: "40px",
        height: "40px",
        background: theme === "light" ? "#222" : "#fff",
        color: theme === "light" ? "#fff" : "#222",
        border: "none",
        borderRadius: "50%",   // دائري
        cursor: "pointer",
        fontWeight: "bold",
        zIndex: 9999,
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        fontSize: "18px"
      }}
    >
      {theme === "light" ? "🌙" : "☀️"}
    </button>
  );
}

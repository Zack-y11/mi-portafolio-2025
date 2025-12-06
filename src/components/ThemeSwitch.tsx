import { useState, useEffect } from "react";
import { Moon, Sun } from "lucide-react";

type ThemeVariant = "orange" | "blue" | "red" | "green" | "cyber" | "pink";

const ThemeSwitch = () => {
  const [isDark, setIsDark] = useState(() => {
    if (typeof window !== "undefined") {
      const stored = localStorage.getItem("theme");
      if (stored) return stored === "dark";
      return window.matchMedia("(prefers-color-scheme: dark)").matches;
    }
    return false;
  });

  const [themeVariant, setThemeVariant] = useState<ThemeVariant>(() => {
    if (typeof window !== "undefined") {
      return (localStorage.getItem("data-theme") as ThemeVariant) || "orange";
    }
    return "orange";
  });

  useEffect(() => {
    const root = document.documentElement;
    const body = document.body;
    
    if (isDark) {
      root.classList.add("dark");
      body.classList.add("dark");
    } else {
      root.classList.remove("dark");
      body.classList.remove("dark");
    }
    localStorage.setItem("theme", isDark ? "dark" : "light");
  }, [isDark]);

  useEffect(() => {
    document.body.setAttribute("data-theme", themeVariant);
    localStorage.setItem("data-theme", themeVariant);
  }, [themeVariant]);

  const toggleDark = () => {
    // Simple toggle without complex view transitions for better React performance
    setIsDark(!isDark);
  };

  return (
    <div className="inline-flex items-center gap-2 print:hidden">
      <button
        onClick={toggleDark}
        className="cursor-pointer p-2 rounded-md hover:bg-skin-button-muted transition-colors"
        aria-label="Toggle dark mode"
      >
        <div className="flex items-center gap-1 text-sm font-medium leading-6 text-skin-base transition-transform ease-in-out hover:rotate-45">
          {isDark ? (
            <Moon className="w-5 h-5" />
          ) : (
            <Sun className="w-5 h-5" />
          )}
        </div>
      </button>
      <select
        value={themeVariant}
        onChange={(e) => setThemeVariant(e.target.value as ThemeVariant)}
        className="block w-full rounded-md border-0 bg-skin-fill py-1.5 pl-3 pr-10 text-skin-base ring-1 ring-inset ring-skin-muted focus:ring-2 focus:ring-skin-hue sm:text-sm sm:leading-6 cursor-pointer"
        style={{ colorScheme: isDark ? 'dark' : 'light' }}
      >
        <option value="orange">Orange</option>
        <option value="red">Red</option>
        <option value="pink">Pink</option>
        <option value="cyber">Cyberpunk</option>
        <option value="green">Green</option>
        <option value="blue">Blue</option>
      </select>
    </div>
  );
};

export default ThemeSwitch;

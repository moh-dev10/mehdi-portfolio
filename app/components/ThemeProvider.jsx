"use client";

import { createContext, useContext, useSyncExternalStore } from "react";

const ThemeContext = createContext({
  theme: "light",
  mounted: false,
  toggleTheme: () => {},
  setTheme: () => {},
});

const emptySubscribe = () => () => {};

function subscribeToTheme(callback) {
  const observer = new MutationObserver(callback);
  observer.observe(document.documentElement, {
    attributes: true,
    attributeFilter: ["class"],
  });

  const handleStorage = (e) => {
    if (e.key === "mehdi-theme") {
      if (e.newValue === "dark") {
        document.documentElement.classList.add("dark");
      } else if (e.newValue === "light") {
        document.documentElement.classList.remove("dark");
      }
      callback();
    }
  };

  window.addEventListener("storage", handleStorage);
  return () => {
    observer.disconnect();
    window.removeEventListener("storage", handleStorage);
  };
}

function getThemeSnapshot() {
  return document.documentElement.classList.contains("dark") ? "dark" : "light";
}

function getThemeServerSnapshot() {
  return "light";
}

export function ThemeProvider({ children }) {
  const mounted = useSyncExternalStore(emptySubscribe, () => true, () => false);
  const theme = useSyncExternalStore(
    subscribeToTheme,
    getThemeSnapshot,
    getThemeServerSnapshot
  );

  const applyTheme = (nextTheme) => {
    const root = document.documentElement;
    if (nextTheme === "dark") {
      root.classList.add("dark");
    } else {
      root.classList.remove("dark");
    }
    try {
      localStorage.setItem("mehdi-theme", nextTheme);
    } catch {
      // Ignore storage failures in restricted contexts
    }
  };

  const toggleTheme = () => {
    applyTheme(theme === "dark" ? "light" : "dark");
  };

  return (
    <ThemeContext.Provider value={{ theme, mounted, toggleTheme, setTheme: applyTheme }}>
      {children}
    </ThemeContext.Provider>
  );
}

export function useTheme() {
  return useContext(ThemeContext);
}

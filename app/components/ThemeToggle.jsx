"use client";

import { Moon, Sun } from "lucide-react";
import { useTheme } from "./ThemeProvider";

export default function ThemeToggle({ className = "" }) {
  const { theme, mounted, toggleTheme } = useTheme();
  const isDark = theme === "dark";

  return (
    <button
      type="button"
      onClick={toggleTheme}
      aria-label={mounted ? (isDark ? "Switch to light theme" : "Switch to dark theme") : "Toggle theme"}
      title={mounted ? (isDark ? "Switch to light theme" : "Switch to dark theme") : "Toggle theme"}
      className={`inline-flex h-9 items-center gap-2 rounded-[2px] border border-border bg-surface px-2.5 text-xs font-medium text-foreground transition-colors duration-150 hover:border-border-strong hover:bg-background-soft focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent whitespace-nowrap shrink-0 cursor-pointer ${className}`}
    >
      {mounted ? (
        isDark ? (
          <>
            <Sun size={14} className="text-accent" aria-hidden="true" />
            <span className="hidden sm:inline">Light</span>
          </>
        ) : (
          <>
            <Moon size={14} className="text-accent" aria-hidden="true" />
            <span className="hidden sm:inline">Dark</span>
          </>
        )
      ) : (
        <span className="inline-block size-3.5" aria-hidden="true" />
      )}
    </button>
  );
}

"use client";

import { ReactNode, useEffect, useState } from "react";

interface ThemeProviderProps {
  children: ReactNode;
  attribute?: "class" | "data-theme";
  defaultTheme?: "light" | "dark" | "system";
  enableSystem?: boolean;
}

function applyThemeClass(theme: string) {
  const root = document.documentElement;
  if (theme === "dark") {
    root.classList.add("dark");
  } else {
    root.classList.remove("dark");
  }
}

export function ThemeProvider({
  children,
  defaultTheme = "system",
  enableSystem = true,
}: ThemeProviderProps) {
  const [mounted, setMounted] = useState(false);
  const [theme, setTheme] = useState<"light" | "dark" | "system">(defaultTheme);

  useEffect(() => {
    setMounted(true);
    const stored = localStorage.getItem("theme");
    if (stored === "light" || stored === "dark" || stored === "system") {
      setTheme(stored);
      applyThemeClass(stored);
    } else if (defaultTheme !== "system") {
      applyThemeClass(defaultTheme);
    } else if (enableSystem) {
      const isDark = window.matchMedia("(prefers-color-scheme: dark)").matches;
      applyThemeClass(isDark ? "dark" : "light");
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const toggleTheme = () => {
    const newTheme: "light" | "dark" = theme === "dark" ? "light" : "dark";
    setTheme(newTheme);
    localStorage.setItem("theme", newTheme);
    applyThemeClass(newTheme);
  };

  if (!mounted) return <>{children}</>;

  return (
    <div data-theme={theme} onClick={(e) => {
      if ((e.target as HTMLElement).dataset.themeToggle === "true") {
        toggleTheme();
      }
    }}>
      {children}
    </div>
  );
}

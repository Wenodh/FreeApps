"use client";

import { useEffect, useRef, useState } from "react";

type Theme = "light" | "dark" | "system";

export function ThemeToggle() {
  const [theme, setTheme] = useState<Theme>("system");
  const [isDark, setIsDark] = useState(false);
  const themeRef = useRef<Theme>("system");

  useEffect(() => {
    let stored: string | null = null;
    try {
      stored = window.localStorage.getItem("freeapps-theme");
    } catch {
      // Theme selection still works for this session when storage is unavailable.
    }
    const initialTheme: Theme =
      stored === "light" || stored === "dark" ? stored : "system";
    const media = window.matchMedia("(prefers-color-scheme: dark)");

    setTheme(initialTheme);
    themeRef.current = initialTheme;

    const applyTheme = () => {
      const dark = themeRef.current === "system" ? media.matches : themeRef.current === "dark";
      setIsDark(dark);
      document.documentElement.dataset.theme = dark ? "dark" : "light";
    };

    applyTheme();
    media.addEventListener("change", applyTheme);

    return () => media.removeEventListener("change", applyTheme);
  }, []);

  function toggleTheme() {
    const nextTheme: Theme = isDark ? "light" : "dark";
    themeRef.current = nextTheme;
    setTheme(nextTheme);
    setIsDark(nextTheme === "dark");
    document.documentElement.dataset.theme = nextTheme;
    try {
      window.localStorage.setItem("freeapps-theme", nextTheme);
    } catch {
      // Keep the selected theme active for this session when storage is unavailable.
    }
  }

  return (
    <button
      aria-label={isDark ? "Switch to light theme" : "Switch to dark theme"}
      aria-pressed={isDark}
      className="theme-toggle"
      onClick={toggleTheme}
      title={`Theme: ${theme}. Activate to switch.`}
      type="button"
    >
      {isDark ? (
        <svg aria-hidden="true" viewBox="0 0 24 24" fill="none">
          <circle cx="12" cy="12" r="4" stroke="currentColor" strokeWidth="1.7" />
          <path d="M12 2v2m0 16v2M4.93 4.93l1.42 1.42m11.3 11.3 1.42 1.42M2 12h2m16 0h2M4.93 19.07l1.42-1.42m11.3-11.3 1.42-1.42" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" />
        </svg>
      ) : (
        <svg aria-hidden="true" viewBox="0 0 24 24" fill="none">
          <path d="M20.2 15.2A8.5 8.5 0 0 1 8.8 3.8 8.5 8.5 0 1 0 20.2 15.2Z" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      )}
    </button>
  );
}

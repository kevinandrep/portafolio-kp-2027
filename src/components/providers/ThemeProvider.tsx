"use client";
import { createContext, useContext, useEffect, useMemo, useSyncExternalStore } from "react";
type Theme = "light" | "dark";
type ThemeContextValue = { theme: Theme; toggleTheme: () => void };
const ThemeContext = createContext<ThemeContextValue | undefined>(undefined);
const themeEvent = "portfolio-theme-change";
let sessionTheme: Theme | undefined;
function getTheme(): Theme {
  if (sessionTheme) return sessionTheme;
  try {
    const saved = localStorage.getItem("theme");
    if (saved === "light" || saved === "dark") return saved;
  } catch { /* Storage can be unavailable in private browsing. */ }
  return window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light";
}
function subscribe(callback: () => void) {
  const media = window.matchMedia("(prefers-color-scheme: dark)");
  const onStorage = () => { sessionTheme = undefined; callback(); };
  window.addEventListener(themeEvent, callback);
  window.addEventListener("storage", onStorage);
  media.addEventListener("change", callback);
  return () => {
    window.removeEventListener(themeEvent, callback);
    window.removeEventListener("storage", onStorage);
    media.removeEventListener("change", callback);
  };
}
function toggleTheme() {
  sessionTheme = getTheme() === "dark" ? "light" : "dark";
  document.documentElement.dataset.theme = sessionTheme;
  try { localStorage.setItem("theme", sessionTheme); } catch { /* Keep the session preference in memory. */ }
  window.dispatchEvent(new Event(themeEvent));
}
export function ThemeProvider({ children }: { children: React.ReactNode }) {
  const theme = useSyncExternalStore(subscribe, getTheme, () => "light" as const);
  useEffect(() => { document.documentElement.dataset.theme = theme; }, [theme]);
  const value = useMemo(() => ({ theme, toggleTheme }), [theme]);
  return <ThemeContext.Provider value={value}>{children}</ThemeContext.Provider>;
}
export function useTheme() {
  const value = useContext(ThemeContext);
  if (!value) throw new Error("useTheme must be used within ThemeProvider");
  return value;
}

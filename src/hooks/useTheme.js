import { useEffect, useState } from "react";

const KEY = "theme";
const COLORS = { light: "#F5F3EC", dark: "#0F1714" };

const stored = () => {
  try { return localStorage.getItem(KEY); } catch { return null; }
};

// index.html sets data-theme before the first paint; read it here so React matches.
const initial = () =>
  typeof document !== "undefined" && document.documentElement.dataset.theme === "dark" ? "dark" : "light";

/** Light / dark theme: follows the device setting until the visitor picks one. */
export default function useTheme() {
  const [theme, setTheme] = useState(initial);

  useEffect(() => {
    document.documentElement.dataset.theme = theme;
    document.querySelector('meta[name="theme-color"]')?.setAttribute("content", COLORS[theme]);
  }, [theme]);

  useEffect(() => {
    const mq = window.matchMedia?.("(prefers-color-scheme: dark)");
    if (!mq) return;
    const onChange = (e) => { if (!stored()) setTheme(e.matches ? "dark" : "light"); };
    mq.addEventListener?.("change", onChange);
    return () => mq.removeEventListener?.("change", onChange);
  }, []);

  useEffect(() => {
    const onSync = (e) => setTheme(e.detail);
    window.addEventListener("themechange", onSync);
    return () => window.removeEventListener("themechange", onSync);
  }, []);

  const toggle = () => {
    const next = theme === "dark" ? "light" : "dark";
    setTheme(next);
    window.dispatchEvent(new CustomEvent("themechange", { detail: next }));
    try { localStorage.setItem(KEY, next); } catch { /* storage may be blocked */ }
  };

  return [theme, toggle];
}
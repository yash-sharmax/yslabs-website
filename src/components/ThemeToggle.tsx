"use client";

import { useCallback, useEffect, useState } from "react";
import { Moon, Sun } from "lucide-react";

export const THEME_KEY = "yslabs-theme";
const EVENT = "yslabs-theme-change";

/* Shared light/dark state for all three UI variants.
   The initial theme is set before paint by the inline script in
   layout.tsx (stored choice, else variant default: backup = dark,
   main/innovate = light). Toggling persists to localStorage. */
export function useTheme() {
  const [dark, setDark] = useState(false);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    const sync = () =>
      setDark(document.documentElement.dataset.theme === "dark");
    sync();
    setMounted(true);
    window.addEventListener(EVENT, sync);
    return () => window.removeEventListener(EVENT, sync);
  }, []);

  const toggle = useCallback(() => {
    const next =
      document.documentElement.dataset.theme === "dark" ? "light" : "dark";
    document.documentElement.dataset.theme = next;
    document.documentElement.classList.toggle("dark", next === "dark");
    try {
      localStorage.setItem(THEME_KEY, next);
    } catch {
      /* private mode — theme still applies for this visit */
    }
    window.dispatchEvent(new Event(EVENT));
  }, []);

  return { dark, mounted, toggle };
}

export default function ThemeToggle({
  className = "",
}: {
  className?: string;
}) {
  const { dark, mounted, toggle } = useTheme();
  return (
    <button
      type="button"
      onClick={toggle}
      aria-label={dark ? "Switch to light mode" : "Switch to dark mode"}
      title={dark ? "Light mode" : "Dark mode"}
      className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-full border transition hover:scale-105 ${className}`}
    >
      {mounted && dark ? <Sun size={18} /> : <Moon size={18} />}
    </button>
  );
}

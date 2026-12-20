"use client";
import { Moon, Sun } from "lucide-react";
import { useEffect, useState } from "react";

export default function ThemeToggle() {
  const [theme, setTheme] = useState("dark");
  useEffect(() => setTheme(document.documentElement.dataset.theme ?? "dark"), []);
  const toggle = () => {
    const next = theme === "light" ? "dark" : "light";
    document.documentElement.dataset.theme = next;
    try { localStorage.setItem("theme", next); } catch {}
    setTheme(next);
  };
  return (
    <button onClick={toggle} aria-label="Switch colour theme" className="grid h-10 w-10 place-items-center rounded-lg border border-line">
      {theme === "light" ? <Moon size={18} /> : <Sun size={18} />}
    </button>
  );
}

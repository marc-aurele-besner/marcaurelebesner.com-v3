"use client";

import { useTheme } from "next-themes";
import { useEffect, useState } from "react";
import { FiMoon, FiSun, FiMonitor } from "react-icons/fi";
import { trackThemeChange } from "@/utils/analytics";

export default function ThemeToggle() {
  const { theme, setTheme } = useTheme();
  const [mounted, setMounted] = useState(false);

  useEffect(() => setMounted(true), []);

  if (!mounted) return null;

  // Highlight the stored preference, not the resolved theme, so exactly one segment is active.
  const selected = theme ?? "system";
  const segment = (value: string) =>
    `p-1.5 rounded-md transition-[background-color,color,transform] duration-200 hover:bg-black/10 dark:hover:bg-white/15 hover:text-slate-900 dark:hover:text-white hover:-translate-y-px active:translate-y-0 ${
      selected === value
        ? "bg-black/5 dark:bg-white/10 text-slate-900 dark:text-white"
        : "text-slate-600 dark:text-grayTone"
    }`;

  return (
    <div className="inline-flex items-center gap-1 rounded-md border border-black/10 dark:border-white/10 bg-white/60 dark:bg-white/5 backdrop-blur px-1 py-1">
      <button
        type="button"
        onClick={() => {
          setTheme("light");
          trackThemeChange("light");
        }}
        aria-label="Switch to light theme"
        aria-pressed={selected === "light"}
        className={segment("light")}
      >
        <FiSun size={16} />
      </button>
      <button
        type="button"
        onClick={() => {
          setTheme("dark");
          trackThemeChange("dark");
        }}
        aria-label="Switch to dark theme"
        aria-pressed={selected === "dark"}
        className={segment("dark")}
      >
        <FiMoon size={16} />
      </button>
      <button
        type="button"
        onClick={() => {
          setTheme("system");
          trackThemeChange("system");
        }}
        aria-label="Use system theme"
        aria-pressed={selected === "system"}
        className={segment("system")}
      >
        <FiMonitor size={16} />
      </button>
    </div>
  );
}
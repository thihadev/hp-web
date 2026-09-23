"use client";

import { useTheme } from "./theme-provider";

export function ThemeToggle() {
  const { theme, toggle } = useTheme();
  const isDark = theme === "dark";

  return (
    <button
      onClick={toggle}
      aria-label={isDark ? "Switch to light mode" : "Switch to dark mode"}
      title={isDark ? "Light mode" : "Dark mode"}
      className="grid h-10 w-10 shrink-0 place-items-center rounded-full border border-ink/10 bg-ink/5 text-ink/80 transition-all hover:scale-105 hover:border-[#E91E8C]/60 hover:text-[#E91E8C] active:scale-95"
    >
      <i className={`ti ${isDark ? "ti-sun" : "ti-moon"} text-lg`} />
    </button>
  );
}

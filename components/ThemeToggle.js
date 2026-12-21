"use client";

import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Icon } from "./Icons";

// Dark / Light mode toggle button.
// Saves the user's choice in the browser so it stays after refreshing.
export default function ThemeToggle() {
  const [isDark, setIsDark] = useState(false);
  const [mounted, setMounted] = useState(false);

  // Sync button icon with the current theme once the page loads
  useEffect(() => {
    setMounted(true);
    setIsDark(document.documentElement.classList.contains("dark"));
  }, []);

  function toggleTheme() {
    const nextDark = !isDark;
    setIsDark(nextDark);
    document.documentElement.classList.toggle("dark", nextDark);
    localStorage.setItem("theme", nextDark ? "dark" : "light");
  }

  return (
    <button
      type="button"
      onClick={toggleTheme}
      aria-label={isDark ? "Switch to light mode" : "Switch to dark mode"}
      title={isDark ? "Switch to light mode" : "Switch to dark mode"}
      className="glow-btn relative flex h-10 w-10 items-center justify-center rounded-full border border-border bg-surface text-text shadow-sm backdrop-blur hover:border-secondary hover:text-secondary dark:hover:border-primary dark:hover:text-primary cursor-pointer"
    >
      {mounted ? (
        <AnimatePresence mode="wait" initial={false}>
          <motion.span
            key={isDark ? "dark" : "light"}
            initial={{ rotate: -60, opacity: 0, scale: 0.7 }}
            animate={{ rotate: 0, opacity: 1, scale: 1 }}
            exit={{ rotate: 60, opacity: 0, scale: 0.7 }}
            transition={{ duration: 0.2 }}
            className="flex items-center justify-center"
          >
            <Icon name={isDark ? "sun" : "moon"} className="h-[18px] w-[18px]" />
          </motion.span>
        </AnimatePresence>
      ) : (
        <Icon name="moon" className="h-[18px] w-[18px] opacity-60" />
      )}
    </button>
  );
}

"use client";

import * as React from "react";
import { useTheme } from "next-themes";
import { motion, AnimatePresence } from "framer-motion";
import { Moon, Sun } from "lucide-react";

export function ThemeToggle() {
  const { theme, setTheme } = useTheme();
  const [mounted, setMounted] = React.useState(false);

  React.useEffect(() => {
    setMounted(true);
  }, []);

  const toggleTheme = (e: React.MouseEvent) => {
    const isDark = theme === "dark";
    const nextTheme = isDark ? "light" : "dark";
    const doc = document as Document & { startViewTransition?: (callback: () => void) => { ready: Promise<void> } };

    if (!doc.startViewTransition) {
      setTheme(nextTheme);
      return;
    }

    // Get click position for the circular reveal (Light to Dark)
    const x = e.clientX;
    const y = e.clientY;
    const endRadius = Math.hypot(
      Math.max(x, window.innerWidth - x),
      Math.max(y, window.innerHeight - y)
    );

    const transition = doc.startViewTransition(() => {
      // Small flush sync might be needed in some React setups, but NextThemes updates state
      setTheme(nextTheme);
    });

    transition.ready.then(() => {
      // Two highly unique animations depending on the theme direction
      if (!isDark) {
        // Light to Dark: Expands like a dark ink drop from the button the user clicked
        document.documentElement.animate(
          {
            clipPath: [
              `circle(0px at ${x}px ${y}px)`,
              `circle(${endRadius}px at ${x}px ${y}px)`,
            ],
          },
          {
            duration: 500,
            easing: "ease-in-out",
            pseudoElement: "::view-transition-new(root)",
          }
        );
      } else {
        // Dark to Light: Geometric slice wipe from top right to bottom left
        document.documentElement.animate(
          {
            clipPath: [
              `polygon(100% -20%, 100% -20%, 100% -20%, 100% -20%)`,
              `polygon(100% -20%, -20% 100%, -20% 100%, -20% 100%)`, // start point
              `polygon(100% -20%, 120% 0%, 0% 120%, -20% 100%)`, // mid path
              `polygon(120% -20%, 120% 120%, -20% 120%, -20% -20%)` // full screen
            ],
          },
          {
            duration: 500,
            easing: "ease-in-out",
            pseudoElement: "::view-transition-new(root)",
          }
        );
      }
    });
  };

  if (!mounted) {
    return (
      <button className="relative inline-flex items-center justify-center rounded-md text-sm font-medium transition-colors hover:bg-accent hover:text-accent-foreground h-9 w-9">
        <Moon className="h-4 w-4" />
      </button>
    );
  }

  return (
    <button
      onClick={toggleTheme}
      className="relative inline-flex items-center justify-center rounded-md text-sm font-medium transition-colors hover:bg-accent hover:text-accent-foreground h-9 w-9 overflow-hidden group"
    >
      <AnimatePresence mode="wait" initial={false}>
        {theme === "dark" ? (
          <motion.div
            key="sun"
            initial={{ opacity: 0, rotate: -180, scale: 0.2 }}
            animate={{ opacity: 1, rotate: 0, scale: 1 }}
            exit={{ opacity: 0, rotate: 180, scale: 0.2 }}
            transition={{ duration: 0.4, type: "spring", stiffness: 200, damping: 12 }}
            className="absolute text-yellow-400 group-hover:text-yellow-300 transition-colors"
          >
            <Sun className="h-5 w-5" />
          </motion.div>
        ) : (
          <motion.div
            key="moon"
            initial={{ opacity: 0, y: -30, rotate: 90 }}
            animate={{ opacity: 1, y: 0, rotate: 0 }}
            exit={{ opacity: 0, y: 30, rotate: -90 }}
            transition={{ duration: 0.4, type: "spring", stiffness: 200, damping: 12 }}
            className="absolute text-slate-800 group-hover:text-slate-900 transition-colors"
          >
            <Moon className="h-4 w-4" />
          </motion.div>
        )}
      </AnimatePresence>
      <span className="sr-only">Toggle theme</span>
    </button>
  );
}

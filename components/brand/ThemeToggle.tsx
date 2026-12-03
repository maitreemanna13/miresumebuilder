"use client";

import { useEffect } from "react";
import { Moon, Sun } from "lucide-react";

const STORAGE_KEY = "theme";

function apply(dark: boolean) {
  document.documentElement.classList.toggle("dark", dark);
}

/**
 * Sun/moon switch. The theme is applied before paint by the script in the
 * root layout; this only changes and remembers it. Until the user picks
 * one, the site follows the operating system setting, live.
 *
 * Both icons are rendered and CSS shows the right one, so the server HTML
 * never disagrees with the client about which theme is active.
 */
export function ThemeToggle({ className = "" }: { className?: string }) {
  useEffect(() => {
    const media = window.matchMedia("(prefers-color-scheme: dark)");
    const onChange = (e: MediaQueryListEvent) => {
      if (!localStorage.getItem(STORAGE_KEY)) apply(e.matches);
    };
    media.addEventListener("change", onChange);
    return () => media.removeEventListener("change", onChange);
  }, []);

  function toggle() {
    const dark = !document.documentElement.classList.contains("dark");
    apply(dark);
    try {
      localStorage.setItem(STORAGE_KEY, dark ? "dark" : "light");
    } catch {
      // Private mode etc.: the switch still works for this page view.
    }
  }

  return (
    <button
      type="button"
      onClick={toggle}
      aria-label="Switch between light and dark theme"
      title="Switch theme"
      className={`inline-flex h-9 w-9 items-center justify-center rounded-md text-muted transition-colors hover:bg-hover hover:text-ink ${className}`}
    >
      <Sun aria-hidden className="h-[18px] w-[18px] dark:hidden" strokeWidth={1.75} />
      <Moon aria-hidden className="hidden h-[18px] w-[18px] dark:block" strokeWidth={1.75} />
    </button>
  );
}

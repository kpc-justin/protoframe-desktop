import React, { useContext, useState, useEffect } from "react";
import { DesktopContext } from "@/context/PFDesktopContext";

export type Theme = "light" | "dark" | "system";

// Hook for managing theme-related settings
export function useTheme() {
  const context = useContext(DesktopContext);
  if (context === undefined) {
    throw new Error("useTheme must be used within a DesktopProvider");
  }

  // Track user preference (system/light/dark) and actual applied theme
  const [userPreference, setUserPreference] = useState<Theme>(() => {
    // Try to get user preference from localStorage, fallback to "system"
    if (typeof window !== "undefined") {
      const saved = localStorage.getItem("userThemePreference");
      return (saved as Theme) || "system";
    }
    return "system";
  });

  // Get the actual resolved theme (light or dark)
  const getResolvedTheme = (preference: Theme): "light" | "dark" => {
    if (preference === "system") {
      const mediaQuery = window.matchMedia("(prefers-color-scheme: dark)");
      return mediaQuery.matches ? "dark" : "light";
    }
    return preference;
  };

  // Apply theme to document for Tailwind dark: variant
  const applyTheme = (preference: Theme) => {
    setUserPreference(preference);

    // Save user preference to localStorage
    if (typeof window !== "undefined") {
      localStorage.setItem("userThemePreference", preference);
    }

    // Get the actual resolved theme and apply it
    const resolvedTheme = getResolvedTheme(preference);
    const root = document.documentElement;

    // Store the actual applied theme in localStorage
    if (typeof window !== "undefined") {
      localStorage.setItem("theme", resolvedTheme);
    }

    // Apply the resolved theme
    root.classList.toggle("dark", resolvedTheme === "dark");
  };

  // Initialize theme and handle system theme changes
  useEffect(() => {
    // Apply theme immediately on mount
    const root = document.documentElement;
    const resolvedTheme = getResolvedTheme(userPreference);
    root.classList.toggle("dark", resolvedTheme === "dark");

    // Listen for system theme changes when using "system" theme
    if (userPreference === "system") {
      const mediaQuery = window.matchMedia("(prefers-color-scheme: dark)");
      const handleChange = () => {
        const root = document.documentElement;
        const resolvedTheme = getResolvedTheme(userPreference);
        root.classList.toggle("dark", resolvedTheme === "dark");

        // Update localStorage with new resolved theme
        if (typeof window !== "undefined") {
          localStorage.setItem("theme", resolvedTheme);
        }
      };

      mediaQuery.addEventListener("change", handleChange);
      return () => mediaQuery.removeEventListener("change", handleChange);
    }
  }, [userPreference]);

  const themeOptions = [
    { value: "light", label: "Light", description: "Bright, clean interface" },
    { value: "dark", label: "Dark", description: "Easy on the eyes" },
    {
      value: "system",
      label: "System",
      description: "Follows system preference",
    },
  ];

  return {
    theme: userPreference,
    setTheme: applyTheme,
    themeOptions,
    resolvedTheme: getResolvedTheme(userPreference),
  };
}

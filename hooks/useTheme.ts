import React, { useContext } from "react";
import { DesktopContext, Theme } from "@/context/PFDesktopContext";

// Hook for accessing theme-related settings from the DesktopContext
export function useTheme() {
  const context = useContext(DesktopContext);
  if (context === undefined) {
    throw new Error("useTheme must be used within a DesktopProvider");
  }

  const { theme, setTheme, themeOptions, resolvedTheme } = context;

  return {
    theme,
    setTheme,
    themeOptions,
    resolvedTheme,
  };
}

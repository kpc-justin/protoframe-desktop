import { useContext, useRef } from "react";
import { DesktopContext } from "@/context/PFDesktopContext";
import { useBackground } from "./useBackground";
import { useSpotlight } from "./useSpotlight";

// Hook for coordinating settings across existing hooks
export function useSettings() {
  const context = useContext(DesktopContext);
  if (context === undefined) {
    throw new Error("useSettings must be used within a DesktopProvider");
  }

  // Use existing hooks instead of duplicating functionality
  const backgroundHook = useBackground();
  const spotlightHook = useSpotlight();

  const {
    // OS Settings
    osType,
    setOSType,
    switchOS,

    // Accessibility Settings
    zoomFactor,
    setZoomFactor,
    font,
    setFont,
    loadFont,

    // Accent Color Settings
    accentColor,
    setAccentColor,
  } = context;

  // Font options with display names
  const fontOptions = [
    { value: "inter", label: "Inter", description: "Modern, clean font" },
    {
      value: "opendyslexic",
      label: "OpenDyslexic",
      description: "Dyslexia-friendly font",
    },
    {
      value: "ibm-plex-mono",
      label: "Developer",
      description: "Monospace font for developers",
    },
    { value: "arial", label: "Arial", description: "System default font" },
  ];

  // Background options with display names
  const backgroundOptions = [
    { value: "default", label: "Default", description: "Space wallpaper" },
    { value: "dark", label: "Dark", description: "Solid dark background" },
    { value: "light", label: "Light", description: "Solid light background" },
    { value: "custom", label: "Custom", description: "Upload your own image" },
  ];

  // OS options
  const osOptions = [
    { value: "mac", label: "macOS", description: "Apple-style interface" },
    {
      value: "windows",
      label: "Windows",
      description: "Microsoft-style interface",
    },
  ];

  // Apply font changes
  const changeFont = (newFont: typeof font) => {
    setFont(newFont);
    loadFont(newFont);
  };

  // Debounced zoom - slider updates immediately, zoom effect is delayed
  let zoomTimeout: ReturnType<typeof setTimeout>;
  
  const changeZoom = (newZoom: number) => {
    // Update the slider value immediately for responsive UI
    setZoomFactor(newZoom);
    
    // But debounce the actual zoom application to prevent performance issues
    clearTimeout(zoomTimeout);
    zoomTimeout = setTimeout(() => {
      // Re-apply the zoom after user stops moving
      setZoomFactor(newZoom);
    }, 150);
  };

  // Get zoom styles for individual components
  const getZoomStyles = () => ({
    transform: `scale(${zoomFactor})`,
    transformOrigin: "top left",
    transition: "transform 0.1s ease-out",
  });

  // Utility function to get accent color classes with proper contrast
  const getAccentClasses = (
    type: "selection" | "button" | "border" | "text" | "ring" = "selection"
  ) => {
    switch (accentColor) {
      case "blue":
        return type === "selection"
          ? "border-blue-500 bg-blue-50 text-blue-900"
          : type === "button"
          ? "bg-blue-500 hover:bg-blue-600"
          : type === "border"
          ? "border-blue-500"
          : type === "text"
          ? "text-blue-500"
          : type === "ring"
          ? "ring-blue-300"
          : "";
      case "purple":
        return type === "selection"
          ? "border-purple-500 bg-purple-50 text-purple-900"
          : type === "button"
          ? "bg-purple-500 hover:bg-purple-600"
          : type === "border"
          ? "border-purple-500"
          : type === "text"
          ? "text-purple-500"
          : type === "ring"
          ? "ring-purple-300"
          : "";
      case "green":
        return type === "selection"
          ? "border-green-500 bg-green-50 text-green-900"
          : type === "button"
          ? "bg-green-500 hover:bg-green-600"
          : type === "border"
          ? "border-green-500"
          : type === "text"
          ? "text-green-500"
          : type === "ring"
          ? "ring-green-300"
          : "";
      case "red":
        return type === "selection"
          ? "border-red-500 bg-red-50 text-red-900"
          : type === "button"
          ? "bg-red-500 hover:bg-red-600"
          : type === "border"
          ? "border-red-500"
          : type === "text"
          ? "text-red-500"
          : type === "ring"
          ? "ring-red-300"
          : "";
      case "yellow":
        return type === "selection"
          ? "border-yellow-500 bg-yellow-50 text-yellow-900"
          : type === "button"
          ? "bg-yellow-500 hover:bg-yellow-600"
          : type === "border"
          ? "border-yellow-500"
          : type === "text"
          ? "text-yellow-500"
          : type === "ring"
          ? "ring-yellow-300"
          : "";
      case "pink":
        return type === "selection"
          ? "border-pink-500 bg-pink-50 text-pink-900"
          : type === "button"
          ? "bg-pink-500 hover:bg-pink-600"
          : type === "border"
          ? "border-pink-500"
          : type === "text"
          ? "text-pink-500"
          : type === "ring"
          ? "ring-pink-300"
          : "";
      case "indigo":
        return type === "selection"
          ? "border-indigo-500 bg-indigo-50 text-indigo-900"
          : type === "button"
          ? "bg-indigo-500 hover:bg-indigo-600"
          : type === "border"
          ? "border-indigo-500"
          : type === "text"
          ? "text-indigo-500"
          : type === "ring"
          ? "ring-indigo-300"
          : "";
      case "gray":
        return type === "selection"
          ? "border-gray-500 bg-gray-50 text-gray-900"
          : type === "button"
          ? "bg-gray-500 hover:bg-gray-600"
          : type === "border"
          ? "border-gray-500"
          : type === "text"
          ? "text-gray-500"
          : type === "ring"
          ? "ring-gray-300"
          : "";
      default:
        return type === "selection"
          ? "border-blue-500 bg-blue-50 text-blue-900"
          : type === "button"
          ? "bg-blue-500 hover:bg-blue-600"
          : type === "border"
          ? "border-blue-500"
          : type === "text"
          ? "text-blue-500"
          : type === "ring"
          ? "ring-blue-300"
          : "";
    }
  };

  // Reset all settings to defaults
  const resetToDefaults = () => {
    setFont("inter");
    setZoomFactor(1);
    backgroundHook.setBackground("default");
    backgroundHook.setCustomBackgroundUrl("/space-wallpaper.png");
    spotlightHook.setShowSpotlight(false);
    setAccentColor("blue");
    loadFont("inter");
  };

  return {
    // OS Settings
    osType,
    setOSType,
    switchOS,
    osOptions,

    // Accessibility Settings
    zoomFactor,
    setZoomFactor,
    changeZoom,
    getZoomStyles,
    font,
    setFont,
    changeFont,
    fontOptions,

    // Background Settings (from existing hook)
    ...backgroundHook,
    backgroundOptions,

    // Accent Color Settings
    accentColor,
    setAccentColor,

    // Spotlight Settings (from existing hook)
    ...spotlightHook,

    // Utility functions
    resetToDefaults,
  };
}

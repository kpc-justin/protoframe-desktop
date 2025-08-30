import { useContext } from "react";
import { DesktopContext } from "@/context/PFDesktopContext";

// Hook specifically for background management
export function useBackground() {
  const context = useContext(DesktopContext);
  if (context === undefined) {
    throw new Error("useBackground must be used within a DesktopProvider");
  }

  const {
    background,
    setBackground,
    customBackgroundUrl,
    setCustomBackgroundUrl,
  } = context;

  const getBackgroundStyle = () => {
    // If background is an image path, use it as background image
    if (background && background.startsWith("/")) {
      return `bg-cover bg-center bg-no-repeat`;
    }
    // Fallback for legacy values
    switch (background) {
      case "dark":
        return "bg-gray-900";
      case "light":
        return "bg-gray-100";
      default:
        return "bg-gray-800";
    }
  };

  const getBackgroundImage = () => {
    // If background is an image path, use it directly
    if (background && background.startsWith("/")) {
      return {
        backgroundImage: `url(${background})`,
        backgroundSize: "cover",
        backgroundPosition: "center",
        backgroundRepeat: "no-repeat",
      };
    }
    // Fallback for custom background URL
    if (customBackgroundUrl) {
      return {
        backgroundImage: `url(${customBackgroundUrl})`,
        backgroundSize: "cover",
        backgroundPosition: "center",
        backgroundRepeat: "no-repeat",
      };
    }
    return {};
  };

  return {
    background,
    setBackground,
    customBackgroundUrl,
    setCustomBackgroundUrl,
    getBackgroundStyle,
    getBackgroundImage,
  };
}

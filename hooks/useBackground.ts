import { useDesktop } from "@/context/PFDesktopContext";

// Hook specifically for background management
export function useBackground() {
  const {
    background,
    setBackground,
    customBackgroundUrl,
    setCustomBackgroundUrl,
  } = useDesktop();

  const getBackgroundStyle = () => {
    switch (background) {
      case "dark":
        return "bg-gray-900";
      case "light":
        return "bg-gray-100";
      case "custom":
        return customBackgroundUrl
          ? `bg-cover bg-center bg-no-repeat`
          : "bg-gray-800";
      default:
        return customBackgroundUrl
          ? `bg-cover bg-center bg-no-repeat`
          : "bg-gray-800";
    }
  };

  const getBackgroundImage = () => {
    if (
      (background === "custom" || background === "default") &&
      customBackgroundUrl
    ) {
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

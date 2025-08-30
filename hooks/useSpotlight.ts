import { useContext } from "react";
import { DesktopContext } from "@/context/PFDesktopContext";

// Hook specifically for spotlight management
export function useSpotlight() {
  const context = useContext(DesktopContext);
  if (context === undefined) {
    throw new Error("useSpotlight must be used within a DesktopProvider");
  }

  const { showSpotlight, setShowSpotlight } = context;

  return {
    showSpotlight,
    setShowSpotlight,
  };
}

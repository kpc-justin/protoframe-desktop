import { useContext } from "react";
import { DesktopContext } from "@/context/PFDesktopContext";

// Hook specifically for process management
export function useProcesses() {
  const context = useContext(DesktopContext);
  if (context === undefined) {
    throw new Error("useProcesses must be used within a DesktopProvider");
  }

  const {
    osType,
    setOSType,
    switchOS,
    processes,
    addProcess,
    removeProcess,
    focusProcess,
    setProcessVisibility,
    updateProcess,
    updateProcessPosition,
    updateProcessSize,
    getNextZIndex,
    bringWindowIntoView,
    hasFullscreenWindow,
  } = context;

  return {
    osType,
    setOSType,
    switchOS,
    processes,
    addProcess,
    removeProcess,
    focusProcess,
    setProcessVisibility,
    updateProcess,
    updateProcessPosition,
    updateProcessSize,
    getNextZIndex,
    bringWindowIntoView,
    hasFullscreenWindow,
  };
}

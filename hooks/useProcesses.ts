import { useDesktop } from "@/context/PFDesktopContext";

// Hook specifically for process management
export function useProcesses() {
  const {
    osType,
    setOSType,
    processes,
    addProcess,
    removeProcess,
    focusProcess,
    minimizeProcess,
    restoreProcess,
    maximizeProcess,
    updateProcess,
    updateProcessPosition,
    updateProcessSize,
    getNextZIndex,
    bringWindowIntoView,
    hasFullscreenWindow,
  } = useDesktop();

  return {
    osType,
    setOSType,
    processes,
    addProcess,
    removeProcess,
    focusProcess,
    minimizeProcess,
    restoreProcess,
    maximizeProcess,
    updateProcess,
    updateProcessPosition,
    updateProcessSize,
    getNextZIndex,
    bringWindowIntoView,
    hasFullscreenWindow,
  };
}

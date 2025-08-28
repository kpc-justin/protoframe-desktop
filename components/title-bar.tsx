import React from "react";
import MacTitleBar from "./(mac)/mac-title-bar";
import WindowsTitleBar from "./(windows)/windows-title-bar";
import { useProcesses } from "@/hooks/useProcesses";
import { VisibilityMode } from "@/context/PFDesktopContext";

interface TitleBarProps {
  title?: string;
  processId?: string;
  onClose?: () => void;
  onPositionChange?: (x: number, y: number) => void;
  onResize?: (width: number, height: number) => void;
  initialPosition?: { x: number; y: number };
  currentSize?: { width: number; height: number };
}

function TitleBar({
  title = "Application",
  processId,
  onClose,
  onPositionChange,
  onResize,
  initialPosition = { x: 0, y: 0 },
  currentSize = { width: 800, height: 600 },
}: TitleBarProps) {
  const { osType, processes } = useProcesses();

  // Get the current process visibility mode
  const currentProcess = processes.find((p) => p.id === processId);
  const visibilityMode = currentProcess?.visibilityMode || "normal";

  // Render the appropriate OS-specific title bar
  if (osType === "windows") {
    return (
      <WindowsTitleBar
        title={title}
        showWindowControls={true}
        showLogo={false}
        processId={processId}
        visibilityMode={visibilityMode}
        onClose={onClose}
        onPositionChange={onPositionChange}
        onResize={onResize}
        initialPosition={initialPosition}
        currentSize={currentSize}
      />
    );
  }

  // Default to Mac title bar
  return (
    <MacTitleBar
      title={title}
      showTrafficLights={true}
      showLogo={false}
      processId={processId}
      visibilityMode={visibilityMode}
      onClose={onClose}
      onPositionChange={onPositionChange}
      onResize={onResize}
      initialPosition={initialPosition}
      currentSize={currentSize}
    />
  );
}

export default TitleBar;

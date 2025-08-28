import React, { ReactNode, useRef, useEffect } from "react";
import { useProcesses } from "@/hooks/useProcesses";

interface ApplicationProps {
  children: ReactNode;
  className?: string;
  processId: string; // Required processId to identify which process to update
  initialPosition?: { x: number; y: number };
  isResizable?: boolean;
}

function Application({
  children,
  className = "",
  processId,
  initialPosition = { x: 0, y: 0 },
  isResizable = false,
}: ApplicationProps) {
  const appRef = useRef<HTMLDivElement>(null);
  const isResizing = useRef(false);
  const resizeDirection = useRef<string>("");
  const initialSize = useRef({ width: 0, height: 0 });
  const initialWindowPosition = useRef({ x: 0, y: 0 });
  const initialMousePos = useRef({ x: 0, y: 0 });
  const lastUpdateTime = useRef(0);

  // Get process management functions and state from context
  const {
    updateProcessSize,
    updateProcessPosition,
    focusProcess,
    processes,
    hasFullscreenWindow,
  } = useProcesses();

  // Get the current process data
  const currentProcess = processes.find((p) => p.id === processId);
  if (!currentProcess) {
    console.error(`Process with ID ${processId} not found`);
    return null;
  }
  const processSize = currentProcess.size;
  const processPosition = currentProcess.position;

  // Debug: log when position changes
  useEffect(() => {
    console.log(`Process ${processId} position:`, processPosition);
  }, [processId, processPosition]);

  const handleMouseMove = (e: MouseEvent) => {
    if (!isResizing.current) return;

    // Throttle updates to prevent excessive calls
    const now = Date.now();
    if (now - lastUpdateTime.current < 16) return; // ~60fps
    lastUpdateTime.current = now;

    const deltaX = e.clientX - initialMousePos.current.x;
    const deltaY = e.clientY - initialMousePos.current.y;

    // Calculate new dimensions and position based on resize direction
    let newWidth = initialSize.current.width;
    let newHeight = initialSize.current.height;
    let newX = initialWindowPosition.current.x;
    let newY = initialWindowPosition.current.y;

    if (
      resizeDirection.current === "nw" ||
      resizeDirection.current === "w" ||
      resizeDirection.current === "sw"
    ) {
      // Left edge affects width and x position
      newWidth = Math.max(400, initialSize.current.width - deltaX);
      newX = initialWindowPosition.current.x + deltaX;
    } else if (
      resizeDirection.current === "ne" ||
      resizeDirection.current === "e" ||
      resizeDirection.current === "se"
    ) {
      // Right edge affects width only
      newWidth = Math.max(400, initialSize.current.width + deltaX);
    }

    if (
      resizeDirection.current === "nw" ||
      resizeDirection.current === "n" ||
      resizeDirection.current === "ne"
    ) {
      // Top edge affects height and y position
      newHeight = Math.max(300, initialSize.current.height - deltaY);
      newY = initialWindowPosition.current.y + deltaY;
    } else if (
      resizeDirection.current === "sw" ||
      resizeDirection.current === "s" ||
      resizeDirection.current === "se"
    ) {
      // Bottom edge affects height only
      newHeight = Math.max(300, initialSize.current.height + deltaY);
    }

    // Update both size and position during resize for smooth operation
    if (updateProcessSize) {
      updateProcessSize(processId, newWidth, newHeight);
    }
    if (updateProcessPosition) {
      updateProcessPosition(processId, newX, newY);
    }
  };

  const handleMouseUp = () => {
    isResizing.current = false;
    resizeDirection.current = "";
  };

  // Set up and clean up event listeners properly
  useEffect(() => {
    if (isResizable) {
      document.addEventListener("mousemove", handleMouseMove);
      document.addEventListener("mouseup", handleMouseUp);

      return () => {
        document.removeEventListener("mousemove", handleMouseMove);
        document.removeEventListener("mouseup", handleMouseUp);
      };
    }
  }, [isResizable]);

  const handleResizeStart = (e: React.MouseEvent, direction: string) => {
    // Disable resizing for fullscreen or presentation mode windows
    if (!isResizable || isResizing.current || hasFullscreenWindow()) return;

    e.preventDefault();
    e.stopPropagation();

    // Focus the window when starting to resize
    if (focusProcess) {
      focusProcess(processId);
    }

    isResizing.current = true;
    resizeDirection.current = direction;

    // Get current size and position from context, not local state
    const currentProcess = processes.find((p) => p.id === processId);
    if (currentProcess) {
      initialSize.current = { ...currentProcess.size };
      initialWindowPosition.current = { ...currentProcess.position };
      initialMousePos.current = { x: e.clientX, y: e.clientY };
    }
  };

  return (
    <div
      ref={appRef}
      className={`${className} relative flex flex-col`}
      style={{
        width: processSize.width,
        height: processSize.height,
      }}
      onMouseDown={(e) => {
        // Focus the window when clicked (but not on interactive elements)
        if (e.target instanceof Element) {
          const target = e.target as Element;
          if (!target.closest('button, input, textarea, [role="button"]')) {
            // Focus the window by calling focusProcess from context
            if (focusProcess) {
              focusProcess(processId);
            }
          }
        }
      }}
    >
      {/* Content area - no margins, full width/height */}
      <div className="w-full h-full flex flex-col">{children}</div>

      {/* Resize handles positioned at the very edge of the window */}
      {isResizable && (
        <div className="absolute inset-0 pointer-events-none">
          {/* Top-left corner - at the very edge */}
          <div
            className={`absolute top-0 left-0 w-2 h-2 pointer-events-auto bg-transparent hover:bg-blue-500/50 z-10 ${
              hasFullscreenWindow() ? "cursor-default" : "cursor-nw-resize"
            }`}
            onMouseDown={(e) => handleResizeStart(e, "nw")}
          />
          {/* Top edge - thin strip at the very top edge */}
          <div
            className={`absolute top-0 left-2 right-2 h-1 pointer-events-auto bg-transparent hover:bg-blue-500/50 z-10 ${
              hasFullscreenWindow() ? "cursor-default" : "cursor-n-resize"
            }`}
            onMouseDown={(e) => handleResizeStart(e, "n")}
          />
          {/* Top-right corner - at the very edge */}
          <div
            className={`absolute top-0 right-0 w-2 h-2 pointer-events-auto bg-transparent hover:bg-blue-500/50 z-10 ${
              hasFullscreenWindow() ? "cursor-default" : "cursor-ne-resize"
            }`}
            onMouseDown={(e) => handleResizeStart(e, "ne")}
          />
          {/* Right edge - thin strip at the very right edge */}
          <div
            className={`absolute top-2 right-0 bottom-2 w-1 pointer-events-auto bg-transparent hover:bg-blue-500/50 z-10 ${
              hasFullscreenWindow() ? "cursor-default" : "cursor-e-resize"
            }`}
            onMouseDown={(e) => handleResizeStart(e, "e")}
          />
          {/* Bottom-right corner - at the very edge */}
          <div
            className={`absolute bottom-0 right-0 w-2 h-2 pointer-events-auto bg-transparent hover:bg-blue-500/50 z-10 ${
              hasFullscreenWindow() ? "cursor-default" : "cursor-se-resize"
            }`}
            onMouseDown={(e) => handleResizeStart(e, "se")}
          />
          {/* Bottom edge - thin strip at the very bottom edge */}
          <div
            className={`absolute bottom-0 left-2 right-2 h-1 pointer-events-auto bg-transparent hover:bg-blue-500/50 z-10 ${
              hasFullscreenWindow() ? "cursor-default" : "cursor-s-resize"
            }`}
            onMouseDown={(e) => handleResizeStart(e, "s")}
          />
          {/* Bottom-left corner - at the very edge */}
          <div
            className={`absolute bottom-0 left-0 w-2 h-2 pointer-events-auto bg-transparent hover:bg-blue-500/50 z-10 ${
              hasFullscreenWindow() ? "cursor-default" : "cursor-sw-resize"
            }`}
            onMouseDown={(e) => handleResizeStart(e, "sw")}
          />
          {/* Left edge - thin strip at the very left edge */}
          <div
            className={`absolute top-2 left-0 bottom-2 w-1 pointer-events-auto bg-transparent hover:bg-blue-500/50 z-10 ${
              hasFullscreenWindow() ? "cursor-default" : "cursor-w-resize"
            }`}
            onMouseDown={(e) => handleResizeStart(e, "w")}
          />
        </div>
      )}
    </div>
  );
}

export default Application;

import React, { ReactNode, useRef, useEffect } from "react";
import { useProcesses } from "@/context/PFDesktopContext";

interface ApplicationProps {
  children: ReactNode;
  className?: string;
  processId?: string; // Add processId to identify which process to update
  initialPosition?: { x: number; y: number };
  currentSize?: { width: number; height: number };
  isResizable?: boolean;
}

function Application({
  children,
  className = "",
  processId,
  initialPosition = { x: 0, y: 0 },
  currentSize = { width: 800, height: 600 },
  isResizable = false,
}: ApplicationProps) {
  const appRef = useRef<HTMLDivElement>(null);
  const isResizing = useRef(false);
  const resizeDirection = useRef<string>("");
  const initialSize = useRef({ width: 0, height: 0 });
  const initialMousePos = useRef({ x: 0, y: 0 });
  const lastUpdateTime = useRef(0);

  // Get process management functions and state from context
  const { updateProcessSize, updateProcessPosition, processes } =
    useProcesses();

  // Get the current process data
  const currentProcess = processId
    ? processes.find((p) => p.id === processId)
    : null;
  const processSize = currentProcess?.size || currentSize;
  const processPosition = currentProcess?.position || initialPosition;

  // Debug: log when position changes
  useEffect(() => {
    if (processId && processPosition) {
      console.log(`Process ${processId} position:`, processPosition);
    }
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
    let newPosition = { ...processPosition };

    if (
      resizeDirection.current === "nw" ||
      resizeDirection.current === "w" ||
      resizeDirection.current === "sw"
    ) {
      // Left edge affects width and x position - left edge follows mouse, right edge stays put
      newWidth = Math.max(400, initialSize.current.width - deltaX);
      newPosition.x = processPosition.x + deltaX; // Move left edge by deltaX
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
      // Top edge affects height and y position - top edge follows mouse, bottom edge stays put
      newHeight = Math.max(300, initialSize.current.height - deltaY);
      newPosition.y = processPosition.y + deltaY; // Move top edge by deltaY
    } else if (
      resizeDirection.current === "sw" ||
      resizeDirection.current === "s" ||
      resizeDirection.current === "se"
    ) {
      // Bottom edge affects height only
      newHeight = Math.max(300, initialSize.current.height + deltaY);
    }

    // Update the process size and position
    if (processId) {
      if (updateProcessSize) {
        updateProcessSize(processId, newWidth, newHeight);
      }
      if (updateProcessPosition) {
        updateProcessPosition(processId, newPosition.x, newPosition.y);
      }
    }
  };

  const handleMouseUp = () => {
    isResizing.current = false;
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
    if (!isResizable || isResizing.current) return;

    e.preventDefault();
    e.stopPropagation();

    isResizing.current = true;
    resizeDirection.current = direction;
    initialSize.current = { ...currentSize };
    initialMousePos.current = { x: e.clientX, y: e.clientY };
  };

  return (
    <div
      ref={appRef}
      className={`${className} relative`}
      style={{
        width: currentSize.width,
        height: currentSize.height,
      }}
    >
      {/* Content area - no margins, full width/height */}
      <div className="w-full h-full">{children}</div>

      {/* Resize handles positioned at the very edge of the window */}
      {isResizable && (
        <div className="absolute inset-0 pointer-events-none">
          {/* Top-left corner - at the very edge */}
          <div
            className="absolute top-0 left-0 w-2 h-2 cursor-nw-resize pointer-events-auto bg-transparent hover:bg-blue-500/50 z-10"
            onMouseDown={(e) => handleResizeStart(e, "nw")}
          />
          {/* Top edge - thin strip at the very top edge */}
          <div
            className="absolute top-0 left-2 right-2 h-1 cursor-n-resize pointer-events-auto bg-transparent hover:bg-blue-500/50 z-10"
            onMouseDown={(e) => handleResizeStart(e, "n")}
          />
          {/* Top-right corner - at the very edge */}
          <div
            className="absolute top-0 right-0 w-2 h-2 cursor-ne-resize pointer-events-auto bg-transparent hover:bg-blue-500/50 z-10"
            onMouseDown={(e) => handleResizeStart(e, "ne")}
          />
          {/* Right edge - thin strip at the very right edge */}
          <div
            className="absolute top-2 right-0 bottom-2 w-1 cursor-e-resize pointer-events-auto bg-transparent hover:bg-blue-500/50 z-10"
            onMouseDown={(e) => handleResizeStart(e, "e")}
          />
          {/* Bottom-right corner - at the very edge */}
          <div
            className="absolute bottom-0 right-0 w-2 h-2 cursor-se-resize pointer-events-auto bg-transparent hover:bg-blue-500/50 z-10"
            onMouseDown={(e) => handleResizeStart(e, "se")}
          />
          {/* Bottom edge - thin strip at the very bottom edge */}
          <div
            className="absolute bottom-0 left-2 right-2 h-1 cursor-s-resize pointer-events-auto bg-transparent hover:bg-blue-500/50 z-10"
            onMouseDown={(e) => handleResizeStart(e, "s")}
          />
          {/* Bottom-left corner - at the very edge */}
          <div
            className="absolute bottom-0 left-0 w-2 h-2 cursor-sw-resize pointer-events-auto bg-transparent hover:bg-blue-500/50 z-10"
            onMouseDown={(e) => handleResizeStart(e, "sw")}
          />
          {/* Left edge - thin strip at the very left edge */}
          <div
            className="absolute top-2 left-0 bottom-2 w-1 cursor-w-resize pointer-events-auto bg-transparent hover:bg-blue-500/50 z-10"
            onMouseDown={(e) => handleResizeStart(e, "w")}
          />
        </div>
      )}
    </div>
  );
}

export default Application;

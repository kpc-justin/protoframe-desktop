import React, { useRef, useEffect } from "react";
import Link from "next/link";

interface WindowsTitleBarProps {
  title?: string;
  showWindowControls?: boolean;
  showLogo?: boolean;
  onClose?: () => void;
  onMinimize?: () => void;
  onMaximize?: () => void;
  onPositionChange?: (x: number, y: number) => void;
  onResize?: (width: number, height: number) => void;
  initialPosition?: { x: number; y: number };
  currentSize?: { width: number; height: number };
}

function WindowsTitleBar({
  title = "Application",
  showWindowControls = true,
  showLogo = true,
  onClose,
  onMinimize,
  onMaximize,
  onPositionChange,
  onResize,
  initialPosition = { x: 0, y: 0 },
  currentSize = { width: 800, height: 600 },
}: WindowsTitleBarProps) {
  const titleBarRef = useRef<HTMLDivElement>(null);
  const isDragging = useRef(false);
  const isResizing = useRef(false);
  const dragOffset = useRef({ x: 0, y: 0 });
  const resizeDirection = useRef<string>("");
  const initialSize = useRef({ width: 0, height: 0 });
  const initialMousePos = useRef({ x: 0, y: 0 });

  const handleMouseDown = (e: React.MouseEvent) => {
    if (!onPositionChange) return;

    e.preventDefault();
    e.stopPropagation();

    isDragging.current = true;
    const rect = titleBarRef.current?.getBoundingClientRect();
    if (!rect) return;

    dragOffset.current = {
      x: e.clientX - rect.left,
      y: e.clientY - rect.top,
    };

    const handleMouseMove = (e: MouseEvent) => {
      if (!isDragging.current) return;

      const newX = e.clientX - dragOffset.current.x;
      const newY = e.clientY - dragOffset.current.y;

      onPositionChange(newX, newY);
    };

    const handleMouseUp = () => {
      isDragging.current = false;
      document.removeEventListener("mousemove", handleMouseMove);
      document.removeEventListener("mouseup", handleMouseUp);
    };

    document.addEventListener("mousemove", handleMouseMove);
    document.addEventListener("mouseup", handleMouseUp);
  };

  const handleResizeStart = (e: React.MouseEvent, direction: string) => {
    if (!onResize) return;

    e.preventDefault();
    e.stopPropagation();

    isResizing.current = true;
    resizeDirection.current = direction;
    initialSize.current = { ...currentSize };
    initialMousePos.current = { x: e.clientX, y: e.clientY };

    const handleMouseMove = (e: MouseEvent) => {
      if (!isResizing.current) return;

      const deltaX = e.clientX - initialMousePos.current.x;
      const deltaY = e.clientY - initialMousePos.current.y;

      let newWidth = initialSize.current.width;
      let newHeight = initialSize.current.height;

      // Handle different resize directions
      if (direction.includes("e")) newWidth += deltaX;
      if (direction.includes("w")) newWidth -= deltaX;
      if (direction.includes("s")) newHeight += deltaY;
      if (direction.includes("n")) newHeight -= deltaY;

      // Ensure minimum size
      newWidth = Math.max(400, newWidth);
      newHeight = Math.max(300, newHeight);

      onResize(newWidth, newHeight);
    };

    const handleMouseUp = () => {
      isResizing.current = false;
      document.removeEventListener("mousemove", handleMouseMove);
      document.removeEventListener("mouseup", handleMouseUp);
    };

    document.addEventListener("mousemove", handleMouseMove);
    document.addEventListener("mouseup", handleMouseUp);
  };

  return (
    <>
      {/* Resize handles */}
      <div className="absolute inset-0 pointer-events-none">
        {/* Top-left corner */}
        <div
          className="absolute top-0 left-0 w-2 h-2 cursor-nw-resize pointer-events-auto"
          onMouseDown={(e) => handleResizeStart(e, "nw")}
        />
        {/* Top edge */}
        <div
          className="absolute top-0 left-2 right-2 h-2 cursor-n-resize pointer-events-auto"
          onMouseDown={(e) => handleResizeStart(e, "n")}
        />
        {/* Top-right corner */}
        <div
          className="absolute top-0 right-0 w-2 h-2 cursor-ne-resize pointer-events-auto"
          onMouseDown={(e) => handleResizeStart(e, "ne")}
        />
        {/* Right edge */}
        <div
          className="absolute top-2 right-0 bottom-2 w-2 cursor-e-resize pointer-events-auto"
          onMouseDown={(e) => handleResizeStart(e, "e")}
        />
        {/* Bottom-right corner */}
        <div
          className="absolute bottom-0 right-0 w-2 h-2 cursor-se-resize pointer-events-auto"
          onMouseDown={(e) => handleResizeStart(e, "se")}
        />
        {/* Bottom edge */}
        <div
          className="absolute bottom-0 left-2 right-2 h-2 cursor-s-resize pointer-events-auto"
          onMouseDown={(e) => handleResizeStart(e, "s")}
        />
        {/* Bottom-left corner */}
        <div
          className="absolute bottom-0 left-0 w-2 h-2 cursor-sw-resize pointer-events-auto"
          onMouseDown={(e) => handleResizeStart(e, "sw")}
        />
        {/* Left edge */}
        <div
          className="absolute top-2 left-0 bottom-2 w-2 cursor-w-resize pointer-events-auto"
          onMouseDown={(e) => handleResizeStart(e, "w")}
        />
      </div>

      {/* Title Bar */}
      <div
        ref={titleBarRef}
        className="relative h-8 bg-[#202020] border-b border-[#303030] flex items-center px-4 z-50 text-white text-sm cursor-move select-none"
        onMouseDown={handleMouseDown}
      >
        {/* Left side - Logo and Title */}
        <div className="flex items-center space-x-4">
          {showLogo && (
            <Link href="/mac" className="hover:opacity-80 transition-opacity">
              <img
                src="/protoframe-dark.png"
                alt="ProtoFrame"
                className="h-5 w-auto"
              />
            </Link>
          )}
          <span className="font-medium">{title}</span>
        </div>

        {/* Center - can be used for additional controls */}
        <div className="flex-1 flex justify-center">
          {/* Add any center-aligned controls here */}
        </div>

        {/* Right side - Window control buttons */}
        {showWindowControls && (
          <div className="flex items-center space-x-1">
            <button
              className="h-6 w-6 hover:bg-[#404040] flex items-center justify-center transition-colors"
              onClick={onMinimize}
              title="Minimize"
            >
              <span className="text-xs text-gray-300">─</span>
            </button>
            <button
              className="h-6 w-6 hover:bg-[#404040] flex items-center justify-center transition-colors"
              onClick={onMaximize}
              title="Maximize"
            >
              <span className="text-xs text-gray-300">□</span>
            </button>
            <button
              className="h-6 w-6 hover:bg-[#404040] flex items-center justify-center transition-colors"
              onClick={onClose}
              title="Close"
            >
              <span className="text-xs text-gray-300">×</span>
            </button>
          </div>
        )}
      </div>
    </>
  );
}

export default WindowsTitleBar;

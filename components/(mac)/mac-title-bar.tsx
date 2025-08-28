import React, { useRef, useEffect } from "react";
import Link from "next/link";
import { useProcesses } from "@/hooks/useProcesses";

import { VisibilityMode } from "@/context/PFDesktopContext";

interface MacTitleBarProps {
  title?: string;
  showTrafficLights?: boolean;
  showLogo?: boolean;
  processId?: string;
  visibilityMode?: VisibilityMode;
  onClose?: () => void;
  onPositionChange?: (x: number, y: number) => void;
  onResize?: (width: number, height: number) => void;
  initialPosition?: { x: number; y: number };
  currentSize?: { width: number; height: number };
}

function MacTitleBar({
  title = "Application",
  showTrafficLights = true,
  showLogo = true,
  processId,
  visibilityMode = "normal",
  onClose,
  onPositionChange,
  onResize,
  initialPosition = { x: 0, y: 0 },
  currentSize = { width: 800, height: 600 },
}: MacTitleBarProps) {
  const { focusProcess, setProcessVisibility } = useProcesses();
  const titleBarRef = useRef<HTMLDivElement>(null);
  const isDragging = useRef(false);
  const isResizing = useRef(false);
  const dragOffset = useRef({ x: 0, y: 0 });
  const resizeDirection = useRef<string>("");
  const initialSize = useRef({ width: 0, height: 0 });
  const initialMousePos = useRef({ x: 0, y: 0 });

  const handleMouseDown = (e: React.MouseEvent) => {
    // Disable dragging for fullscreen or presentation mode windows
    if (
      !onPositionChange ||
      visibilityMode === "fullscreen" ||
      visibilityMode === "presentation"
    )
      return;

    e.preventDefault();
    e.stopPropagation();

    // Focus the window when starting to drag
    if (processId && focusProcess) {
      focusProcess(processId);
    }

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
    // Disable resizing for fullscreen or presentation mode windows
    if (
      !onResize ||
      visibilityMode === "fullscreen" ||
      visibilityMode === "presentation"
    )
      return;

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
          className={`absolute top-0 left-0 w-2 h-2 pointer-events-auto ${
            visibilityMode === "fullscreen" || visibilityMode === "presentation"
              ? "cursor-default"
              : "cursor-nw-resize"
          }`}
          onMouseDown={(e) => handleResizeStart(e, "nw")}
        />
        {/* Top edge */}
        <div
          className={`absolute top-0 left-2 right-2 h-2 pointer-events-auto ${
            visibilityMode === "fullscreen" || visibilityMode === "presentation"
              ? "cursor-default"
              : "cursor-n-resize"
          }`}
          onMouseDown={(e) => handleResizeStart(e, "n")}
        />
        {/* Top-right corner */}
        <div
          className={`absolute top-0 right-0 w-2 h-2 pointer-events-auto ${
            visibilityMode === "fullscreen" || visibilityMode === "presentation"
              ? "cursor-default"
              : "cursor-ne-resize"
          }`}
          onMouseDown={(e) => handleResizeStart(e, "ne")}
        />
        {/* Right edge */}
        <div
          className={`absolute top-2 right-0 bottom-2 w-2 pointer-events-auto ${
            visibilityMode === "fullscreen" || visibilityMode === "presentation"
              ? "cursor-default"
              : "cursor-e-resize"
          }`}
          onMouseDown={(e) => handleResizeStart(e, "e")}
        />
        {/* Bottom-right corner */}
        <div
          className={`absolute bottom-0 right-0 w-2 h-2 pointer-events-auto ${
            visibilityMode === "fullscreen" || visibilityMode === "presentation"
              ? "cursor-default"
              : "cursor-se-resize"
          }`}
          onMouseDown={(e) => handleResizeStart(e, "se")}
        />
        {/* Bottom edge */}
        <div
          className={`absolute bottom-0 left-2 right-2 h-2 pointer-events-auto ${
            visibilityMode === "fullscreen" || visibilityMode === "presentation"
              ? "cursor-default"
              : "cursor-s-resize"
          }`}
          onMouseDown={(e) => handleResizeStart(e, "s")}
        />
        {/* Bottom-left corner */}
        <div
          className={`absolute bottom-0 left-0 w-2 h-2 pointer-events-auto ${
            visibilityMode === "fullscreen" || visibilityMode === "presentation"
              ? "cursor-default"
              : "cursor-sw-resize"
          }`}
          onMouseDown={(e) => handleResizeStart(e, "sw")}
        />
        {/* Left edge */}
        <div
          className={`absolute top-2 left-0 bottom-2 w-2 pointer-events-auto ${
            visibilityMode === "fullscreen" || visibilityMode === "presentation"
              ? "cursor-default"
              : "cursor-w-resize"
          }`}
          onMouseDown={(e) => handleResizeStart(e, "w")}
        />
      </div>

      {/* Title Bar */}
      <div
        ref={titleBarRef}
        className={`relative h-6 bg-black/30 backdrop-blur-xl border-b border-white/10 flex items-center px-4 text-white text-sm select-none ${
          visibilityMode === "fullscreen" || visibilityMode === "presentation"
            ? "z-[9997] cursor-default"
            : "z-[9998] cursor-move"
        }`}
        onMouseDown={handleMouseDown}
      >
        {/* Left side - Traffic Light buttons */}
        {showTrafficLights && (
          <div className="flex items-center space-x-2">
            <button
              className="h-3 w-3 bg-red-500 rounded-full hover:bg-red-400 transition-colors"
              onClick={onClose}
              title="Close"
            />
            <button
              className="h-3 w-3 bg-yellow-500 rounded-full hover:bg-yellow-400 transition-colors"
              onClick={() =>
                processId && setProcessVisibility(processId, "minimized")
              }
              title="Minimize"
            />
            <button
              className="h-3 w-3 bg-green-500 rounded-full hover:bg-green-600 transition-colors"
              onClick={() => {
                if (processId) {
                  if (visibilityMode === "fullscreen") {
                    setProcessVisibility(processId, "normal");
                  } else {
                    setProcessVisibility(processId, "fullscreen");
                  }
                }
              }}
              title={visibilityMode === "fullscreen" ? "Restore" : "Maximize"}
            />
          </div>
        )}

        {/* Center - Logo and Title */}
        <div className="flex-1 flex justify-center items-center space-x-4">
          {showLogo && (
            <Link
              href="/windows"
              className="hover:opacity-80 transition-opacity"
            >
              <img
                src="/protoframe-dark.png"
                alt="ProtoFrame"
                className="h-4 w-auto"
              />
            </Link>
          )}
          <span className="font-medium">{title}</span>
        </div>

        {/* Right side - can be used for additional controls */}
        <div className="flex items-center">
          {/* Add any right-aligned controls here */}
        </div>
      </div>
    </>
  );
}

export default MacTitleBar;

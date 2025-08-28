"use client";

import React, { useState, useEffect } from "react";
import {
  ZoomIn,
  ZoomOut,
  RotateCw,
  RotateCcw,
  Share2,
  Trash2,
  Heart,
  Edit,
  Maximize2,
  ChevronLeft,
  ChevronRight,
} from "lucide-react";
import Application from "./application";
import TitleBar from "./title-bar";
import { useProcesses } from "@/hooks/useProcesses";

interface PhotosProps {
  processId: string;
}

function Photos({ processId }: PhotosProps) {
  const {
    processes,
    updateProcessPosition,
    setProcessVisibility,
    removeProcess,
  } = useProcesses();

  // Get the current process using the passed processId
  const currentProcess = processes.find((p) => p.id === processId);

  const [zoomLevel, setZoomLevel] = useState<number>(100);
  const [rotation, setRotation] = useState<number>(0);
  const [currentImageIndex, setCurrentImageIndex] = useState<number>(0);

  // Sample images
  const images = [
    "/mountain-landscape.png",
    "/tropical-sunset.png",
    "/nighttime-cityscape.png",
    "/autumn-forest.png",
  ];

  const handleClose = () => {
    if (currentProcess) {
      removeProcess(currentProcess.id);
    }
  };

  const handlePositionChange = (x: number, y: number) => {
    if (currentProcess) {
      updateProcessPosition(currentProcess.id, x, y);
    }
  };

  const handleZoomIn = () => {
    if (zoomLevel < 200) {
      setZoomLevel(zoomLevel + 25);
    }
  };

  const handleZoomOut = () => {
    if (zoomLevel > 25) {
      setZoomLevel(zoomLevel - 25);
    }
  };

  const handleRotateClockwise = () => {
    setRotation((rotation + 90) % 360);
  };

  const handleRotateCounterClockwise = () => {
    setRotation((rotation - 90 + 360) % 360);
  };

  const handlePrevImage = () => {
    setCurrentImageIndex(
      (currentImageIndex - 1 + images.length) % images.length
    );
    setRotation(0);
    setZoomLevel(100);
  };

  const handleNextImage = () => {
    setCurrentImageIndex((currentImageIndex + 1) % images.length);
    setRotation(0);
    setZoomLevel(100);
  };

  const handlePresentationModeToggle = () => {
    if (currentProcess) {
      if (currentProcess.visibilityMode === "presentation") {
        setProcessVisibility(currentProcess.id, "normal");
      } else {
        setProcessVisibility(currentProcess.id, "presentation");
      }
    }
  };

  // Handle keyboard events for presentation mode
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (
        e.key === "Escape" &&
        currentProcess?.visibilityMode === "presentation"
      ) {
        setProcessVisibility(currentProcess.id, "normal");
      }
    };

    document.addEventListener("keydown", handleKeyDown);
    return () => document.removeEventListener("keydown", handleKeyDown);
  }, [currentProcess, setProcessVisibility]);

  return (
    <>
      <Application
        className="flex flex-col bg-[#2B2B2B] text-white overflow-hidden h-full"
        processId={processId}
        isResizable={currentProcess?.visibilityMode === "normal"}
      >
        {/* Title Bar */}
        {currentProcess?.visibilityMode !== "presentation" && (
          <TitleBar
            title="Photos"
            processId={processId}
            onClose={handleClose}
            onPositionChange={handlePositionChange}
          />
        )}

        {/* Toolbar */}
        {currentProcess?.visibilityMode !== "presentation" && (
          <div className="flex items-center justify-between px-4 py-2 bg-[#1E1E1E] border-b border-gray-700">
            <div className="flex items-center space-x-2">
              <button
                className="h-8 w-8 p-0 hover:bg-white/10 rounded-full flex items-center justify-center transition-colors"
                onClick={handleZoomOut}
              >
                <ZoomOut className="h-4 w-4" />
              </button>
              <span className="text-xs text-gray-300">{zoomLevel}%</span>
              <button
                className="h-8 w-8 p-0 hover:bg-white/10 rounded-full flex items-center justify-center transition-colors"
                onClick={handleZoomIn}
              >
                <ZoomIn className="h-4 w-4" />
              </button>
              <button
                className="h-8 w-8 p-0 hover:bg-white/10 rounded-full flex items-center justify-center transition-colors"
                onClick={handleRotateCounterClockwise}
              >
                <RotateCcw className="h-4 w-4" />
              </button>
              <button
                className="h-8 w-8 p-0 hover:bg-white/10 rounded-full flex items-center justify-center transition-colors"
                onClick={handleRotateClockwise}
              >
                <RotateCw className="h-4 w-4" />
              </button>
            </div>

            <div className="flex items-center space-x-2">
              <button className="h-8 w-8 p-0 hover:bg-white/10 rounded-full flex items-center justify-center transition-colors">
                <Edit className="h-4 w-4" />
              </button>
              <button className="h-8 w-8 p-0 hover:bg-white/10 rounded-full flex items-center justify-center transition-colors">
                <Share2 className="h-4 w-4" />
              </button>
              <button className="h-8 w-8 p-0 hover:bg-white/10 rounded-full flex items-center justify-center transition-colors">
                <Trash2 className="h-4 w-4" />
              </button>
              <button className="h-8 w-8 p-0 hover:bg-white/10 rounded-full flex items-center justify-center transition-colors">
                <Heart className="h-4 w-4" />
              </button>
            </div>
          </div>
        )}

        {/* Image viewer */}
        <div className="flex-1 flex items-center justify-center overflow-hidden relative min-h-0">
          <div
            className="absolute inset-0 flex items-center justify-center"
            style={{
              backgroundImage: `url(${images[currentImageIndex]})`,
              backgroundSize: "cover",
              backgroundPosition: "center",
              filter: "blur(20px)",
              opacity: 0.3,
            }}
          ></div>

          <img
            src={images[currentImageIndex] || "/placeholder.svg"}
            alt={`Image ${currentImageIndex + 1}`}
            className="max-h-full max-w-full object-contain transition-transform duration-200"
            style={{
              transform: `scale(${zoomLevel / 100}) rotate(${rotation}deg)`,
            }}
          />

          {/* Navigation buttons */}
          <button
            className="absolute left-4 h-10 w-10 p-0 bg-black/30 hover:bg-black/50 rounded-full flex items-center justify-center transition-colors"
            onClick={handlePrevImage}
          >
            <ChevronLeft className="h-6 w-6" />
          </button>

          <button
            className="absolute right-4 h-10 w-10 p-0 bg-black/30 hover:bg-black/50 rounded-full flex items-center justify-center transition-colors"
            onClick={handleNextImage}
          >
            <ChevronRight className="h-6 w-6" />
          </button>
        </div>

        {/* Status bar */}
        {currentProcess?.visibilityMode !== "presentation" && (
          <div className="flex items-center justify-between px-4 py-2 bg-[#1E1E1E] text-gray-400 text-xs border-t border-gray-700">
            <span>
              Image {currentImageIndex + 1} of {images.length}
            </span>
            <div className="flex items-center space-x-2">
              <button
                className="h-6 w-6 p-0 hover:bg-white/10 rounded-sm flex items-center justify-center transition-colors"
                onClick={handlePresentationModeToggle}
                title="Enter presentation mode (z-index 3000)"
              >
                <Maximize2 className="h-4 w-4" />
              </button>
            </div>
          </div>
        )}
      </Application>

      {/* Presentation Mode Overlay */}
      {currentProcess?.visibilityMode === "presentation" && (
        <div className="fixed inset-0 bg-[#2B2B2B] z-[3000] flex items-center justify-center">
          <div className="relative w-full h-full">
            {/* Background blur effect */}
            <div
              className="absolute inset-0 flex items-center justify-center"
              style={{
                backgroundImage: `url(${images[currentImageIndex]})`,
                backgroundSize: "cover",
                backgroundPosition: "center",
                filter: "blur(20px)",
                opacity: 0.3,
              }}
            ></div>

            {/* Main image */}
            <img
              src={images[currentImageIndex] || "/placeholder.svg"}
              alt={`Image ${currentImageIndex + 1}`}
              className="h-full w-full object-cover transition-transform duration-200"
              style={{
                transform: `scale(${zoomLevel / 100}) rotate(${rotation}deg)`,
              }}
            />

            {/* Navigation buttons */}
            <button
              className="absolute left-8 h-12 w-12 p-0 bg-black/50 hover:bg-black/70 rounded-full flex items-center justify-center transition-colors text-white"
              onClick={handlePrevImage}
            >
              <ChevronLeft className="h-7 w-7" />
            </button>

            <button
              className="absolute right-8 h-12 w-12 p-0 bg-black/50 hover:bg-black/70 rounded-full flex items-center justify-center transition-colors text-white"
              onClick={handleNextImage}
            >
              <ChevronRight className="h-7 w-7" />
            </button>

            {/* Fullscreen close button */}
            <button
              className="absolute top-8 right-8 h-12 w-12 p-0 bg-black/50 hover:bg-black/70 rounded-full flex items-center justify-center transition-colors text-white"
              onClick={handlePresentationModeToggle}
              title="Exit presentation mode"
            >
              <Maximize2 className="h-6 w-6" />
            </button>

            {/* Fullscreen image counter */}
            <div className="absolute top-8 left-8 bg-black/50 text-white text-lg px-4 py-2 rounded-full font-medium">
              {currentImageIndex + 1} / {images.length}
            </div>

            {/* Zoom and rotation controls */}
            <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 flex items-center space-x-4 bg-black/50 rounded-full px-6 py-3">
              <button
                className="h-10 w-10 p-0 hover:bg-white/20 rounded-full flex items-center justify-center transition-colors text-white"
                onClick={handleZoomOut}
              >
                <ZoomOut className="h-5 w-5" />
              </button>
              <span className="text-white text-lg font-medium min-w-[60px] text-center">
                {zoomLevel}%
              </span>
              <button
                className="h-10 w-10 p-0 hover:bg-white/20 rounded-full flex items-center justify-center transition-colors text-white"
                onClick={handleZoomIn}
              >
                <ZoomIn className="h-5 w-5" />
              </button>
              <button
                className="h-10 w-10 p-0 hover:bg-white/20 rounded-full flex items-center justify-center transition-colors text-white"
                onClick={handleRotateCounterClockwise}
              >
                <RotateCcw className="h-5 w-5" />
              </button>
              <button
                className="h-10 w-10 p-0 hover:bg-white/20 rounded-full flex items-center justify-center transition-colors text-white"
                onClick={handleRotateClockwise}
              >
                <RotateCw className="h-5 w-5" />
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}

export default Photos;

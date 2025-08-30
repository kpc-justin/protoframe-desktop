"use client";

import React, { useState } from "react";
import { Volume2 } from "lucide-react";
import { useProcesses } from "@/hooks/useProcesses";

interface AudioControlProps {
  className?: string;
  buttonClassName?: string;
  popupClassName?: string;
  direction?: "top" | "bottom";
}

export default function AudioControl({
  className = "",
  buttonClassName = "",
  popupClassName = "",
  direction = "top",
}: AudioControlProps) {
  const { hasFullscreenWindow } = useProcesses();
  const [showVolumePopup, setShowVolumePopup] = useState(false);

  const handleVolumeClick = () => {
    setShowVolumePopup(!showVolumePopup);
  };

  const handleCloseVolumePopup = () => {
    setShowVolumePopup(false);
  };

  // Determine popup positioning based on direction
  const getPopupPosition = () => {
    if (direction === "bottom") {
      return "absolute top-full right-0 mt-2";
    }
    // Default to top
    return "absolute bottom-full right-0 mb-2";
  };

  return (
    <div className={`relative ${className}`}>
      <button
        className={`hover:bg-white/10 rounded flex items-center justify-center transition-colors ${buttonClassName}`}
        onClick={handleVolumeClick}
      >
        <Volume2 className="h-4 w-4" />
      </button>

      {showVolumePopup && (
        <div
          className={`${getPopupPosition()} bg-[#202020] border border-[#303030] rounded-lg p-4 min-w-[200px] z-[1000] ${popupClassName}`}
        >
          <div className="text-sm mb-2 text-white">Volume</div>
          <input
            type="range"
            min="0"
            max="100"
            defaultValue="50"
            className="w-full accent-blue-500"
          />
          <button
            onClick={handleCloseVolumePopup}
            className="absolute top-2 right-2 text-white/60 hover:text-white text-lg leading-none"
          >
            ×
          </button>
        </div>
      )}
    </div>
  );
}

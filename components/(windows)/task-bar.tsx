"use client";

import React, { useState } from "react";
import { Search, Folder, Settings, Volume2, Presentation } from "lucide-react";
import Link from "next/link";

interface TaskBarProps {
  onStartClick: () => void;
  startActive: boolean;
  openWindows: { id: string; title: string }[];
  onWindowClick: (id: string) => void;
  pageName: string;
  onOpenApp: (appId: string, appName: string) => void;
  onSearchClick: () => void;
}

const TaskBar: React.FC<TaskBarProps> = ({
  onStartClick,
  startActive,
  openWindows,
  onWindowClick,
  pageName,
  onOpenApp,
  onSearchClick,
}) => {
  const [currentTime, setCurrentTime] = useState(new Date());
  const [showVolumePopup, setShowVolumePopup] = useState(false);

  // Update time every second
  React.useEffect(() => {
    const timer = setInterval(() => setCurrentTime(new Date()), 1000);
    return () => clearInterval(timer);
  }, []);

  const formatTime = (date: Date) => {
    return date.toLocaleTimeString([], {
      hour: "2-digit",
      minute: "2-digit",
      hour12: true,
    });
  };

  const formatDate = (date: Date) => {
    return date.toLocaleDateString([], {
      month: "numeric",
      day: "numeric",
      year: "numeric",
    });
  };

  const handleVolumeClick = () => {
    setShowVolumePopup(!showVolumePopup);
  };

  const getWindowIcon = (windowId: string) => {
    switch (windowId) {
      case "recycle-bin":
        return <div className="h-3 w-3 bg-blue-500 rounded-sm"></div>;
      case "this-pc":
        return <div className="h-3 w-3 bg-green-500 rounded-sm"></div>;
      case "edge":
        return <div className="h-3 w-3 bg-blue-400 rounded-sm"></div>;
      case "file-explorer":
        return <div className="h-3 w-3 bg-yellow-500 rounded-sm"></div>;
      case "settings":
        return <div className="h-3 w-3 bg-gray-500 rounded-sm"></div>;
      case "pitch-deck":
        return (
          <div className="h-3 w-3 bg-gradient-to-br from-orange-400 to-red-500 rounded-sm flex items-center justify-center text-white text-xs font-bold">
            P
          </div>
        );
      default:
        return <div className="h-3 w-3 bg-gray-400 rounded-sm"></div>;
    }
  };

  return (
    <div className="h-12 bg-[#202020]/85 backdrop-blur-md border-t border-[#303030] flex items-center px-2 z-50 text-white relative">
      {/* ProtoFrame Logo - Home Link */}
      <Link
        href="/mac"
        className="mr-4 flex items-center hover:opacity-80 transition-opacity"
      >
        <img
          src="/protoframe-dark.png"
          alt="ProtoFrame"
          className="h-6 w-auto"
        />
      </Link>

      {/* Main Controls */}
      <div className="flex-1 flex items-center justify-center gap-1">
        {/* Start Button */}
        <button
          className={`rounded-md hover:bg-white/20 ${
            startActive ? "bg-black/10" : ""
          } flex items-center justify-center w-8 h-8 transition-colors`}
          onClick={onStartClick}
        >
          <div className="w-6 h-6 flex items-center justify-center">
            <img
              src="/protoframe-brandmark.png"
              alt="Start"
              className="max-h-full max-w-full object-contain"
            />
          </div>
        </button>

        {/* Search Button */}
        <button
          className="rounded-md hover:bg-white/20 flex items-center justify-center w-8 h-8 transition-colors"
          onClick={onSearchClick}
        >
          <Search className="h-5 w-5" />
        </button>

        {/* Divider */}
        <div className="h-6 mx-1 border-r border-gray-500"></div>

        {/* File Explorer */}
        <button
          className="rounded-md hover:bg-white/20 flex items-center justify-center w-8 h-8 transition-colors"
          onClick={() => onOpenApp("file-explorer", "File Explorer")}
        >
          <Folder className="h-5 w-5" />
        </button>

        {/* Pitch Deck */}
        <button
          className="rounded-md hover:bg-white/20 flex items-center justify-center w-8 h-8 transition-colors"
          onClick={() => onOpenApp("pitch-deck", "Pitch Deck")}
          title="Pitch Deck"
        >
          <div className="h-5 w-5 bg-gradient-to-br from-orange-400 to-red-500 rounded flex items-center justify-center text-white text-xs font-bold">
            P
          </div>
        </button>

        {/* Settings */}
        <button
          className="rounded-md hover:bg-white/20 flex items-center justify-center w-8 h-8 transition-colors"
          onClick={() => onOpenApp("settings", "Settings")}
        >
          <Settings className="h-5 w-5" />
        </button>

        {/* Open Windows */}
        {openWindows.map((window) => (
          <button
            key={window.id}
            className="rounded-md hover:bg-white/20 bg-black/5 flex items-center justify-center w-8 h-8 transition-colors"
            onClick={() => onWindowClick(window.id)}
            title={window.title}
          >
            <div className="h-5 w-5 flex items-center justify-center">
              {getWindowIcon(window.id)}
            </div>
          </button>
        ))}
      </div>

      {/* System Tray */}
      <div className="flex items-center gap-2">
        {/* Volume Control */}
        <div className="relative">
          <button
            className="rounded-md hover:bg-white/20 flex items-center justify-center w-8 h-8 transition-colors"
            onClick={handleVolumeClick}
          >
            <Volume2 className="h-4 w-4" />
          </button>

          {showVolumePopup && (
            <div className="absolute bottom-full right-0 mb-2 bg-[#202020] border border-[#303030] rounded-lg p-4 min-w-[200px]">
              <div className="text-sm mb-2">Volume</div>
              <input
                type="range"
                min="0"
                max="100"
                defaultValue="50"
                className="w-full accent-blue-500"
              />
            </div>
          )}
        </div>

        {/* Clock */}
        <button className="rounded-md hover:bg-white/20 flex flex-col items-center justify-center px-3 h-8 transition-colors">
          <div className="text-xs font-medium leading-none">
            {formatTime(currentTime)}
          </div>
          <div className="text-xs opacity-80 leading-none">
            {formatDate(currentTime)}
          </div>
        </button>
      </div>
    </div>
  );
};

export default TaskBar;

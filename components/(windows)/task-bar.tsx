"use client";

import React, { useState } from "react";
import { Search, Folder, Settings, Volume2, Presentation } from "lucide-react";
import Link from "next/link";
import { useProcesses } from "@/context/PFDesktopContext";

interface TaskBarProps {
  onStartClick: () => void;
  startActive: boolean;
  onWindowClick: (id: string) => void;
  pageName: string;
  onOpenApp: (appId: string, appName: string) => void;
  onSearchClick: () => void;
}

const TaskBar: React.FC<TaskBarProps> = ({
  onStartClick,
  startActive,
  onWindowClick,
  pageName,
  onOpenApp,
  onSearchClick,
}) => {
  const { processes, hasFullscreenWindow, restoreProcess, focusProcess } =
    useProcesses();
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

  const handleWindowClick = (processId: string) => {
    const process = processes.find((p) => p.id === processId);

    if (process) {
      if (process.isMinimized) {
        // If minimized, restore it
        restoreProcess(processId);
      } else {
        // If not minimized, focus it (bring to front)
        focusProcess(processId);
      }
    }
  };

  const handleDockAppClick = (appId: string) => {
    const process = processes.find((p) => p.id === appId);

    if (process) {
      if (process.isMinimized) {
        // If minimized, restore it
        restoreProcess(appId);
      } else {
        // If not minimized, focus it (bring to front)
        focusProcess(appId);
      }
    } else {
      // If not open, open it
      onOpenApp(
        appId,
        appId === "file-explorer"
          ? "File Explorer"
          : appId === "pitch-deck"
          ? "Pitch Deck"
          : appId === "settings"
          ? "Settings"
          : appId
      );
    }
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
    <div
      className={`h-12 bg-[#202020]/85 backdrop-blur-md border-t border-[#303030] flex items-center px-2 text-white relative ${
        hasFullscreenWindow() ? "z-[9998]" : "z-[9999]"
      }`}
    >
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
          onClick={() => handleDockAppClick("file-explorer")}
        >
          <Folder className="h-5 w-5" />
        </button>

        {/* Pitch Deck */}
        <button
          className="rounded-md hover:bg-white/20 flex items-center justify-center w-8 h-8 transition-colors"
          onClick={() => handleDockAppClick("pitch-deck")}
          title="Pitch Deck"
        >
          <div className="h-5 w-5 bg-gradient-to-br from-orange-400 to-red-500 rounded flex items-center justify-center text-white text-xs font-bold">
            P
          </div>
        </button>

        {/* Settings */}
        <button
          className="rounded-md hover:bg-white/20 flex items-center justify-center w-8 h-8 transition-colors"
          onClick={() => handleDockAppClick("settings")}
        >
          <Settings className="h-5 w-5" />
        </button>

        {/* Open Windows */}
        {processes.map((process) => (
          <button
            key={process.id}
            className="rounded-md hover:bg-white/20 bg-black/5 flex items-center justify-center w-8 h-8 transition-colors"
            onClick={() => handleWindowClick(process.id)}
            title={process.title}
          >
            <div className="h-5 w-5 flex items-center justify-center">
              {getWindowIcon(process.id)}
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
            <div
              className={`absolute bottom-full right-0 mb-2 bg-[#202020] border border-[#303030] rounded-lg p-4 min-w-[200px] ${
                hasFullscreenWindow() ? "z-[9999]" : "z-[10000]"
              }`}
            >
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

        {/* Keyboard Shortcut Indicator */}
        <div
          className="rounded-md bg-black/20 flex items-center justify-center px-2 h-8 text-xs opacity-60 cursor-help"
          title="Ctrl+Shift+V to bring window into view"
        >
          Ctrl+Shift+V
        </div>
      </div>
    </div>
  );
};

export default TaskBar;

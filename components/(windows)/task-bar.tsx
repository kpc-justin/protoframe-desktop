"use client";

import React, { useState, useEffect } from "react";
import { Search, Folder, Settings } from "lucide-react";
import { useProcesses } from "@/hooks/useProcesses";
import { useSettings } from "@/hooks/useSettings";
import StartMenu from "./start-menu";
import AudioControl from "@/components/audio-control";
import PlatformSwitchButton from "@/components/platform-switch-button";
import { GuidedFlowTrigger } from "@/components/guided-flow-trigger";
import {
  windowsAppRegistry,
  type WindowsAppId,
} from "@/components/registry/windows-registry";

interface TaskBarProps {
  pageName?: string;
}

const TaskBar: React.FC<TaskBarProps> = ({ pageName }) => {
  const {
    processes,
    hasFullscreenWindow,
    setProcessVisibility,
    focusProcess,
    addProcess,
  } = useProcesses();
  const { getZoomStyles, zoomFactor } = useSettings();

  const [currentTime, setCurrentTime] = useState(new Date());
  const [showStartMenu, setShowStartMenu] = useState(false);

  // Update time every second
  React.useEffect(() => {
    const timer = setInterval(() => setCurrentTime(new Date()), 1000);
    return () => clearInterval(timer);
  }, []);

  // Add keyboard shortcut listener for Ctrl+K
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if ((e.ctrlKey || e.metaKey) && e.key === "k") {
        e.preventDefault();
        setShowStartMenu(true);
      }
    };

    document.addEventListener("keydown", handleKeyDown);
    return () => document.removeEventListener("keydown", handleKeyDown);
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

  const handleStartClick = () => {
    setShowStartMenu(!showStartMenu);
  };

  const handleStartMenuClose = () => {
    setShowStartMenu(false);
  };

  const handleStartMenuNavigate = (path: string, pageName: string) => {
    // Handle navigation if needed
    console.log("Navigate to:", path, pageName);
  };

  const handleStartMenuOpenApp = (appId: string, appName: string) => {
    // Check if app is already open
    const existingProcess = processes.find((p) => p.id === appId);

    if (existingProcess) {
      // If minimized, restore it
      if (existingProcess.visibilityMode === "minimized") {
        setProcessVisibility(appId, "normal");
      }
      // Focus the existing process
      focusProcess(appId);
    } else {
      // Get component from registry
      const AppComponent = windowsAppRegistry[appId as WindowsAppId];

      if (AppComponent) {
        const newProcess = {
          id: appId,
          title: appName,
          type: "app" as const,
          component: <AppComponent processId={appId} />,
          isFocused: true,
          visibilityMode: "normal" as const,
          position: { x: 100, y: 100 },
          size: { width: 800, height: 600 },
          defaultSize: { width: 800, height: 600 },
          defaultPosition: { x: 100, y: 100 },
        };

        addProcess(newProcess);
      } else {
        console.error(`Unknown app ID: ${appId}`);
      }
    }
  };

  const handleSearchClick = () => {
    setShowStartMenu(true);
  };

  const handleWindowClick = (processId: string) => {
    const process = processes.find((p) => p.id === processId);

    if (process) {
      if (process.visibilityMode === "minimized") {
        // If minimized, restore it to normal
        setProcessVisibility(processId, "normal");
      } else if (
        process.visibilityMode === "fullscreen" ||
        process.visibilityMode === "presentation"
      ) {
        // If fullscreen/presentation, restore to normal
        setProcessVisibility(processId, "normal");
      } else {
        // If normal, focus it (bring to front)
        focusProcess(processId);
      }
    }
  };

  const handleDockAppClick = (appId: string) => {
    const process = processes.find((p) => p.id === appId);

    if (process) {
      if (process.visibilityMode === "minimized") {
        // If minimized, restore it to normal
        setProcessVisibility(appId, "normal");
      } else if (
        process.visibilityMode === "fullscreen" ||
        process.visibilityMode === "presentation"
      ) {
        // If fullscreen/presentation, restore to normal
        setProcessVisibility(appId, "normal");
      } else {
        // If normal, focus it (bring to front)
        focusProcess(appId);
      }
    } else {
      // If not open, open it
      handleStartMenuOpenApp(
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
      case "share":
        return (
          <div className="h-3 w-3 bg-gradient-to-br from-blue-500 to-purple-600 rounded-sm flex items-center justify-center text-white text-xs">
            📡
          </div>
        );
      default:
        return <div className="h-3 w-3 bg-gray-400 rounded-sm"></div>;
    }
  };

  return (
    <>
      <div
        className={`h-12 bg-gray-200/85 dark:bg-[#202020]/85 backdrop-blur-md border-t border-gray-300 dark:border-[#303030] flex items-center px-2 text-gray-800 dark:text-white fixed bottom-0 left-0 right-0 z-[1000] taskbar`}
        style={{
          ...getZoomStyles(),
          transformOrigin: "bottom left",
          width: `${100 / zoomFactor}vw`,
        }}
        data-taskbar
      >
        {/* ProtoFrame Logo - Platform Switch */}
        <PlatformSwitchButton
          targetPlatform="mac"
          className="mr-4 flex items-center"
        >
          <img
            src="/protoframe-dark.png"
            alt="ProtoFrame"
            className="h-6 w-auto dark:hidden"
          />
          <img
            src="/protoframe-dark.png"
            alt="ProtoFrame"
            className="h-6 w-auto hidden dark:block"
          />
        </PlatformSwitchButton>

        {/* Main Controls */}
        <div className="flex-1 flex items-center justify-center gap-1">
          {/* Start Button */}
          <button
            className={`rounded-md hover:bg-gray-300/50 dark:hover:bg-white/20 ${
              showStartMenu ? "bg-gray-300/50 dark:bg-black/10" : ""
            } flex items-center justify-center w-8 h-8 transition-colors`}
            onClick={handleStartClick}
            data-start-menu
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
            className="rounded-md hover:bg-gray-300/50 dark:hover:bg-white/20 flex items-center justify-center w-8 h-8 transition-colors"
            onClick={handleSearchClick}
            title="Start Menu (Ctrl+K)"
          >
            <Search className="h-5 w-5" />
          </button>

          {/* Divider */}
          <div className="h-6 mx-1 border-r border-gray-400 dark:border-gray-500"></div>

          {/* File Explorer */}
          <button
            className="rounded-md hover:bg-gray-300/50 dark:hover:bg-white/20 flex items-center justify-center w-8 h-8 transition-colors"
            onClick={() => handleDockAppClick("file-explorer")}
          >
            <Folder className="h-5 w-5" />
          </button>

          {/* Settings */}
          <button
            className="rounded-md hover:bg-gray-300/50 dark:hover:bg-white/20 flex items-center justify-center w-8 h-8 transition-colors"
            onClick={() => handleDockAppClick("settings")}
          >
            <Settings className="h-5 w-5" />
          </button>

          {/* Guided Flow Trigger */}
          <GuidedFlowTrigger
            variant="icon"
            osType="windows"
            className="rounded-md hover:bg-gray-300/50 dark:hover:bg-white/20 flex items-center justify-center w-8 h-8 transition-colors"
            data-guided-tour-trigger
          >
            <span className="text-sm" title="Take a tour">
              🎯
            </span>
          </GuidedFlowTrigger>

          {/* Open Windows */}
          {processes.map((process) => (
            <button
              key={process.id}
              className="rounded-md hover:bg-gray-300/50 dark:hover:bg-white/20 bg-gray-300/30 dark:bg-black/5 flex items-center justify-center w-8 h-8 transition-colors"
              onClick={() => handleWindowClick(process.id)}
              title={process.title}
              data-app={process.id}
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
          <AudioControl buttonClassName="w-8 h-8" />

          {/* Clock */}
          <button className="rounded-md hover:bg-gray-300/50 dark:hover:bg-white/20 flex flex-col items-center justify-center px-3 h-8 transition-colors">
            <div className="text-xs font-medium leading-none">
              {formatTime(currentTime)}
            </div>
            <div className="text-xs opacity-80 leading-none">
              {formatDate(currentTime)}
            </div>
          </button>
        </div>
      </div>

      {/* Start Menu */}
      {showStartMenu && (
        <StartMenu
          onClose={handleStartMenuClose}
          onNavigate={handleStartMenuNavigate}
          onOpenApp={handleStartMenuOpenApp}
          focusSearch={true}
        />
      )}
    </>
  );
};

export default TaskBar;

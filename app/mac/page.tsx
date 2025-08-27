"use client";

import React, { useState, useEffect } from "react";
import Dock from "@/components/(mac)/dock";
import Menubar from "@/components/(mac)/menu-bar";
import { useBackground, useProcesses } from "@/context/PFDesktopContext";
import About from "@/components/about";
import PitchDeck from "@/components/pitch-deck";
import MacTitleBar from "@/components/(mac)/title-bar";
import Application from "@/components/application";

export default function MacPage() {
  const [openWindows, setOpenWindows] = useState<
    { id: string; title: string }[]
  >([]);
  const [pageName, setPageName] = useState("Mac Desktop");
  const [focusedApp, setFocusedApp] = useState<string | null>(null);

  const { getBackgroundStyle, getBackgroundImage } = useBackground();
  const {
    processes,
    addProcess,
    removeProcess,
    focusProcess,
    updateProcessPosition,
    maximizeProcess,
  } = useProcesses();

  const handleWindowClick = (id: string) => {
    // Handle window focus/click
    console.log("Window clicked:", id);
    focusProcess(id);
  };

  const handleOpenApp = (appId: string, appName: string) => {
    // Handle opening apps
    console.log("Opening app:", appId, appName);
    setFocusedApp(appId);

    // Check if app is already open
    const existingProcess = processes.find((p) => p.id === appId);
    if (existingProcess) {
      focusProcess(appId);
      return;
    }

    // Create new process based on app type
    let component: React.ReactNode;
    switch (appId) {
      case "about":
        component = <About />;
        break;
      case "pitch-deck":
        component = <PitchDeck />;
        break;
      default:
        component = <div className="p-8 text-center">App: {appName}</div>;
    }

    addProcess({
      id: appId,
      title: appName,
      type: "app",
      component,
      isFocused: true,
      isMinimized: false,
      isMaximized: false,
      position: { x: 100, y: 100 },
      size: { width: 800, height: 600 },
      defaultPosition: { x: 100, y: 100 },
      defaultSize: { width: 800, height: 600 },
    });

    // Update open windows for dock
    setOpenWindows((prev) => [...prev, { id: appId, title: appName }]);
  };

  const handleSearchClick = () => {
    // Handle search functionality
    console.log("Search clicked");
  };

  const handleCloseApp = (appId: string) => {
    removeProcess(appId);
    setOpenWindows((prev) => prev.filter((w) => w.id !== appId));
    if (focusedApp === appId) {
      setFocusedApp(null);
    }
  };

  const handlePositionChange = (processId: string, x: number, y: number) => {
    // Ensure window stays within viewport bounds
    const process = processes.find((p) => p.id === processId);
    if (!process) return;

    const maxX = window.innerWidth - process.size.width;
    const maxY = window.innerHeight - process.size.height;

    const clampedX = Math.max(0, Math.min(x, maxX));
    const clampedY = Math.max(0, Math.min(y, maxY));

    // Update process position in context
    updateProcessPosition(processId, clampedX, clampedY);
  };

  // Remove handleResize - Application component handles this

  return (
    <div
      className={`h-screen flex flex-col text-gray-300 overflow-hidden ${getBackgroundStyle()}`}
      style={getBackgroundImage()}
    >
      {/* Menu Bar at Top */}
      <Menubar
        onStartClick={() => {}}
        startActive={false}
        openWindows={openWindows}
        onWindowClick={handleWindowClick}
        pageName={pageName}
        onOpenApp={handleOpenApp}
        onSearchClick={handleSearchClick}
        focusedApp={focusedApp}
      />

      {/* Main Content Area */}
      <div className="flex-1 relative pt-6">
        {/* Desktop Content */}
        <div className="absolute inset-0 pt-6">Test</div>

        {/* Render Open Processes as Windows */}
        {processes.map((process) => (
          <div
            key={process.id}
            className={`absolute ${process.isMinimized ? "hidden" : ""}`}
            style={{
              left: process.position.x,
              top: process.position.y,
              width: process.size.width,
              height: process.size.height,
              zIndex: process.zIndex,
            }}
          >
            <div className="bg-white rounded-lg shadow-2xl overflow-hidden">
              {/* Application component wraps both title bar and content */}
              <Application
                className="w-full h-full"
                isResizable={true}
                processId={process.id}
                currentSize={process.size}
              >
                {/* Window Title Bar */}
                <MacTitleBar
                  title={process.title}
                  showTrafficLights={true}
                  showLogo={false}
                  onClose={() => handleCloseApp(process.id)}
                  onMinimize={() => {
                    /* TODO: Implement minimize */
                  }}
                  onMaximize={() => maximizeProcess(process.id)}
                  onPositionChange={(x, y) =>
                    handlePositionChange(process.id, x, y)
                  }
                />

                {/* App Content */}
                <div className="w-full h-full">{process.component}</div>
              </Application>
            </div>
          </div>
        ))}
      </div>

      {/* Dock at Bottom */}
      <Dock
        openWindows={openWindows}
        onWindowClick={handleWindowClick}
        onOpenApp={handleOpenApp}
      />
    </div>
  );
}

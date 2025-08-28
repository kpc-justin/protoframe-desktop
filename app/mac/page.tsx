"use client";

import React, { useState, useEffect } from "react";
import Dock from "@/components/(mac)/dock";
import Menubar from "@/components/(mac)/menu-bar";
import SpotlightSearch from "@/components/(mac)/spotlight";
import { useBackground } from "@/hooks/useBackground";
import { useProcesses } from "@/hooks/useProcesses";
import About from "@/components/about";
import PitchDeck from "@/components/pitch-deck";
import Share from "@/components/share";
import Photos from "@/components/photos";

export default function MacPage() {
  const [pageName, setPageName] = useState("Mac Desktop");
  const [focusedApp, setFocusedApp] = useState<string | null>(null);
  const [showSpotlight, setShowSpotlight] = useState(false);

  const { getBackgroundStyle, getBackgroundImage } = useBackground();
  const {
    processes,
    addProcess,
    removeProcess,
    focusProcess,
    updateProcessPosition,
    bringWindowIntoView,
    setOSType,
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
        component = <About processId={appId} />;
        break;
      case "pitch-deck":
        component = <PitchDeck processId={appId} />;
        break;
      case "share":
        component = <Share processId={appId} />;
        break;
      case "photos":
        component = <Photos processId={appId} />;
        break;
      default:
        component = (
          <div className="p-8 text-center h-full flex items-center justify-center">
            App: {appName}
          </div>
        );
    }

    // Calculate dynamic window size based on viewport
    const viewportWidth = window.innerWidth;
    const viewportHeight = window.innerHeight;
    const windowWidth = Math.min(Math.max(800, viewportWidth * 0.7), 1200);
    const windowHeight = Math.min(Math.max(600, viewportHeight * 0.7), 800);

    addProcess({
      id: appId,
      title: appName,
      type: "app",
      component,
      isFocused: true,
      visibilityMode: "normal",
      position: { x: 100, y: 100 },
      size: { width: windowWidth, height: windowHeight },
      defaultPosition: { x: 100, y: 100 },
      defaultSize: { width: windowWidth, height: windowHeight },
    });
  };

  const handleSearchClick = () => {
    setShowSpotlight(true);
  };

  const handleSpotlightClose = () => {
    setShowSpotlight(false);
  };

  const handleCloseApp = (appId: string) => {
    removeProcess(appId);
    if (focusedApp === appId) {
      setFocusedApp(null);
    }
  };

  const handlePositionChange = (processId: string, x: number, y: number) => {
    // Allow windows to be dragged outside the viewport bounds
    updateProcessPosition(processId, x, y);
  };

  // Set OS type when page loads
  useEffect(() => {
    setOSType("mac");
  }, [setOSType]);

  // Add keyboard shortcut to bring focused window back into view
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      // Ctrl/Cmd + Shift + V to bring focused window into view
      if ((e.ctrlKey || e.metaKey) && e.shiftKey && e.key === "V") {
        if (focusedApp) {
          bringWindowIntoView(focusedApp);
        }
      }
    };

    document.addEventListener("keydown", handleKeyDown);
    return () => document.removeEventListener("keydown", handleKeyDown);
  }, [focusedApp, bringWindowIntoView]);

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
        onWindowClick={handleWindowClick}
        pageName={pageName}
        onOpenApp={handleOpenApp}
        focusedApp={focusedApp}
        appConfigs={{}}
        onSearchClick={handleSearchClick}
      />

      {/* Main Content Area */}
      <div className="flex-1 relative pt-6">
        {/* Render Open Processes as Windows */}
        {processes.map((process) => (
          <div
            key={process.id}
            className={`absolute ${
              process.visibilityMode === "minimized" ? "hidden" : ""
            }`}
            style={{
              left: process.position.x,
              top: process.position.y,
              width: process.size.width,
              height: process.size.height,
              zIndex: process.zIndex,
            }}
          >
            <div className="bg-white rounded-lg shadow-2xl overflow-hidden">
              {/* App Content - each app component handles its own Application wrapper and title bar */}
              {process.component}
            </div>
          </div>
        ))}
      </div>

      {/* Dock at Bottom */}
      <Dock onOpenApp={handleOpenApp} />

      {/* Spotlight Search */}
      <SpotlightSearch
        onClose={handleSpotlightClose}
        onNavigate={() => {}}
        onOpenApp={handleOpenApp}
        isOpen={showSpotlight}
      />
    </div>
  );
}

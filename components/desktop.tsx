"use client";

import React, { useEffect } from "react";
import { useProcesses } from "@/hooks/useProcesses";
import { useBackground } from "@/hooks/useBackground";
import { useSpotlight } from "@/hooks/useSpotlight";
import { useSettings } from "@/hooks/useSettings";
import SpotlightSearch from "./(mac)/spotlight";
import { preloadWindowsApps } from "./registry/windows-registry";

import MenuBar from "./(mac)/menu-bar";
import Dock from "./(mac)/dock";
import { preloadMacApps } from "./registry/mac-registry";

interface DesktopProps {
  osType: "mac" | "windows";
  children?: React.ReactNode;
}

export default function Desktop({ osType, children }: DesktopProps) {
  const { processes, switchOS, bringWindowIntoView } = useProcesses();
  const { getBackgroundStyle, getBackgroundImage } = useBackground();
  const { showSpotlight, setShowSpotlight } = useSpotlight();
  const { getZoomStyles } = useSettings();

  // Set OS type when component mounts
  useEffect(() => {
    switchOS(osType);
  }, [osType, switchOS]);

  // Preload Windows apps when Windows OS is selected
  useEffect(() => {
    if (osType === "windows") {
      preloadWindowsApps();
    } else if (osType === "mac") {
      preloadMacApps();
    }
  }, [osType]);

  // Add keyboard shortcut to bring focused window back into view
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      // Ctrl/Cmd + Shift + V to bring focused window into view
      if ((e.ctrlKey || e.metaKey) && e.shiftKey && e.key === "V") {
        // Find the focused process
        const focusedProcess = processes.find((p) => p.isFocused);
        if (focusedProcess) {
          bringWindowIntoView(focusedProcess.id);
        }
      }
    };

    document.addEventListener("keydown", handleKeyDown);
    return () => document.removeEventListener("keydown", handleKeyDown);
  }, [processes, bringWindowIntoView]);

  return (
    <div
      className={`h-screen w-screen flex flex-col overflow-hidden relative ${getBackgroundStyle()}`}
      style={getBackgroundImage()}
    >
      {/* Zoomable content container - ONLY for desktop content, not UI elements */}
      <div className="desktop-container flex-1 relative">
        {/* OS-specific content from pages */}
        {children}

        {/* Process Windows - rendered on top of page content */}
        {processes.map((process) => (
          <div
            key={process.id}
            className={`absolute process-window ${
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
            <div
              className="bg-white rounded-lg shadow-2xl overflow-hidden"
              style={getZoomStyles()}
            >
              {/* App Content - each app component handles its own Application wrapper and title bar */}
              {process.component}
            </div>
          </div>
        ))}

        {/* Spotlight Search for Mac */}
        {osType === "mac" && <SpotlightSearch isOpen={showSpotlight} />}
      </div>
    </div>
  );
}

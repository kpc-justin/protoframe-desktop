"use client";

import { useEffect } from "react";
import Desktop from "@/components/desktop";
import TaskBar from "@/components/(windows)/task-bar";
import { preloadWindowsApps } from "@/components/registry/windows-registry";

export default function WindowsPage() {
  // Preload Windows apps on page render
  useEffect(() => {
    preloadWindowsApps();
  }, []);

  return (
    <Desktop osType="windows">
      {/* Windows-specific UI layout */}
      <div className="h-screen flex flex-col text-white overflow-hidden">
        {/* Main Content Area - This gets zoomed */}
        <div className="flex-1 relative">
          {/* Desktop content can go here */}
        </div>
      </div>

      {/* Taskbar at Bottom - This stays fixed and unzoomed */}
      <TaskBar pageName="Windows Desktop" />
    </Desktop>
  );
}

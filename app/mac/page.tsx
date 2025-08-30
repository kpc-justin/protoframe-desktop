"use client";

import { useEffect } from "react";
import Desktop from "@/components/desktop";
import Menubar from "@/components/(mac)/menu-bar";
import Dock from "@/components/(mac)/dock";
import { preloadMacApps } from "@/components/registry/mac-registry";

export default function MacPage() {
  // Preload macOS apps on page render
  useEffect(() => {
    preloadMacApps();
  }, []);

  return (
    <Desktop osType="mac">
      {/* Mac-specific UI layout */}
      <div className="h-screen flex flex-col text-gray-300 overflow-hidden">
        {/* Menu Bar at Top */}
        <Menubar pageName="Mac Desktop" appConfigs={{}} />

        {/* Main Content Area */}
        <div className="flex-1 relative pt-6">
          {/* Desktop content can go here */}
        </div>

        {/* Dock at Bottom */}
        <Dock />
      </div>
    </Desktop>
  );
}

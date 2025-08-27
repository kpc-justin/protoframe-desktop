"use client";

import { Search, Volume2 } from "lucide-react";
import { useState } from "react";
import Link from "next/link";
import { useProcesses } from "@/context/PFDesktopContext";

interface MenubarProps {
  onStartClick: () => void;
  startActive: boolean;
  onWindowClick: (id: string) => void;
  pageName: string;
  onOpenApp: (appId: string, appName: string) => void;
  onSearchClick: () => void;
  focusedApp?: string | null;
  appConfigs?: any;
}

export default function Menubar({
  onStartClick,
  startActive,
  onWindowClick,
  pageName,
  onOpenApp,
  onSearchClick,
  focusedApp,
  appConfigs,
}: MenubarProps) {
  const { processes, hasFullscreenWindow } = useProcesses();
  const [showVolumePopup, setShowVolumePopup] = useState(false);

  const handleVolumeClick = () => {
    setShowVolumePopup(!showVolumePopup);
  };

  const handleCloseVolumePopup = () => {
    setShowVolumePopup(false);
  };

  // Get the focused app's menu items
  const getFocusedAppMenus = () => {
    if (!focusedApp || !appConfigs) {
      return ["ProtoFrame", "File", "Edit", "View", "Window", "Help"];
    }

    const appConfig = appConfigs[focusedApp];
    if (!appConfig) {
      return ["ProtoFrame", "File", "Edit", "View", "Window", "Help"];
    }

    // Define menu items for each app
    const appMenus: { [key: string]: string[] } = {
      about: ["About ProtoFrame", "File", "Edit", "View", "Window", "Help"],
      finder: ["Finder", "File", "Edit", "View", "Go", "Window", "Help"],
      photos: ["Photos", "File", "Edit", "Image", "View", "Window", "Help"],
      "pitch-deck": [
        "Pitch Deck",
        "File",
        "Edit",
        "Insert",
        "Slide",
        "View",
        "Window",
        "Help",
      ],
      "sign-up": [
        "Sign Up",
        "File",
        "Edit",
        "View",
        "Bookmarks",
        "Window",
        "Help",
      ],
      share: ["Share", "File", "Edit", "View", "Window", "Help"],
      settings: [
        "System Preferences",
        "File",
        "Edit",
        "View",
        "Window",
        "Help",
      ],
      "word-editor": [
        "Pages",
        "File",
        "Edit",
        "Insert",
        "Format",
        "View",
        "Window",
        "Help",
      ],
    };

    return (
      appMenus[focusedApp] || [
        "ProtoFrame",
        "File",
        "Edit",
        "View",
        "Window",
        "Help",
      ]
    );
  };

  const menuItems = getFocusedAppMenus();

  return (
    <div
      className={`h-6 bg-black/30 backdrop-blur-xl border-b border-white/10 flex items-center px-4 text-white text-sm fixed top-0 left-0 right-0 ${
        hasFullscreenWindow() ? "z-[9998]" : "z-[9999]"
      }`}
    >
      <div className="flex items-center space-x-6">
        <div className="flex items-center space-x-1">
          <Link href="/windows" className="hover:opacity-80 transition-opacity">
            <img
              src="/protoframe-dark.png"
              alt="ProtoFrame"
              className="h-4 w-auto"
            />
          </Link>
        </div>
        {menuItems.slice(1).map((item, index) => (
          <span key={index}>{item}</span>
        ))}
      </div>

      <div className="flex-1"></div>

      <div className="flex items-center space-x-4">
        <button
          className="h-5 w-5 p-0 hover:bg-white/10 rounded flex items-center justify-center"
          onClick={onSearchClick}
          title="Spotlight Search (⌘Space)"
        >
          <Search className="h-4 w-4" />
        </button>
        <div className="relative">
          <button
            className="h-5 w-5 p-0 hover:bg-white/10 rounded flex items-center justify-center"
            onClick={handleVolumeClick}
          >
            <Volume2 className="h-4 w-4" />
          </button>
          {showVolumePopup && (
            <div
              className={`absolute top-full right-0 mt-2 bg-black/80 border border-white/20 rounded-lg p-4 min-w-[200px] ${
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
              <button
                onClick={handleCloseVolumePopup}
                className="absolute top-2 right-2 text-white/60 hover:text-white"
              >
                ×
              </button>
            </div>
          )}
        </div>
        <div className="text-xs">
          {new Date().toLocaleTimeString([], {
            hour: "2-digit",
            minute: "2-digit",
            hour12: true,
          })}
        </div>
        <div
          className="text-xs text-white/60 ml-2"
          title="⌘⇧V to bring window into view"
        >
          ⌘⇧V
        </div>
      </div>
    </div>
  );
}

"use client";

import { Search } from "lucide-react";
import { useEffect } from "react";
import { useProcesses } from "@/hooks/useProcesses";
import { useSpotlight } from "@/hooks/useSpotlight";
import { useSettings } from "@/hooks/useSettings";
import AudioControl from "@/components/audio-control";
import PlatformSwitchButton from "@/components/platform-switch-button";
import { GuidedFlowTrigger } from "@/components/guided-flow-trigger";

interface MenubarProps {
  pageName?: string;
  appConfigs?: any;
}

export default function Menubar({ pageName, appConfigs }: MenubarProps) {
  const {
    processes,
    hasFullscreenWindow,
    focusProcess,
    setProcessVisibility,
    addProcess,
  } = useProcesses();
  const { setShowSpotlight } = useSpotlight();
  const { getZoomStyles } = useSettings();

  // Add keyboard shortcut listener for Cmd+K
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key === "k") {
        e.preventDefault();
        handleSearchClick();
      }
    };

    document.addEventListener("keydown", handleKeyDown);
    return () => document.removeEventListener("keydown", handleKeyDown);
  }, []);

  // Internal handlers
  const handleSearchClick = () => {
    // Open spotlight using context
    setShowSpotlight(true);
  };

  const handleWindowClick = (id: string) => {
    const process = processes.find((p) => p.id === id);

    if (process) {
      if (process.visibilityMode === "minimized") {
        // If minimized, restore it to normal
        setProcessVisibility(id, "normal");
      } else if (
        process.visibilityMode === "fullscreen" ||
        process.visibilityMode === "presentation"
      ) {
        // If fullscreen/presentation, restore to normal
        setProcessVisibility(id, "normal");
      } else {
        // If normal, focus it (bring to front)
        focusProcess(id);
      }
    }
  };

  const handleOpenApp = (appId: string, appName: string) => {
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
      // Import and create new process dynamically
      import(`@/components/${appId}`)
        .then((module) => {
          const AppComponent = module.default;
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
        })
        .catch((error) => {
          console.error(`Failed to load app ${appId}:`, error);
        });
    }
  };

  // Get the focused app's menu items
  const getFocusedAppMenus = () => {
    // Get the focused app from processes instead of prop
    const currentFocusedApp = processes.find((p) => p.isFocused)?.id;

    if (!currentFocusedApp || !appConfigs) {
      return ["ProtoFrame", "File", "Edit", "View", "Window", "Help"];
    }

    const appConfig = appConfigs[currentFocusedApp];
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
      appMenus[currentFocusedApp] || [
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
    <>
      <div
        className={`h-6 bg-black/30 backdrop-blur-xl border-b border-white/10 flex items-center px-4 text-white text-sm fixed top-0 left-0 right-0 z-[1000] taskbar zoom-component`}
        data-zoom="true"
        data-menu-bar
      >
        <div className="flex items-center space-x-6">
          <div className="flex items-center space-x-1">
            <PlatformSwitchButton
              targetPlatform="windows"
              className="hover:opacity-80 transition-opacity"
            >
              <img
                src="/protoframe-mac-dark.png"
                alt="ProtoFrame"
                className="h-4 w-auto"
              />
            </PlatformSwitchButton>
          </div>
          {menuItems.slice(1).map((item, index) => (
            <span key={index}>{item}</span>
          ))}
        </div>

        <div className="flex-1"></div>

        <div className="flex items-center space-x-4">
          <button
            className="h-5 w-5 p-0 hover:bg-white/10 rounded flex items-center justify-center"
            onClick={handleSearchClick}
            title="Spotlight Search (⌘K)"
          >
            <Search className="h-4 w-4" />
          </button>

          {/* Guided Flow Trigger */}
          <GuidedFlowTrigger
            variant="icon"
            osType="mac"
            className="h-5 w-5 p-0 hover:bg-white/10 rounded flex items-center justify-center"
            data-guided-tour-trigger
          >
            <span className="text-xs" title="Take a tour">
              🎯
            </span>
          </GuidedFlowTrigger>

          {/* Volume Control */}
          <AudioControl
            buttonClassName="h-5 w-5 p-0"
            popupClassName="bg-black/80 border-white/20"
            direction="bottom"
          />

          <div className="text-xs">
            {new Date().toLocaleTimeString([], {
              hour: "2-digit",
              minute: "2-digit",
              hour12: true,
            })}
          </div>
        </div>
      </div>
    </>
  );
}

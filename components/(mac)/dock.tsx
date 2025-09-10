"use client";

import { Folder, Settings } from "lucide-react";
import { useProcesses } from "@/hooks/useProcesses";
import { useSettings } from "@/hooks/useSettings";

export default function Dock() {
  const {
    processes,
    hasFullscreenWindow,
    setProcessVisibility,
    focusProcess,
    addProcess,
  } = useProcesses();
  const { getZoomStyles } = useSettings();

  // Dock apps configuration
  const dockApps = [
    {
      id: "file-explorer",
      name: "File Explorer",
      icon: <Folder className="h-6 w-6" />,
    },
    {
      id: "pitch-deck",
      name: "Pitch Deck",
      icon: (
        <div className="w-6 h-6 bg-gradient-to-br from-orange-400 to-red-500 rounded-lg flex items-center justify-center text-white text-xs font-bold">
          P
        </div>
      ),
    },
    {
      id: "about",
      name: "About",
      icon: (
        <div className="w-6 h-6 bg-gradient-to-br from-blue-400 to-blue-600 rounded-lg flex items-center justify-center text-white text-xs font-bold">
          A
        </div>
      ),
    },
    {
      id: "photos",
      name: "Photos",
      icon: (
        <div className="w-6 h-6 bg-gradient-to-br from-yellow-400 to-orange-500 rounded-lg flex items-center justify-center text-white text-xs">
          📷
        </div>
      ),
    },
    {
      id: "settings",
      name: "System Preferences",
      icon: <Settings className="h-6 w-6" />,
    },
    {
      id: "sign-up",
      name: "Sign Up",
      icon: (
        <div className="w-6 h-6 bg-gradient-to-br from-blue-400 to-blue-600 rounded-lg flex items-center justify-center text-white text-xs">
          📝
        </div>
      ),
    },
    {
      id: "share",
      name: "Share",
      icon: (
        <div className="w-6 h-6 bg-gradient-to-br from-blue-500 to-purple-600 rounded-lg flex items-center justify-center text-white text-xs">
          📡
        </div>
      ),
    },
  ];

  const handleAppClick = (appId: string) => {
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
      const appName = dockApps.find((app) => app.id === appId)?.name || appId;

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

  return (
    <div
      className={`fixed bottom-4 left-0 right-0 mx-auto z-[1000] taskbar w-fit`}
      style={getZoomStyles()}
      data-dock
    >
      <div className="bg-black/20 backdrop-blur-xl rounded-2xl border border-white/20 px-3 py-2 shadow-2xl">
        <div className="flex items-center space-x-2">
          {dockApps.map((app) => {
            const process = processes.find((p) => p.id === app.id);
            const isOpen = !!process;
            const isMinimized = process?.visibilityMode === "minimized";

            return (
              <button
                key={app.id}
                onClick={() => handleAppClick(app.id)}
                className={`relative group transition-all duration-200 ${
                  isOpen ? "scale-110" : "scale-100"
                } hover:scale-125`}
                title={app.name}
                data-app={app.id}
              >
                <div
                  className={`w-12 h-12 rounded-xl flex items-center justify-center transition-all duration-200 ${
                    isOpen
                      ? "bg-white/20 border border-white/30"
                      : "bg-black/20 border border-white/10 hover:bg-white/10 hover:border-white/20"
                  }`}
                >
                  {app.icon}
                </div>

                {/* App name tooltip */}
                <div className="absolute bottom-full left-1/2 transform -translate-x-1/2 mb-2 px-2 py-1 bg-black/80 text-white text-xs rounded opacity-0 group-hover:opacity-100 transition-opacity duration-200 whitespace-nowrap">
                  {app.name}
                </div>

                {/* Open indicator */}
                {isOpen && (
                  <div className="absolute -bottom-1 left-1/2 transform -translate-x-1/2 w-1 h-1 bg-white rounded-full"></div>
                )}

                {/* Minimized indicator */}
                {isMinimized && (
                  <div className="absolute -top-1 left-1/2 transform -translate-x-1/2 w-2 h-0.5 bg-white/60 rounded-full"></div>
                )}
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
}

"use client";

import { Folder, Settings, Trash2 } from "lucide-react";

interface DockProps {
  openWindows: { id: string; title: string }[];
  onWindowClick: (id: string) => void;
  onOpenApp: (appId: string, appName: string) => void;
}

export default function Dock({
  openWindows,
  onWindowClick,
  onOpenApp,
}: DockProps) {
  // Dock apps configuration
  const dockApps = [
    { id: "finder", name: "Finder", icon: <Folder className="h-6 w-6" /> },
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

  return (
    <div className="fixed bottom-4 left-1/2 transform -translate-x-1/2 z-50">
      <div className="bg-black/20 backdrop-blur-xl rounded-2xl border border-white/20 px-3 py-2 shadow-2xl">
        <div className="flex items-center space-x-2">
          {dockApps.map((app) => {
            const isOpen = openWindows.some((w) => w.id === app.id);
            return (
              <div key={app.id} className="relative group dock-item">
                <button
                  className={`h-12 w-12 rounded-xl hover:bg-white/20 transition-all duration-200 flex justify-center items-center ${
                    isOpen ? "bg-white/10" : ""
                  }`}
                  onClick={() => {
                    if (isOpen) {
                      onWindowClick(app.id);
                    } else {
                      onOpenApp(app.id, app.name);
                    }
                  }}
                  title={app.name}
                >
                  {app.icon}
                </button>
                {isOpen && (
                  <div className="absolute -bottom-1 left-1/2 transform -translate-x-1/2 w-1 h-1 bg-white rounded-full"></div>
                )}

                {/* Tooltip */}
                <div className="absolute bottom-16 left-1/2 transform -translate-x-1/2 bg-black/80 text-white text-xs px-2 py-1 rounded opacity-0 group-hover:opacity-100 transition-opacity duration-200 pointer-events-none whitespace-nowrap">
                  {app.name}
                </div>
              </div>
            );
          })}

          {/* Divider */}
          <div className="w-px h-8 bg-white/20 mx-1"></div>

          {/* Trash */}
          <button
            className="h-12 w-12 rounded-xl hover:bg-white/20 transition-all duration-200 hover:scale-110 dock-item flex items-center justify-center"
            title="Trash"
          >
            <Trash2 className="h-6 w-6" />
          </button>
        </div>
      </div>
    </div>
  );
}

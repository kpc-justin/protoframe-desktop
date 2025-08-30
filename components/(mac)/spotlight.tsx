"use client";

import React, { useState, useMemo, useEffect, useRef } from "react";
import {
  Search,
  FileText,
  ImageIcon,
  Folder,
  Info,
  MonitorPlay,
  UserPlus,
  Share,
  File,
  Settings,
  Globe,
} from "lucide-react";
import { useProcesses } from "@/hooks/useProcesses";
import { useSpotlight } from "@/hooks/useSpotlight";

interface SpotlightSearchProps {
  isOpen: boolean;
}

// Inline Input component
const Input: React.FC<{
  ref?: React.Ref<HTMLInputElement>;
  type?: string;
  placeholder?: string;
  className?: string;
  value?: string;
  onChange?: (e: React.ChangeEvent<HTMLInputElement>) => void;
}> = React.forwardRef<
  HTMLInputElement,
  {
    type?: string;
    placeholder?: string;
    className?: string;
    value?: string;
    onChange?: (e: React.ChangeEvent<HTMLInputElement>) => void;
  }
>(({ type = "text", placeholder, className = "", value, onChange }, ref) => {
  const baseClasses =
    "flex w-full rounded-md border border-gray-600 bg-transparent px-3 py-2 text-sm text-white placeholder:text-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent";

  return (
    <input
      ref={ref}
      type={type}
      placeholder={placeholder}
      className={`${baseClasses} ${className}`}
      value={value}
      onChange={onChange}
    />
  );
});

Input.displayName = "Input";

export default function SpotlightSearch({ isOpen }: SpotlightSearchProps) {
  const { processes, addProcess, focusProcess, setProcessVisibility } =
    useProcesses();
  const { setShowSpotlight } = useSpotlight();
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedIndex, setSelectedIndex] = useState(0);
  const [isVisible, setIsVisible] = useState(isOpen);
  const inputRef = useRef<HTMLInputElement>(null);

  // Update visibility when isOpen prop changes
  useEffect(() => {
    setIsVisible(isOpen);
    if (isOpen) {
      setSearchQuery("");
      setSelectedIndex(0);
      setTimeout(() => inputRef.current?.focus(), 100);
    }
  }, [isOpen]);

  const allApps = [
    {
      id: "about",
      name: "About ProtoFrame",
      icon: "info",
      type: "app",
      description: "About this application",
    },
    {
      id: "finder",
      name: "Finder",
      icon: "folder",
      type: "app",
      description: "File manager",
    },
    {
      id: "photos",
      name: "Photos",
      icon: "image",
      type: "app",
      description: "Photo viewer and editor",
    },
    {
      id: "pitch-deck",
      name: "Pitch Deck",
      icon: "presentation",
      type: "app",
      description: "Presentation software",
    },
    {
      id: "sign-up",
      name: "Sign Up",
      icon: "user-plus",
      type: "app",
      description: "ProtoFrame early access signup",
    },
    {
      id: "share",
      name: "Share",
      icon: "share",
      type: "app",
      description: "Share files and content",
    },
    {
      id: "settings",
      name: "System Preferences",
      icon: "settings",
      type: "app",
      description: "System settings",
    },
  ];

  // Mock files and other content
  const mockContent = [
    {
      id: "project-notes",
      name: "Project Notes.txt",
      type: "document",
      location: "Desktop",
      icon: "text",
      description: "Text document",
    },
    {
      id: "wireframe-draft",
      name: "Wireframe Draft.png",
      type: "image",
      location: "Desktop",
      icon: "image",
      description: "PNG image",
    },
    {
      id: "meeting-summary",
      name: "Meeting Summary.docx",
      type: "document",
      location: "Desktop",
      icon: "document",
      description: "Word document",
    },
    {
      id: "budget-analysis",
      name: "Budget Analysis.xlsx",
      type: "spreadsheet",
      location: "Desktop",
      icon: "document",
      description: "Excel spreadsheet",
    },
    {
      id: "ui-mockup",
      name: "UI Mockup.png",
      type: "image",
      location: "Desktop",
      icon: "image",
      description: "PNG image",
    },
    {
      id: "company-pitch-deck",
      name: "Company Pitch Deck.pptx",
      type: "presentation",
      location: "Documents",
      icon: "document",
      description: "PowerPoint presentation",
    },
    {
      id: "product-roadmap",
      name: "Product Roadmap.pdf",
      type: "document",
      location: "Documents",
      icon: "document",
      description: "PDF document",
    },
    {
      id: "user-research",
      name: "User Research.docx",
      type: "document",
      location: "Documents",
      icon: "document",
      description: "Word document",
    },
    {
      id: "logo-concepts",
      name: "Logo Concepts.png",
      type: "image",
      location: "Pictures",
      icon: "image",
      description: "PNG image",
    },
    {
      id: "brand-colors",
      name: "Brand Colors.jpg",
      type: "image",
      location: "Pictures",
      icon: "image",
      description: "JPEG image",
    },
    {
      id: "app-screenshots",
      name: "App Screenshots.png",
      type: "image",
      location: "Pictures",
      icon: "image",
      description: "PNG image",
    },
  ];

  // Internal handlers
  const handleClose = () => {
    setIsVisible(false);
    // Update context state
    setShowSpotlight(false);
  };

  const handleNavigate = (path: string, pageName: string) => {
    // Handle navigation if needed
    console.log("Navigate to:", path, pageName);
    handleClose();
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

    handleClose();
  };

  // Filter results based on search query
  const filteredResults = useMemo(() => {
    if (!searchQuery.trim()) {
      return [...allApps, ...mockContent];
    }

    const query = searchQuery.toLowerCase();
    const appResults = allApps.filter(
      (app) =>
        app.name.toLowerCase().includes(query) ||
        app.description.toLowerCase().includes(query)
    );
    const contentResults = mockContent.filter(
      (item) =>
        item.name.toLowerCase().includes(query) ||
        item.description.toLowerCase().includes(query) ||
        item.location.toLowerCase().includes(query)
    );

    return [...appResults, ...contentResults];
  }, [searchQuery]);

  // Handle keyboard navigation
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (!isVisible) return;

      switch (e.key) {
        case "Escape":
          e.preventDefault();
          handleClose();
          break;
        case "ArrowDown":
          e.preventDefault();
          setSelectedIndex((prev) =>
            prev < filteredResults.length - 1 ? prev + 1 : 0
          );
          break;
        case "ArrowUp":
          e.preventDefault();
          setSelectedIndex((prev) =>
            prev > 0 ? prev - 1 : filteredResults.length - 1
          );
          break;
        case "Enter":
          e.preventDefault();
          if (filteredResults[selectedIndex]) {
            const item = filteredResults[selectedIndex];
            if (item.type === "app") {
              handleOpenApp(item.id, item.name);
            } else {
              // Handle file/document selection
              console.log("Selected file:", item.name);
            }
          }
          break;
      }
    };

    document.addEventListener("keydown", handleKeyDown);
    return () => document.removeEventListener("keydown", handleKeyDown);
  }, [isVisible, filteredResults, selectedIndex]);

  // Reset selected index when search query changes
  useEffect(() => {
    setSelectedIndex(0);
  }, [searchQuery]);

  if (!isVisible) return null;

  return (
    <div className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-start justify-center pt-20 z-[2000]">
      <div className="w-full max-w-2xl mx-4">
        {/* Search Input */}
        <div className="relative">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-5 w-5 text-gray-400" />
          <Input
            ref={inputRef}
            placeholder="Search apps, files, and more..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="pl-10 py-4 text-lg bg-white/10 backdrop-blur-xl border-white/20 text-white placeholder:text-gray-300"
          />
        </div>

        {/* Results */}
        {filteredResults.length > 0 && (
          <div className="mt-4 bg-white/10 backdrop-blur-xl rounded-lg border border-white/20 max-h-96 overflow-y-auto">
            {filteredResults.map((item, index) => {
              const isSelected = index === selectedIndex;
              const isApp = item.type === "app";

              return (
                <div
                  key={`${item.type}-${item.id || item.name}`}
                  className={`flex items-center px-4 py-3 cursor-pointer transition-colors ${
                    isSelected
                      ? "bg-white/20 border-l-4 border-blue-400"
                      : "hover:bg-white/5"
                  }`}
                  onClick={() => {
                    if (isApp) {
                      handleOpenApp(item.id, item.name);
                    } else {
                      console.log("Selected file:", item.name);
                    }
                  }}
                >
                  {/* Icon */}
                  <div className="w-8 h-8 rounded-lg bg-white/10 flex items-center justify-center mr-3">
                    {item.icon === "info" && <Info className="h-4 w-4" />}
                    {item.icon === "folder" && <Folder className="h-4 w-4" />}
                    {item.icon === "image" && <ImageIcon className="h-4 w-4" />}
                    {item.icon === "presentation" && (
                      <MonitorPlay className="h-4 w-4" />
                    )}
                    {item.icon === "user-plus" && (
                      <UserPlus className="h-4 w-4" />
                    )}
                    {item.icon === "share" && <Share className="h-4 w-4" />}
                    {item.icon === "settings" && (
                      <Settings className="h-4 w-4" />
                    )}
                    {item.icon === "text" && <FileText className="h-4 w-4" />}
                    {item.icon === "document" && <File className="h-4 w-4" />}
                  </div>

                  {/* Content */}
                  <div className="flex-1">
                    <div className="font-medium text-white">{item.name}</div>
                    <div className="text-sm text-gray-300">
                      {item.description}
                      {!isApp && "location" in item && ` • ${item.location}`}
                    </div>
                  </div>

                  {/* Type indicator */}
                  <div className="text-xs text-gray-400 uppercase tracking-wide">
                    {item.type}
                  </div>
                </div>
              );
            })}
          </div>
        )}

        {/* No results */}
        {searchQuery.trim() && filteredResults.length === 0 && (
          <div className="mt-4 text-center text-gray-400">
            No results found for "{searchQuery}"
          </div>
        )}

        {/* Keyboard shortcuts hint */}
        <div className="mt-4 text-center text-sm text-gray-400">
          <span className="bg-white/10 px-2 py-1 rounded">↑↓</span> Navigate •{" "}
          <span className="bg-white/10 px-2 py-1 rounded">Enter</span> Select •{" "}
          <span className="bg-white/10 px-2 py-1 rounded">Esc</span> Close
        </div>
      </div>
    </div>
  );
}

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

interface SpotlightSearchProps {
  onClose: () => void;
  onNavigate: (path: string, pageName: string) => void;
  onOpenApp: (appId: string, appName: string) => void;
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

export default function SpotlightSearch({
  onClose,
  onNavigate,
  onOpenApp,
  isOpen,
}: SpotlightSearchProps) {
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedIndex, setSelectedIndex] = useState(0);
  const inputRef = useRef<HTMLInputElement>(null);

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
      name: "Project Notes.txt",
      type: "document",
      location: "Desktop",
      icon: "text",
      description: "Text document",
    },
    {
      name: "Wireframe Draft.png",
      type: "image",
      location: "Desktop",
      icon: "image",
      description: "PNG image",
    },
    {
      name: "Meeting Summary.docx",
      type: "document",
      location: "Desktop",
      icon: "document",
      description: "Word document",
    },
    {
      name: "Budget Analysis.xlsx",
      type: "spreadsheet",
      location: "Desktop",
      icon: "document",
      description: "Excel spreadsheet",
    },
    {
      name: "UI Mockup.png",
      type: "image",
      location: "Desktop",
      icon: "image",
      description: "PNG image",
    },
    {
      name: "Company Pitch Deck.pptx",
      type: "presentation",
      location: "Documents",
      icon: "document",
      description: "PowerPoint presentation",
    },
    {
      name: "Product Roadmap.pdf",
      type: "document",
      location: "Documents",
      icon: "document",
      description: "PDF document",
    },
    {
      name: "User Research.docx",
      type: "document",
      location: "Documents",
      icon: "document",
      description: "Word document",
    },
    {
      name: "Logo Concepts.png",
      type: "image",
      location: "Pictures",
      icon: "image",
      description: "PNG image",
    },
    {
      name: "Brand Colors.jpg",
      type: "image",
      location: "Pictures",
      icon: "image",
      description: "JPEG image",
    },
    {
      name: "App Screenshots.png",
      type: "image",
      location: "Pictures",
      icon: "image",
      description: "PNG image",
    },
    {
      name: "Team Photo.jpg",
      type: "image",
      location: "Pictures",
      icon: "image",
      description: "JPEG image",
    },
    {
      name: "Product Demo.mp4",
      type: "video",
      location: "Videos",
      icon: "video",
      description: "MP4 video",
    },
    {
      name: "Team Meeting.mp4",
      type: "video",
      location: "Videos",
      icon: "video",
      description: "MP4 video",
    },
  ];

  // Focus input when opened
  useEffect(() => {
    if (isOpen && inputRef.current) {
      setTimeout(() => {
        inputRef.current?.focus();
      }, 100);
    }
  }, [isOpen]);

  // Reset when opened/closed
  useEffect(() => {
    if (isOpen) {
      setSearchQuery("");
      setSelectedIndex(0);
    }
  }, [isOpen]);

  // Filter and rank results based on search query
  const searchResults = useMemo(() => {
    if (!searchQuery.trim()) {
      // Show top apps when no search query
      return {
        apps: allApps.slice(0, 6).map((app) => ({ ...app, resultType: "app" })),
        files: [],
      };
    }

    const query = searchQuery.toLowerCase();
    const results: any[] = [];

    // Search apps (higher priority)
    const matchingApps = allApps
      .filter(
        (app) =>
          app.name.toLowerCase().includes(query) ||
          app.description.toLowerCase().includes(query)
      )
      .map((app) => ({ ...app, resultType: "app" }));

    // Search files and content
    const matchingContent = mockContent
      .filter(
        (item) =>
          item.name.toLowerCase().includes(query) ||
          item.type.toLowerCase().includes(query) ||
          item.description.toLowerCase().includes(query)
      )
      .map((item) => ({ ...item, resultType: "file" }));

    // Combine results with apps first
    results.push(...matchingApps);
    results.push(...matchingContent);

    return {
      apps: matchingApps.slice(0, 4),
      files: matchingContent.slice(0, 4),
    };
  }, [searchQuery]);

  // Handle keyboard navigation
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (!isOpen) return;

      const totalResults =
        searchResults.apps.length + searchResults.files.length;

      switch (e.key) {
        case "ArrowDown":
          e.preventDefault();
          setSelectedIndex((prev) => Math.min(prev + 1, totalResults - 1));
          break;
        case "ArrowUp":
          e.preventDefault();
          setSelectedIndex((prev) => Math.max(prev - 1, 0));
          break;
        case "Enter":
          e.preventDefault();
          const allResults = [...searchResults.apps, ...searchResults.files];
          if (allResults[selectedIndex]) {
            handleResultClick(allResults[selectedIndex]);
          }
          break;
        case "Escape":
          e.preventDefault();
          onClose();
          break;
      }
    };

    document.addEventListener("keydown", handleKeyDown);
    return () => document.removeEventListener("keydown", handleKeyDown);
  }, [isOpen, searchResults, selectedIndex, onClose]);

  // Reset selected index when results change
  useEffect(() => {
    setSelectedIndex(0);
  }, [searchResults]);

  const getIcon = (iconName: string, size = "h-6 w-6") => {
    const iconClass = `${size} text-gray-400`;

    switch (iconName) {
      case "info":
        return <Info className={iconClass} />;
      case "folder":
        return <Folder className={iconClass} />;
      case "image":
        return <ImageIcon className={iconClass} />;
      case "presentation":
        return <MonitorPlay className={iconClass} />;
      case "user-plus":
        return <UserPlus className={iconClass} />;
      case "share":
        return <Share className={iconClass} />;
      case "settings":
        return <Settings className={iconClass} />;
      case "globe":
        return <Globe className={iconClass} />;
      case "text":
      case "document":
        return <FileText className={iconClass} />;
      case "video":
        return <File className={iconClass} />;
      default:
        return <FileText className={iconClass} />;
    }
  };

  const handleResultClick = (result: any) => {
    if (result.resultType === "app") {
      onOpenApp(result.id, result.name);
    } else {
      // Open finder for files
      onOpenApp("finder", "Finder");
    }
    onClose();
  };

  const handleBackdropClick = (e: React.MouseEvent) => {
    if (e.target === e.currentTarget) {
      onClose();
    }
  };

  if (!isOpen) return null;

  const allResults = [...searchResults.apps, ...searchResults.files];
  const isSearching = searchQuery.trim().length > 0;

  return (
    <div
      className="fixed inset-0 bg-black/20 backdrop-blur-sm z-[2500] flex items-start justify-center pt-32"
      onClick={handleBackdropClick}
    >
      <div className="w-[600px] bg-white/95 backdrop-blur-xl rounded-xl shadow-2xl border border-gray-200 overflow-hidden">
        {/* Search Input */}
        <div className="p-4 border-b border-gray-200">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-gray-400" />
            <Input
              ref={inputRef}
              type="text"
              placeholder="Spotlight Search"
              className="pl-10 pr-4 py-3 text-lg bg-transparent border-0 focus:ring-0 focus:outline-none placeholder:text-gray-400 text-gray-900"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
            />
          </div>
        </div>

        {/* Results */}
        <div className="max-h-96 overflow-y-auto">
          {allResults.length > 0 ? (
            <div className="py-2">
              {/* App Results */}
              {searchResults.apps.length > 0 && (
                <div className="mb-2">
                  {isSearching && (
                    <div className="px-4 py-1 text-xs font-medium text-gray-500">
                      Apps
                    </div>
                  )}
                  {searchResults.apps.map((result, index) => (
                    <div
                      key={`app-${result.id}`}
                      className={`flex items-center px-4 py-3 cursor-pointer transition-colors ${
                        index === selectedIndex
                          ? "bg-blue-500 text-white"
                          : "hover:bg-gray-100 hover:text-gray-900"
                      }`}
                      onClick={() => handleResultClick(result)}
                    >
                      <div className="mr-3 flex-shrink-0">
                        {getIcon(result.icon)}
                      </div>
                      <div className="flex-1 min-w-0">
                        <div
                          className={`font-medium truncate ${
                            index === selectedIndex
                              ? "text-white"
                              : "text-gray-900"
                          }`}
                        >
                          {result.name}
                        </div>
                        <div
                          className={`text-sm truncate ${
                            index === selectedIndex
                              ? "text-white/80"
                              : "text-gray-500"
                          }`}
                        >
                          {result.description}
                        </div>
                      </div>
                      <div
                        className={`text-xs px-2 py-1 rounded ${
                          index === selectedIndex
                            ? "bg-white/20 text-white"
                            : "bg-gray-100 text-gray-500"
                        }`}
                      >
                        App
                      </div>
                    </div>
                  ))}
                </div>
              )}

              {/* File Results */}
              {searchResults.files.length > 0 && (
                <div>
                  {isSearching && (
                    <div className="px-4 py-1 text-xs font-medium text-gray-500">
                      Files
                    </div>
                  )}
                  {searchResults.files.map((result, index) => {
                    const globalIndex = searchResults.apps.length + index;
                    return (
                      <div
                        key={`file-${result.name}-${index}`}
                        className={`flex items-center px-4 py-3 cursor-pointer transition-colors ${
                          globalIndex === selectedIndex
                            ? "bg-blue-500 text-white"
                            : "hover:bg-gray-100 hover:text-gray-900"
                        }`}
                        onClick={() => handleResultClick(result)}
                      >
                        <div className="mr-3">
                          {getIcon(result.icon, "h-4 w-4")}
                        </div>
                        <div className="flex-1 text-left">
                          <div
                            className={`text-sm ${
                              globalIndex === selectedIndex
                                ? "text-white"
                                : "text-gray-900"
                            }`}
                          >
                            {result.name}
                          </div>
                          <div
                            className={`text-xs ${
                              globalIndex === selectedIndex
                                ? "text-white/80"
                                : "text-gray-500"
                            }`}
                          >
                            {result.description} • {result.location}
                          </div>
                        </div>
                      </div>
                    );
                  })}
                </div>
              )}
            </div>
          ) : searchQuery.trim() ? (
            <div className="py-8 text-center">
              <Search className="h-8 w-8 mx-auto mb-2 text-gray-400 opacity-50" />
              <div className="text-gray-500">No results found</div>
              <div className="text-sm text-gray-400">
                Try a different search term
              </div>
            </div>
          ) : (
            <div className="py-8 text-center">
              <Search className="h-8 w-8 mx-auto mb-2 text-gray-400 opacity-50" />
              <div className="text-gray-500">Start typing to search</div>
              <div className="text-sm text-gray-400">
                Apps, documents, and more
              </div>
            </div>
          )}
        </div>

        {/* Footer hint */}
        {allResults.length > 0 && (
          <div className="px-4 py-2 border-t border-gray-200 bg-gray-50/50">
            <div className="flex items-center justify-between text-xs text-gray-500">
              <span>↑↓ to navigate</span>
              <span>↵ to select</span>
              <span>⌘Space to close</span>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

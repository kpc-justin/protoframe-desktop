"use client";

import type React from "react";
import { useState, useMemo, useEffect } from "react";
import {
  Search,
  Pin,
  Power,
  Settings,
  User,
  FileText,
  ImageIcon,
  Folder,
  Info,
  MonitorPlay,
  UserPlus,
  Share,
  File,
} from "lucide-react";

interface StartMenuProps {
  onClose: () => void;
  onNavigate: (path: string, pageName: string) => void;
  onOpenApp: (appId: string, appName: string) => void;
  focusSearch?: boolean;
}

// Inline Button component
const Button: React.FC<{
  variant?: "ghost" | "default";
  size?: "sm" | "default" | "icon";
  className?: string;
  onClick?: () => void;
  children: React.ReactNode;
}> = ({
  variant = "default",
  size = "default",
  className = "",
  onClick,
  children,
}) => {
  const baseClasses =
    "inline-flex items-center justify-center rounded-md font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:opacity-50 disabled:pointer-events-none";

  const variantClasses = {
    ghost:
      "hover:bg-gray-200 dark:hover:bg-white/10 text-gray-800 dark:text-white",
    default:
      "bg-gray-600 hover:bg-gray-500 dark:bg-gray-700 dark:hover:bg-gray-600 text-white",
  };

  const sizeClasses = {
    sm: "h-6 px-2 text-xs",
    default: "h-10 px-4 py-2",
    icon: "h-8 w-8",
  };

  const classes = `${baseClasses} ${variantClasses[variant]} ${sizeClasses[size]} ${className}`;

  return (
    <button className={classes} onClick={onClick}>
      {children}
    </button>
  );
};

// Inline Input component
const Input: React.FC<{
  type?: string;
  placeholder?: string;
  className?: string;
  value?: string;
  onChange?: (e: React.ChangeEvent<HTMLInputElement>) => void;
}> = ({ type = "text", placeholder, className = "", value, onChange }) => {
  const baseClasses =
    "flex h-10 w-full rounded-md border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-800 px-3 py-2 text-sm text-gray-900 dark:text-white placeholder:text-gray-500 dark:placeholder:text-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent";

  return (
    <input
      type={type}
      placeholder={placeholder}
      className={`${baseClasses} ${className}`}
      value={value}
      onChange={onChange}
    />
  );
};

export default function StartMenu({
  onClose,
  onNavigate,
  onOpenApp,
  focusSearch = false,
}: StartMenuProps) {
  const [searchQuery, setSearchQuery] = useState("");

  const featuredApps = [
    {
      id: "pitch-deck",
      name: "Pitch Deck",
      icon: "presentation",
      path: "",
      isApp: true,
    },
    {
      id: "sign-up",
      name: "Sign Up",
      icon: "user-plus",
      path: "",
      isApp: true,
    },
    { id: "share", name: "Share", icon: "share", path: "", isApp: true },
  ];

  const systemApps = [
    { id: "about", name: "About", icon: "info", path: "", isApp: true },
    {
      id: "file-explorer",
      name: "File Explorer",
      icon: "folder",
      path: "",
      isApp: true,
    },
    { id: "photos", name: "Photos", icon: "image", path: "", isApp: true },
    {
      id: "settings",
      name: "Settings",
      icon: "settings",
      path: "",
      isApp: true,
    },
  ];

  // Mock files for search results
  const mockFiles = [
    {
      name: "Project Notes.txt",
      type: "document",
      location: "Desktop",
      icon: "text",
    },
    {
      name: "Wireframe Draft.png",
      type: "image",
      location: "Desktop",
      icon: "image",
    },
    {
      name: "Meeting Summary.docx",
      type: "document",
      location: "Desktop",
      icon: "document",
    },
    {
      name: "Budget Analysis.xlsx",
      type: "spreadsheet",
      location: "Desktop",
      icon: "document",
    },
    {
      name: "UI Mockup.png",
      type: "image",
      location: "Desktop",
      icon: "image",
    },
    {
      name: "Company Pitch Deck.pptx",
      type: "presentation",
      location: "Documents",
      icon: "document",
    },
    {
      name: "Product Roadmap.pdf",
      type: "document",
      location: "Documents",
      icon: "document",
    },
    {
      name: "User Research.docx",
      type: "document",
      location: "Documents",
      icon: "document",
    },
    {
      name: "Logo Concepts.png",
      type: "image",
      location: "Pictures",
      icon: "image",
    },
    {
      name: "Brand Colors.jpg",
      type: "image",
      location: "Pictures",
      icon: "image",
    },
    {
      name: "App Screenshots.png",
      type: "image",
      location: "Pictures",
      icon: "image",
    },
    {
      name: "Team Photo.jpg",
      type: "image",
      location: "Pictures",
      icon: "image",
    },
    {
      name: "Product Demo.mp4",
      type: "video",
      location: "Videos",
      icon: "video",
    },
    {
      name: "Team Meeting.mp4",
      type: "video",
      location: "Videos",
      icon: "video",
    },
  ];

  // Focus search input when focusSearch prop is true
  useEffect(() => {
    if (focusSearch) {
      const searchInput = document.querySelector(
        'input[placeholder="Type here to search"]'
      ) as HTMLInputElement;
      if (searchInput) {
        setTimeout(() => {
          searchInput.focus();
        }, 100);
      }
    }
  }, [focusSearch]);

  // Filter apps and files based on search query
  const searchResults = useMemo(() => {
    if (!searchQuery.trim()) {
      return { apps: [], files: [] };
    }

    const query = searchQuery.toLowerCase();
    const allApps = [...featuredApps, ...systemApps];

    const filteredApps = allApps.filter((app) =>
      app.name.toLowerCase().includes(query)
    );
    const filteredFiles = mockFiles.filter((file) =>
      file.name.toLowerCase().includes(query)
    );

    return { apps: filteredApps, files: filteredFiles };
  }, [searchQuery]);

  const getIcon = (iconName: string) => {
    switch (iconName) {
      case "info":
        return <Info className="h-6 w-6" />;
      case "folder":
        return <Folder className="h-6 w-6" />;
      case "image":
        return <ImageIcon className="h-6 w-6" />;
      case "presentation":
        return <MonitorPlay className="h-6 w-6" />;
      case "user-plus":
        return <UserPlus className="h-6 w-6" />;
      case "share":
        return <Share className="h-6 w-6" />;
      case "settings":
        return <Settings className="h-6 w-6" />;
      default:
        return <FileText className="h-6 w-6" />;
    }
  };

  const getFileIcon = (iconType: string) => {
    switch (iconType) {
      case "image":
        return <ImageIcon className="h-4 w-4 text-purple-400" />;
      case "document":
        return <FileText className="h-4 w-4 text-blue-400" />;
      case "video":
        return <File className="h-4 w-4 text-pink-400" />;
      default:
        return <File className="h-4 w-4 text-gray-400" />;
    }
  };

  // Close the start menu when clicking outside
  const handleBackdropClick = (e: React.MouseEvent) => {
    if (e.target === e.currentTarget) {
      onClose();
    }
  };

  const handleAppClick = (app: {
    id: string;
    name: string;
    path: string;
    isApp: boolean;
  }) => {
    if (app.isApp) {
      onOpenApp(app.id, app.name);
    } else if (app.path) {
      onNavigate(app.path, app.name);
    }
    onClose();
  };

  const handleFileClick = (file: { name: string; location: string }) => {
    // Open file explorer to the file location
    onOpenApp("file-explorer", "File Explorer");
    onClose();
  };

  const isSearching = searchQuery.trim().length > 0;

  return (
    <div
      className="absolute inset-0 bg-transparent z-[2500]"
      onClick={handleBackdropClick}
    >
      <div className="absolute bottom-[56px] left-1/2 -translate-x-1/2 w-[650px] bg-white/90 dark:bg-[#202020]/90 backdrop-blur-md rounded-lg shadow-lg overflow-hidden text-gray-900 dark:text-white flex flex-col max-h-[calc(100vh-3rem)]">
        {/* Fixed Header */}
        <div className="p-6 pb-0 flex-shrink-0">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-gray-500" />
            <Input
              type="text"
              placeholder="Type here to search"
              className="pl-10 bg-gray-100/80 dark:bg-gray-800/80 border-0 text-gray-900 dark:text-white placeholder:text-gray-500 dark:placeholder:text-gray-400"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
            />
          </div>
        </div>

        {/* Scrollable Content */}
        <div
          className="overflow-y-auto px-6 py-6 modern-scrollbar"
          style={{ maxHeight: "calc(70vh - 120px)" }}
        >
          <div className="space-y-6">
            {isSearching ? (
              // Search Results View
              <>
                {searchResults.apps.length > 0 && (
                  <div>
                    <h3 className="text-sm font-medium mb-3 text-gray-900 dark:text-white">
                      Apps
                    </h3>
                    <div className="grid grid-cols-2 gap-2">
                      {searchResults.apps.map((app) => (
                        <Button
                          key={app.id}
                          variant="ghost"
                          className="flex items-center justify-start h-12 rounded-md hover:bg-gray-200 dark:hover:bg-white/10 px-3"
                          onClick={() => handleAppClick(app)}
                        >
                          <div className="bg-gray-200 dark:bg-gray-700/80 p-1 rounded-md mr-3">
                            {getIcon(app.icon)}
                          </div>
                          <span className="text-sm">{app.name}</span>
                        </Button>
                      ))}
                    </div>
                  </div>
                )}

                {searchResults.files.length > 0 && (
                  <div>
                    <h3 className="text-sm font-medium mb-3 text-gray-900 dark:text-white">
                      Files
                    </h3>
                    <div className="space-y-1">
                      {searchResults.files.map((file, index) => (
                        <Button
                          key={index}
                          variant="ghost"
                          className="flex items-center justify-start w-full h-10 rounded-md hover:bg-gray-200 dark:hover:bg-white/10 px-3"
                          onClick={() => handleFileClick(file)}
                        >
                          <div className="mr-3">{getFileIcon(file.icon)}</div>
                          <div className="flex-1 text-left">
                            <div className="text-sm text-gray-900 dark:text-white">
                              {file.name}
                            </div>
                            <div className="text-xs text-gray-600 dark:text-gray-400">
                              {file.location}
                            </div>
                          </div>
                        </Button>
                      ))}
                    </div>
                  </div>
                )}

                {searchResults.apps.length === 0 &&
                  searchResults.files.length === 0 && (
                    <div className="text-center py-8">
                      <div className="text-gray-600 dark:text-gray-400 mb-2">
                        No results found
                      </div>
                      <div className="text-sm text-gray-500 dark:text-gray-500">
                        Try a different search term
                      </div>
                    </div>
                  )}
              </>
            ) : (
              // Default Categories View
              <>
                <div>
                  <div className="flex items-center justify-between mb-3">
                    <h3 className="text-sm font-medium text-gray-900 dark:text-white">
                      Featured
                    </h3>
                    <Button variant="ghost" size="sm" className="h-6 text-xs">
                      All apps <Pin className="ml-1 h-3 w-3" />
                    </Button>
                  </div>

                  <div className="grid grid-cols-3 gap-3">
                    {featuredApps.map((app) => (
                      <Button
                        key={app.id}
                        variant="ghost"
                        className="flex flex-col items-center justify-center h-20 rounded-md hover:bg-gray-200 dark:hover:bg-white/10 space-y-1 p-2"
                        onClick={() => handleAppClick(app)}
                      >
                        <div className="bg-gray-200 dark:bg-gray-700/80 p-2 rounded-md">
                          {getIcon(app.icon)}
                        </div>
                        <span className="text-xs">{app.name}</span>
                      </Button>
                    ))}
                  </div>
                </div>

                <div>
                  <div className="flex items-center justify-between mb-3">
                    <h3 className="text-sm font-medium text-gray-900 dark:text-white">
                      System
                    </h3>
                    <Button variant="ghost" size="sm" className="h-6 text-xs">
                      More
                    </Button>
                  </div>

                  <div className="grid grid-cols-2 gap-2">
                    {systemApps.map((app) => (
                      <Button
                        key={app.id}
                        variant="ghost"
                        className="flex items-center justify-start h-12 rounded-md hover:bg-gray-200 dark:hover:bg-white/10 px-3"
                        onClick={() => handleAppClick(app)}
                      >
                        <div className="bg-gray-200 dark:bg-gray-700/80 p-1 rounded-md mr-3">
                          {getIcon(app.icon)}
                        </div>
                        <span className="text-sm">{app.name}</span>
                      </Button>
                    ))}
                  </div>
                </div>
              </>
            )}
          </div>
        </div>

        {/* Fixed Footer */}
        <div className="border-t border-gray-300 dark:border-gray-600 p-4 flex items-center justify-between flex-shrink-0">
          <Button variant="ghost" size="sm" className="flex items-center gap-2">
            <div className="bg-blue-500 rounded-full h-8 w-8 flex items-center justify-center text-white">
              <User className="h-5 w-5" />
            </div>
            <span>User</span>
          </Button>

          <Button variant="ghost" size="icon" className="rounded-full h-8 w-8">
            <Power className="h-5 w-5" />
          </Button>
        </div>
      </div>
    </div>
  );
}

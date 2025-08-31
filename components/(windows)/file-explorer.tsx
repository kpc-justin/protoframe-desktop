"use client";

import React, { useState } from "react";
import {
  Folder,
  File,
  ChevronRight,
  ChevronLeft,
  ArrowUp,
  RefreshCw,
  Search,
  MoreHorizontal,
  Home,
  HardDrive,
  ImageIcon,
  FileText,
  Video,
  Trash2,
  Settings,
  X,
  Plus,
  SortAsc,
  Layout,
  Eye,
  Minus,
} from "lucide-react";
import Application from "../application";
import TitleBar from "../title-bar";
import { useProcesses } from "@/hooks/useProcesses";
import { useTheme } from "@/hooks/useTheme";

interface FileExplorerProps {
  processId: string;
}

interface FileItem {
  name: string;
  type: string;
  path?: string;
  extension?: string;
  size: string;
  modified: string;
}

interface FileGroup {
  [key: string]: FileItem[];
}

interface FileSystem {
  "This PC": FileItem[];
  [key: string]: FileItem[] | FileGroup;
}

const FileExplorer = ({ processId }: FileExplorerProps) => {
  const {
    processes,
    updateProcessPosition,
    setProcessVisibility,
    removeProcess,
  } = useProcesses();

  // Get the current process using the passed processId
  const currentProcess = processes.find((p) => p.id === processId);

  const handleClose = () => {
    if (currentProcess) {
      removeProcess(currentProcess.id);
    }
  };

  const handlePositionChange = (x: number, y: number) => {
    if (currentProcess) {
      updateProcessPosition(currentProcess.id, x, y);
    }
  };

  const [currentPath, setCurrentPath] = useState<string>("Desktop");
  const [selectedItems, setSelectedItems] = useState<string[]>([]);
  const [activeTab, setActiveTab] = useState<string>("Desktop");
  const [tabs, setTabs] = useState<string[]>(["Desktop"]);

  // Simplified file system data
  const fileSystem: FileSystem = {
    "This PC": [
      {
        name: "Desktop",
        type: "folder",
        path: "Desktop",
        size: "",
        modified: "Today",
      },
      {
        name: "Documents",
        type: "folder",
        path: "Documents",
        size: "",
        modified: "Yesterday",
      },
      {
        name: "Pictures",
        type: "folder",
        path: "Pictures",
        size: "",
        modified: "Last week",
      },
      {
        name: "Videos",
        type: "folder",
        path: "Videos",
        size: "",
        modified: "Last month",
      },
    ],
    Desktop: {
      Today: [
        {
          name: "Project Notes",
          type: "file",
          extension: "txt",
          size: "12 KB",
          modified: "2 hours ago",
        },
        {
          name: "Wireframe Draft",
          type: "file",
          extension: "png",
          size: "450 KB",
          modified: "5 hours ago",
        },
      ],
      "Earlier this week": [
        {
          name: "Meeting Summary",
          type: "file",
          extension: "docx",
          size: "89 KB",
          modified: "Monday",
        },
        {
          name: "Budget Analysis",
          type: "file",
          extension: "xlsx",
          size: "156 KB",
          modified: "Tuesday",
        },
        {
          name: "UI Mockup",
          type: "file",
          extension: "png",
          size: "1.2 MB",
          modified: "Wednesday",
        },
      ],
    },
    Documents: {
      Today: [
        {
          name: "Company Pitch Deck",
          type: "file",
          extension: "pptx",
          size: "2.4 MB",
          modified: "1 hour ago",
        },
      ],
      "Last week": [
        {
          name: "Product Roadmap",
          type: "file",
          extension: "pdf",
          size: "890 KB",
          modified: "Last Friday",
        },
        {
          name: "User Research",
          type: "file",
          extension: "docx",
          size: "234 KB",
          modified: "Last Sunday",
        },
      ],
    },
    Pictures: {
      "Earlier this week": [
        {
          name: "Logo Concepts",
          type: "file",
          extension: "png",
          size: "2.1 MB",
          modified: "Monday",
        },
        {
          name: "Brand Colors",
          type: "file",
          extension: "jpg",
          size: "890 KB",
          modified: "Tuesday",
        },
        {
          name: "App Screenshots",
          type: "file",
          extension: "png",
          size: "1.5 MB",
          modified: "Wednesday",
        },
      ],
      "Last week": [
        {
          name: "Team Photo",
          type: "file",
          extension: "jpg",
          size: "3.2 MB",
          modified: "Last Friday",
        },
        {
          name: "Office Space",
          type: "file",
          extension: "jpg",
          size: "2.8 MB",
          modified: "Last Saturday",
        },
      ],
    },
    Videos: {
      "Last week": [
        {
          name: "Product Demo",
          type: "file",
          extension: "mp4",
          size: "45.3 MB",
          modified: "Last Friday",
        },
        {
          name: "Team Meeting",
          type: "file",
          extension: "mp4",
          size: "128 MB",
          modified: "Last Sunday",
        },
      ],
    },
  };

  // Get current items based on path
  const getCurrentItems = () => {
    const items = fileSystem[currentPath as keyof typeof fileSystem];
    return items || [];
  };

  const currentItems = getCurrentItems();

  const navigateTo = (path: string) => {
    setCurrentPath(path);
    setSelectedItems([]);
    if (path !== activeTab) {
      setActiveTab(path);
      if (!tabs.includes(path)) {
        setTabs([...tabs, path]);
      }
    }
  };

  const navigateUp = () => {
    if (currentPath.includes("/")) {
      const newPath = currentPath.substring(0, currentPath.lastIndexOf("/"));
      navigateTo(newPath);
    } else if (currentPath !== "This PC") {
      navigateTo("This PC");
    }
  };

  const closeTab = (tab: string, event: React.MouseEvent) => {
    event.stopPropagation();
    if (tabs.length > 1) {
      const newTabs = tabs.filter((t) => t !== tab);
      setTabs(newTabs);
      if (activeTab === tab) {
        setActiveTab(newTabs[0]);
        setCurrentPath(newTabs[0]);
      }
    }
  };

  const getFileIcon = (item: FileItem) => {
    if (item.type === "folder")
      return <Folder className="h-5 w-5 text-yellow-400" />;
    if (item.type === "drive")
      return <HardDrive className="h-5 w-5 text-blue-400" />;

    switch (item.extension) {
      case "pdf":
        return (
          <div className="bg-red-600 text-white text-[8px] font-bold px-1 py-0.5 rounded">
            PDF
          </div>
        );
      case "docx":
        return (
          <div className="bg-blue-600 text-white text-[8px] font-bold px-1 py-0.5 rounded">
            DOC
          </div>
        );
      case "xlsx":
        return (
          <div className="bg-green-600 text-white text-[8px] font-bold px-1 py-0.5 rounded">
            XLS
          </div>
        );
      case "pptx":
        return (
          <div className="bg-orange-600 text-white text-[8px] font-bold px-1 py-0.5 rounded">
            PPT
          </div>
        );
      case "txt":
        return <FileText className="h-5 w-5 text-gray-400" />;
      case "jpg":
      case "png":
        return <ImageIcon className="h-5 w-5 text-purple-400" />;
      case "mp4":
        return <Video className="h-5 w-5 text-pink-400" />;
      default:
        return <File className="h-5 w-5 text-gray-400" />;
    }
  };

  const handleItemClick = (item: FileItem, event: React.MouseEvent) => {
    if (event.ctrlKey) {
      setSelectedItems((prev) =>
        prev.includes(item.name)
          ? prev.filter((name) => name !== item.name)
          : [...prev, item.name]
      );
    } else {
      if (item.type === "folder" || item.type === "drive") {
        navigateTo(item.path || "");
      } else {
        setSelectedItems([item.name]);
      }
    }
  };

  const handleItemDoubleClick = (item: FileItem) => {
    if (item.type === "folder" || item.type === "drive") {
      navigateTo(item.path || "");
    } else {
      console.log(`Opening file: ${item.name}`);
    }
  };

  const breadcrumbs = ["ProtoFrame", "Users", "workspace", currentPath];

  const renderFileGrid = (files: FileItem[], groupTitle?: string) => {
    if (!files || files.length === 0) return null;

    return (
      <div className="mb-6">
        {groupTitle && (
          <div className="text-sm text-gray-600 dark:text-gray-300 mb-2 font-medium flex items-center justify-between">
            <div>{groupTitle}</div>
            <div className="text-xs text-gray-500 dark:text-gray-400">
              {files.length} items
            </div>
          </div>
        )}
        <div className="grid grid-cols-8 gap-4">
          {files.map((item: FileItem, index) => (
            <div
              key={index}
              className={`flex flex-col items-center p-2 rounded cursor-pointer transition-colors ${
                selectedItems.includes(item.name)
                  ? "bg-blue-100 dark:bg-[#333333] border border-blue-300 dark:border-[#444444]"
                  : "hover:bg-gray-100 dark:hover:bg-[#333333] border border-transparent"
              }`}
              onClick={(e) => handleItemClick(item, e)}
              onDoubleClick={() => handleItemDoubleClick(item)}
            >
              <div className="h-16 w-16 flex items-center justify-center mb-1 relative">
                {item.extension === "jpg" || item.extension === "png" ? (
                  <div className="w-full h-full bg-gray-200 dark:bg-gray-700 rounded flex items-center justify-center">
                    <div className="w-full h-full bg-gradient-to-br from-blue-500 to-purple-600 opacity-80 rounded"></div>
                  </div>
                ) : (
                  <div className="scale-150">{getFileIcon(item)}</div>
                )}
              </div>
              <span className="text-xs text-center text-gray-700 dark:text-gray-200 truncate w-full">
                {item.name}
              </span>
            </div>
          ))}
        </div>
      </div>
    );
  };

  const isFileGroup = (items: any): items is FileGroup => {
    return typeof items === "object" && !Array.isArray(items);
  };

  return (
    <Application
      className="flex flex-col overflow-hidden h-full bg-white text-gray-900 dark:bg-gray-900 dark:text-gray-100"
      processId={processId}
      isResizable={true}
    >
      {/* Title Bar */}
      <TitleBar
        title="File Explorer"
        processId={processId}
        onClose={handleClose}
        onPositionChange={handlePositionChange}
      />

      {/* Tab bar */}
      <div className="h-10 bg-gray-100 dark:bg-[#1e1e1e] flex items-center px-1">
        {tabs.map((tab) => (
          <div
            key={tab}
            className={`h-8 flex items-center px-3 rounded-t-md cursor-pointer ${
              activeTab === tab
                ? "bg-white dark:bg-[#202020] border-l border-r border-t border-gray-300 dark:border-[#333333]"
                : "bg-gray-200 dark:bg-[#2a2a2a] hover:bg-gray-300 dark:hover:bg-[#333333]"
            }`}
            onClick={() => navigateTo(tab)}
          >
            <span className="text-xs text-gray-700 dark:text-gray-200">
              {tab}
            </span>
            {tabs.length > 1 && (
              <button
                className="h-5 w-5 p-0 ml-2 hover:bg-gray-400 dark:hover:bg-[#444444] rounded-full flex items-center justify-center"
                onClick={(e) => closeTab(tab, e)}
              >
                <X className="h-3 w-3 text-gray-600 dark:text-gray-300" />
              </button>
            )}
          </div>
        ))}
        <button className="h-8 w-8 p-0 hover:bg-gray-300 dark:hover:bg-[#333333] rounded-md flex items-center justify-center">
          <Plus className="h-4 w-4 text-gray-600 dark:text-gray-300" />
        </button>
      </div>

      {/* Navigation bar */}
      <div className="h-10 bg-gray-200 dark:bg-[#202020] border-b border-gray-300 dark:border-[#333333] flex items-center px-2">
        <div className="flex items-center space-x-1 mr-2">
          <button
            className="h-7 w-7 hover:bg-gray-300 dark:hover:bg-[#333333] rounded-md flex items-center justify-center"
            onClick={navigateUp}
          >
            <ChevronLeft className="h-4 w-4 text-gray-600 dark:text-gray-300" />
          </button>
          <button className="h-7 w-7 hover:bg-gray-300 dark:hover:bg-[#333333] rounded-md flex items-center justify-center">
            <ChevronRight className="h-4 w-4 text-gray-600 dark:text-gray-300" />
          </button>
          <button className="h-7 w-7 hover:bg-gray-300 dark:hover:bg-[#333333] rounded-md flex items-center justify-center">
            <ArrowUp className="h-4 w-4 text-gray-600 dark:text-gray-300" />
          </button>
        </div>

        <div className="flex-1 flex items-center h-7 bg-white dark:bg-[#2a2a2a] border border-gray-300 dark:border-[#444444] rounded-sm px-2 mr-2">
          <div className="flex items-center space-x-1 text-xs text-gray-700 dark:text-gray-300 flex-1">
            {breadcrumbs.map((crumb, index) => (
              <div key={index} className="flex items-center">
                {index > 0 && (
                  <ChevronRight className="h-3 w-3 mx-1 text-gray-500" />
                )}
                <span className="hover:underline cursor-pointer">{crumb}</span>
              </div>
            ))}
          </div>
          <button className="h-5 w-5 p-0 hover:bg-gray-200 dark:hover:bg-[#444444] rounded-sm flex items-center justify-center">
            <RefreshCw className="h-3 w-3 text-gray-600 dark:text-gray-300" />
          </button>
        </div>

        <div className="relative">
          <Search className="absolute left-2 top-1/2 -translate-y-1/2 h-4 w-4 text-gray-400" />
          <input
            className="h-7 pl-8 w-48 bg-white dark:bg-[#2a2a2a] border border-gray-300 dark:border-[#444444] rounded-sm text-xs text-gray-700 dark:text-gray-200 placeholder-gray-500 dark:placeholder-gray-400"
            placeholder={`Search ${currentPath}`}
          />
        </div>
      </div>

      {/* Toolbar */}
      <div className="h-10 bg-gray-200 dark:bg-[#202020] border-b border-gray-300 dark:border-[#333333] flex items-center justify-between px-4">
        <div className="flex items-center space-x-4">
          <button className="h-8 px-3 text-xs text-gray-700 dark:text-gray-200 hover:bg-gray-300 dark:hover:bg-[#333333] rounded-md">
            Select
          </button>
          <button className="h-8 px-3 text-xs text-gray-700 dark:text-gray-200 hover:bg-gray-300 dark:hover:bg-[#333333] rounded-md flex items-center">
            <SortAsc className="h-4 w-4 mr-1" />
            Sort
          </button>
          <button className="h-8 px-3 text-xs text-gray-700 dark:text-gray-200 hover:bg-gray-300 dark:hover:bg-[#333333] rounded-md flex items-center">
            <Layout className="h-4 w-4 mr-1" />
            Layout
          </button>
          <button className="h-8 px-3 text-xs text-gray-700 dark:text-gray-200 hover:bg-gray-300 dark:hover:bg-[#333333] rounded-md flex items-center">
            <Eye className="h-4 w-4 mr-1" />
            Preview
          </button>
        </div>
        <button className="h-8 w-8 p-0 hover:bg-gray-300 dark:hover:bg-[#333333] rounded-md flex items-center justify-center">
          <MoreHorizontal className="h-4 w-4 text-gray-600 dark:text-gray-300" />
        </button>
      </div>

      {/* Main content */}
      <div className="flex flex-1 overflow-hidden">
        {/* Sidebar */}
        <div
          className="w-48 bg-gray-100 dark:bg-[#202020] border-r border-gray-300 dark:border-[#333333] overflow-y-auto modern-scrollbar"
          style={{ maxHeight: "calc(100vh - 38px)" }}
        >
          <div className="p-2">
            <div className="mb-4">
              <div className="text-xs font-medium text-gray-600 dark:text-gray-400 mb-1 px-2">
                Favorites
              </div>
              <div className="space-y-1">
                <button className="w-full justify-start text-xs font-normal h-7 text-gray-700 dark:text-gray-200 hover:bg-gray-200 dark:hover:bg-[#333333] rounded-sm flex items-center px-2">
                  <Home className="h-4 w-4 mr-2 text-yellow-500" />
                  Home
                </button>
                <button
                  className="w-full justify-start text-xs font-normal h-7 text-gray-700 dark:text-gray-200 hover:bg-gray-200 dark:hover:bg-[#333333] rounded-sm flex items-center px-2"
                  onClick={() => navigateTo("Desktop")}
                >
                  <Folder className="h-4 w-4 mr-2 text-yellow-500" />
                  Desktop
                </button>
                <button
                  className="w-full justify-start text-xs font-normal h-7 text-gray-700 dark:text-gray-200 hover:bg-gray-200 dark:hover:bg-[#333333] rounded-sm flex items-center px-2"
                  onClick={() => navigateTo("Documents")}
                >
                  <FileText className="h-4 w-4 mr-2 text-blue-400" />
                  Documents
                </button>
                <button
                  className="w-full justify-start text-xs font-normal h-7 text-gray-700 dark:text-gray-200 hover:bg-gray-200 dark:hover:bg-[#333333] rounded-sm flex items-center px-2"
                  onClick={() => navigateTo("Pictures")}
                >
                  <ImageIcon className="h-4 w-4 mr-2 text-blue-400" />
                  Pictures
                </button>
                <button
                  className="w-full justify-start text-xs font-normal h-7 text-gray-700 dark:text-gray-200 hover:bg-gray-200 dark:hover:bg-[#333333] rounded-sm flex items-center px-2"
                  onClick={() => navigateTo("Videos")}
                >
                  <Video className="h-4 w-4 mr-2 text-blue-400" />
                  Videos
                </button>
                <button className="w-full justify-start text-xs font-normal h-7 text-gray-700 dark:text-gray-200 hover:bg-gray-200 dark:hover:bg-[#333333] rounded-sm flex items-center px-2">
                  <Trash2 className="h-4 w-4 mr-2 text-blue-400" />
                  Recycle Bin
                </button>
              </div>
            </div>

            <div>
              <button className="w-full justify-start text-xs font-normal h-7 text-gray-700 dark:text-gray-200 hover:bg-gray-200 dark:hover:bg-[#333333] rounded-sm flex items-center px-2">
                <Settings className="h-4 w-4 mr-2 text-gray-400" />
                Settings
              </button>
            </div>
          </div>
        </div>

        {/* File list */}
        <div
          className="flex-1 overflow-auto p-4 modern-scrollbar bg-white dark:bg-gray-900"
          style={{ maxHeight: "calc(100vh - 38px)" }}
        >
          {isFileGroup(currentItems) ? (
            <>
              {currentItems.Today &&
                renderFileGrid(currentItems.Today, "Today")}
              {currentItems["Earlier this week"] &&
                renderFileGrid(
                  currentItems["Earlier this week"],
                  "Earlier this week"
                )}
              {currentItems["Last week"] &&
                renderFileGrid(currentItems["Last week"], "Last week")}
            </>
          ) : (
            <div className="grid grid-cols-8 gap-4">
              {Array.isArray(currentItems) &&
                currentItems.map((item: FileItem, index) => (
                  <div
                    key={index}
                    className={`flex flex-col items-center p-2 rounded cursor-pointer transition-colors ${
                      selectedItems.includes(item.name)
                        ? "bg-blue-100 dark:bg-[#333333] border border-blue-300 dark:border-[#444444]"
                        : "hover:bg-gray-100 dark:hover:bg-[#333333] border border-transparent"
                    }`}
                    onClick={(e) => handleItemClick(item, e)}
                    onDoubleClick={() => handleItemDoubleClick(item)}
                  >
                    <div className="h-16 w-16 flex items-center justify-center mb-1">
                      <div className="scale-150">{getFileIcon(item)}</div>
                    </div>
                    <span className="text-xs text-center text-gray-700 dark:text-gray-200 truncate w-full">
                      {item.name}
                    </span>
                  </div>
                ))}
            </div>
          )}
        </div>
      </div>

      {/* Status bar */}
      <div className="h-6 bg-gray-100 dark:bg-[#1e1e1e] border-t border-gray-300 dark:border-[#333333] px-4 flex items-center justify-between text-xs text-gray-600 dark:text-gray-400">
        <span>
          {selectedItems.length > 0
            ? `${selectedItems.length} item${
                selectedItems.length > 1 ? "s" : ""
              } selected`
            : `${
                isFileGroup(currentItems)
                  ? Object.values(currentItems).flat().length
                  : Array.isArray(currentItems)
                  ? currentItems.length
                  : 0
              } items`}
        </span>
        <div className="flex items-center">
          <button className="h-5 w-5 p-0 hover:bg-gray-200 dark:hover:bg-[#333333] rounded-sm flex items-center justify-center">
            <Plus className="h-3 w-3 text-gray-600 dark:text-gray-300" />
          </button>
          <button className="h-5 w-5 p-0 hover:bg-gray-200 dark:hover:bg-[#333333] rounded-sm flex items-center justify-center">
            <Minus className="h-3 w-3 text-gray-600 dark:text-gray-300" />
          </button>
        </div>
      </div>
    </Application>
  );
};

export default FileExplorer;

"use client";

import React, {
  createContext,
  useContext,
  useState,
  ReactNode,
  useCallback,
  useMemo,
} from "react";

// File and folder types
export interface FileItem {
  id: string;
  name: string;
  type: "file" | "folder" | "drive" | "shortcut";
  path: string;
  extension?: string;
  size: number; // in bytes
  sizeFormatted: string; // human readable size
  modified: Date;
  modifiedFormatted: string; // human readable date
  isHidden: boolean;
  isReadOnly: boolean;
  icon?: string;
  thumbnail?: string;
  metadata?: Record<string, any>;
}

export interface FileGroup {
  [key: string]: FileItem[];
}

export interface FileSystem {
  drives: FileItem[];
  "This PC": FileItem[];
  Desktop: FileItem[];
  Documents: FileItem[];
  Pictures: FileItem[];
  Downloads: FileItem[];
  Music: FileItem[];
  Videos: FileItem[];
  [key: string]: FileItem[] | FileGroup;
}

export interface FileOperation {
  id: string;
  type: "copy" | "move" | "delete" | "rename" | "create";
  source: string[];
  destination?: string;
  status: "pending" | "in-progress" | "completed" | "failed";
  progress: number;
  error?: string;
  timestamp: Date;
}

export interface FileExplorerState {
  currentPath: string;
  selectedItems: string[];
  activeTab: string;
  tabs: string[];
  viewMode: "list" | "grid" | "details";
  sortBy: "name" | "type" | "size" | "modified";
  sortOrder: "asc" | "desc";
  showHidden: boolean;
  showExtensions: boolean;
  searchQuery: string;
  breadcrumbs: string[];
}

interface FileManagerContextType {
  // File system state
  fileSystem: FileSystem;
  currentPath: string;
  setCurrentPath: (path: string) => void;

  // File explorer state
  explorerState: FileExplorerState;
  updateExplorerState: (updates: Partial<FileExplorerState>) => void;

  // File operations
  fileOperations: FileOperation[];
  addFileOperation: (
    operation: Omit<FileOperation, "id" | "timestamp">
  ) => void;
  updateFileOperation: (id: string, updates: Partial<FileOperation>) => void;
  removeFileOperation: (id: string) => void;

  // File management functions
  getCurrentDirectoryContents: () => FileItem[];
  getFileByPath: (path: string) => FileItem | null;
  getParentPath: (path: string) => string;
  getBreadcrumbs: (path: string) => string[];

  // File operations
  createFolder: (name: string, path: string) => Promise<boolean>;
  createFile: (
    name: string,
    path: string,
    content?: string
  ) => Promise<boolean>;
  deleteItems: (paths: string[]) => Promise<boolean>;
  copyItems: (
    sourcePaths: string[],
    destinationPath: string
  ) => Promise<boolean>;
  moveItems: (
    sourcePaths: string[],
    destinationPath: string
  ) => Promise<boolean>;
  renameItem: (oldPath: string, newName: string) => Promise<boolean>;

  // Selection and navigation
  selectedItems: string[];
  setSelectedItems: (items: string[]) => void;
  selectItem: (itemId: string, multiSelect?: boolean) => void;
  clearSelection: () => void;

  // Search and filtering
  searchFiles: (query: string) => FileItem[];
  filterFiles: (files: FileItem[], filters: Partial<FileItem>) => FileItem[];

  // Utility functions
  formatFileSize: (bytes: number) => string;
  formatDate: (date: Date) => string;
  getFileIcon: (file: FileItem) => string;
  isValidFileName: (name: string) => boolean;
}

const FileManagerContext = createContext<FileManagerContextType | undefined>(
  undefined
);

interface FileManagerProviderProps {
  children: ReactNode;
}

export function FileManagerProvider({ children }: FileManagerProviderProps) {
  // File system state
  const [fileSystem, setFileSystem] = useState<FileSystem>({
    drives: [
      {
        id: "c-drive",
        name: "Local Disk (C:)",
        type: "drive",
        path: "C:",
        size: 0,
        sizeFormatted: "",
        modified: new Date(),
        modifiedFormatted: "Today",
        isHidden: false,
        isReadOnly: false,
        icon: "💾",
      },
    ],
    "This PC": [
      {
        id: "desktop",
        name: "Desktop",
        type: "folder",
        path: "Desktop",
        size: 0,
        sizeFormatted: "",
        modified: new Date(),
        modifiedFormatted: "Today",
        isHidden: false,
        isReadOnly: false,
        icon: "🖥️",
      },
      {
        id: "documents",
        name: "Documents",
        type: "folder",
        path: "Documents",
        size: 0,
        sizeFormatted: "",
        modified: new Date(),
        modifiedFormatted: "Today",
        isHidden: false,
        isReadOnly: false,
        icon: "📁",
      },
      {
        id: "pictures",
        name: "Pictures",
        type: "folder",
        path: "Pictures",
        size: 0,
        sizeFormatted: "",
        modified: new Date(),
        modifiedFormatted: "Today",
        isHidden: false,
        isReadOnly: false,
        icon: "🖼️",
      },
      {
        id: "downloads",
        name: "Downloads",
        type: "folder",
        path: "Downloads",
        size: 0,
        sizeFormatted: "",
        modified: new Date(),
        modifiedFormatted: "Today",
        isHidden: false,
        isReadOnly: false,
        icon: "⬇️",
      },
      {
        id: "music",
        name: "Music",
        type: "folder",
        path: "Music",
        size: 0,
        sizeFormatted: "",
        modified: new Date(),
        modifiedFormatted: "Today",
        isHidden: false,
        isReadOnly: false,
        icon: "🎵",
      },
      {
        id: "videos",
        name: "Videos",
        type: "folder",
        path: "Videos",
        size: 0,
        sizeFormatted: "",
        modified: new Date(),
        modifiedFormatted: "Today",
        isHidden: false,
        isReadOnly: false,
        icon: "🎬",
      },
    ],
    Desktop: [
      {
        id: "desktop-file-1",
        name: "README.md",
        type: "file",
        path: "Desktop/README.md",
        extension: "md",
        size: 1024,
        sizeFormatted: "1 KB",
        modified: new Date(),
        modifiedFormatted: "Today",
        isHidden: false,
        isReadOnly: false,
        icon: "📄",
      },
      {
        id: "desktop-file-2",
        name: "project.txt",
        type: "file",
        path: "Desktop/project.txt",
        extension: "txt",
        size: 512,
        sizeFormatted: "512 B",
        modified: new Date(),
        modifiedFormatted: "Today",
        isHidden: false,
        isReadOnly: false,
        icon: "📄",
      },
    ],
    Documents: [
      {
        id: "doc-file-1",
        name: "report.docx",
        type: "file",
        path: "Documents/report.docx",
        extension: "docx",
        size: 2048,
        sizeFormatted: "2 KB",
        modified: new Date(),
        modifiedFormatted: "Yesterday",
        isHidden: false,
        isReadOnly: false,
        icon: "📄",
      },
    ],
    Pictures: [],
    Downloads: [],
    Music: [],
    Videos: [],
  });

  // File explorer state
  const [explorerState, setExplorerState] = useState<FileExplorerState>({
    currentPath: "Desktop",
    selectedItems: [],
    activeTab: "Desktop",
    tabs: ["Desktop"],
    viewMode: "list",
    sortBy: "name",
    sortOrder: "asc",
    showHidden: false,
    showExtensions: true,
    searchQuery: "",
    breadcrumbs: ["Desktop"],
  });

  // File operations
  const [fileOperations, setFileOperations] = useState<FileOperation[]>([]);
  const [selectedItems, setSelectedItems] = useState<string[]>([]);

  // Update explorer state
  const updateExplorerState = useCallback(
    (updates: Partial<FileExplorerState>) => {
      setExplorerState((prev) => {
        const newState = { ...prev, ...updates };

        // Update breadcrumbs when path changes
        if (updates.currentPath) {
          newState.breadcrumbs = getBreadcrumbs(updates.currentPath);
        }

        return newState;
      });
    },
    []
  );

  // Set current path
  const setCurrentPath = useCallback(
    (path: string) => {
      updateExplorerState({ currentPath: path });
    },
    [updateExplorerState]
  );

  // Get current directory contents
  const getCurrentDirectoryContents = useCallback(() => {
    const path = explorerState.currentPath;
    const contents = fileSystem[path] || [];

    if (Array.isArray(contents)) {
      return contents;
    }

    return [];
  }, [explorerState.currentPath, fileSystem]);

  // Get file by path
  const getFileByPath = useCallback(
    (path: string) => {
      const parts = path.split("/");
      let current: any = fileSystem;

      for (const part of parts) {
        if (current && typeof current === "object") {
          current = current[part];
        } else {
          return null;
        }
      }

      return current || null;
    },
    [fileSystem]
  );

  // Get parent path
  const getParentPath = useCallback((path: string) => {
    const parts = path.split("/");
    if (parts.length <= 1) return "";
    return parts.slice(0, -1).join("/");
  }, []);

  // Get breadcrumbs
  const getBreadcrumbs = useCallback((path: string) => {
    if (!path) return [];
    return path.split("/").filter(Boolean);
  }, []);

  // Add file operation
  const addFileOperation = useCallback(
    (operation: Omit<FileOperation, "id" | "timestamp">) => {
      const newOperation: FileOperation = {
        ...operation,
        id: `op_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`,
        timestamp: new Date(),
      };

      setFileOperations((prev) => [...prev, newOperation]);
    },
    []
  );

  // Update file operation
  const updateFileOperation = useCallback(
    (id: string, updates: Partial<FileOperation>) => {
      setFileOperations((prev) =>
        prev.map((op) => (op.id === id ? { ...op, ...updates } : op))
      );
    },
    []
  );

  // Remove file operation
  const removeFileOperation = useCallback((id: string) => {
    setFileOperations((prev) => prev.filter((op) => op.id !== id));
  }, []);

  // File operations
  const createFolder = useCallback(
    async (name: string, path: string): Promise<boolean> => {
      try {
        const newFolder: FileItem = {
          id: `folder_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`,
          name,
          type: "folder",
          path: `${path}/${name}`,
          size: 0,
          sizeFormatted: "",
          modified: new Date(),
          modifiedFormatted: "Today",
          isHidden: false,
          isReadOnly: false,
          icon: "📁",
        };

        setFileSystem((prev) => ({
          ...prev,
          [path]: [...((prev[path] as FileItem[]) || []), newFolder],
        }));

        addFileOperation({
          type: "create",
          source: [name],
          status: "completed",
          progress: 100,
        });

        return true;
      } catch (error) {
        addFileOperation({
          type: "create",
          source: [name],
          status: "failed",
          progress: 0,
          error: error instanceof Error ? error.message : "Unknown error",
        });
        return false;
      }
    },
    [addFileOperation]
  );

  const createFile = useCallback(
    async (
      name: string,
      path: string,
      content: string = ""
    ): Promise<boolean> => {
      try {
        const extension = name.includes(".") ? name.split(".").pop() : "";
        const newFile: FileItem = {
          id: `file_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`,
          name,
          type: "file",
          path: `${path}/${name}`,
          extension,
          size: content.length,
          sizeFormatted: formatFileSize(content.length),
          modified: new Date(),
          modifiedFormatted: "Today",
          isHidden: false,
          isReadOnly: false,
          icon: getFileIcon({ name, type: "file", extension } as FileItem),
        };

        setFileSystem((prev) => ({
          ...prev,
          [path]: [...((prev[path] as FileItem[]) || []), newFile],
        }));

        addFileOperation({
          type: "create",
          source: [name],
          status: "completed",
          progress: 100,
        });

        return true;
      } catch (error) {
        addFileOperation({
          type: "create",
          source: [name],
          status: "failed",
          progress: 0,
          error: error instanceof Error ? error.message : "Unknown error",
        });
        return false;
      }
    },
    [addFileOperation]
  );

  const deleteItems = useCallback(
    async (paths: string[]): Promise<boolean> => {
      try {
        // Implementation would remove items from file system
        addFileOperation({
          type: "delete",
          source: paths,
          status: "completed",
          progress: 100,
        });
        return true;
      } catch (error) {
        addFileOperation({
          type: "delete",
          source: paths,
          status: "failed",
          progress: 0,
          error: error instanceof Error ? error.message : "Unknown error",
        });
        return false;
      }
    },
    [addFileOperation]
  );

  const copyItems = useCallback(
    async (
      sourcePaths: string[],
      destinationPath: string
    ): Promise<boolean> => {
      try {
        addFileOperation({
          type: "copy",
          source: sourcePaths,
          destination: destinationPath,
          status: "completed",
          progress: 100,
        });
        return true;
      } catch (error) {
        addFileOperation({
          type: "copy",
          source: sourcePaths,
          destination: destinationPath,
          status: "failed",
          progress: 0,
          error: error instanceof Error ? error.message : "Unknown error",
        });
        return false;
      }
    },
    [addFileOperation]
  );

  const moveItems = useCallback(
    async (
      sourcePaths: string[],
      destinationPath: string
    ): Promise<boolean> => {
      try {
        addFileOperation({
          type: "move",
          source: sourcePaths,
          destination: destinationPath,
          status: "completed",
          progress: 100,
        });
        return true;
      } catch (error) {
        addFileOperation({
          type: "move",
          source: sourcePaths,
          destination: destinationPath,
          status: "failed",
          progress: 0,
          error: error instanceof Error ? error.message : "Unknown error",
        });
        return false;
      }
    },
    [addFileOperation]
  );

  const renameItem = useCallback(
    async (oldPath: string, newName: string): Promise<boolean> => {
      try {
        addFileOperation({
          type: "rename",
          source: [oldPath],
          destination: newName,
          status: "completed",
          progress: 100,
        });
        return true;
      } catch (error) {
        addFileOperation({
          type: "rename",
          source: [oldPath],
          destination: newName,
          status: "failed",
          progress: 0,
          error: error instanceof Error ? error.message : "Unknown error",
        });
        return false;
      }
    },
    [addFileOperation]
  );

  // Selection functions
  const selectItem = useCallback(
    (itemId: string, multiSelect: boolean = false) => {
      if (multiSelect) {
        setSelectedItems((prev) =>
          prev.includes(itemId)
            ? prev.filter((id) => id !== itemId)
            : [...prev, itemId]
        );
      } else {
        setSelectedItems([itemId]);
      }
    },
    []
  );

  const clearSelection = useCallback(() => {
    setSelectedItems([]);
  }, []);

  // Search and filtering
  const searchFiles = useCallback(
    (query: string): FileItem[] => {
      if (!query.trim()) return [];

      const results: FileItem[] = [];
      const searchRecursive = (items: any, basePath: string = "") => {
        if (Array.isArray(items)) {
          items.forEach((item) => {
            if (item.name.toLowerCase().includes(query.toLowerCase())) {
              results.push(item);
            }
          });
        } else if (typeof items === "object") {
          Object.entries(items).forEach(([key, value]) => {
            if (key !== "drives") {
              searchRecursive(value, key);
            }
          });
        }
      };

      searchRecursive(fileSystem);
      return results;
    },
    [fileSystem]
  );

  const filterFiles = useCallback(
    (files: FileItem[], filters: Partial<FileItem>): FileItem[] => {
      return files.filter((file) => {
        return Object.entries(filters).every(([key, value]) => {
          if (value === undefined || value === null) return true;
          return file[key as keyof FileItem] === value;
        });
      });
    },
    []
  );

  // Utility functions
  const formatFileSize = useCallback((bytes: number): string => {
    if (bytes === 0) return "0 B";
    const k = 1024;
    const sizes = ["B", "KB", "MB", "GB", "TB"];
    const i = Math.floor(Math.log(bytes) / Math.log(k));
    return parseFloat((bytes / Math.pow(k, i)).toFixed(1)) + " " + sizes[i];
  }, []);

  const formatDate = useCallback((date: Date): string => {
    const now = new Date();
    const diffTime = Math.abs(now.getTime() - date.getTime());
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));

    if (diffDays === 1) return "Today";
    if (diffDays === 2) return "Yesterday";
    if (diffDays <= 7) return `${diffDays} days ago`;

    return date.toLocaleDateString();
  }, []);

  const getFileIcon = useCallback((file: FileItem): string => {
    if (file.type === "folder") return "📁";
    if (file.type === "drive") return "💾";

    const extension = file.extension?.toLowerCase();
    switch (extension) {
      case "txt":
        return "📄";
      case "doc":
      case "docx":
        return "📝";
      case "pdf":
        return "📕";
      case "jpg":
      case "jpeg":
      case "png":
      case "gif":
        return "🖼️";
      case "mp3":
      case "wav":
      case "flac":
        return "🎵";
      case "mp4":
      case "avi":
      case "mov":
        return "🎬";
      case "zip":
      case "rar":
      case "7z":
        return "📦";
      default:
        return "📄";
    }
  }, []);

  const isValidFileName = useCallback((name: string): boolean => {
    const invalidChars = /[<>:"/\\|?*]/;
    return !invalidChars.test(name) && name.trim().length > 0;
  }, []);

  const contextValue = useMemo<FileManagerContextType>(
    () => ({
      fileSystem,
      currentPath: explorerState.currentPath,
      setCurrentPath,
      explorerState,
      updateExplorerState,
      fileOperations,
      addFileOperation,
      updateFileOperation,
      removeFileOperation,
      getCurrentDirectoryContents,
      getFileByPath,
      getParentPath,
      getBreadcrumbs,
      createFolder,
      createFile,
      deleteItems,
      copyItems,
      moveItems,
      renameItem,
      selectedItems,
      setSelectedItems,
      selectItem,
      clearSelection,
      searchFiles,
      filterFiles,
      formatFileSize,
      formatDate,
      getFileIcon,
      isValidFileName,
    }),
    [
      fileSystem,
      explorerState,
      setCurrentPath,
      updateExplorerState,
      fileOperations,
      addFileOperation,
      updateFileOperation,
      removeFileOperation,
      getCurrentDirectoryContents,
      getFileByPath,
      getParentPath,
      getBreadcrumbs,
      createFolder,
      createFile,
      deleteItems,
      copyItems,
      moveItems,
      renameItem,
      selectedItems,
      setSelectedItems,
      selectItem,
      clearSelection,
      searchFiles,
      filterFiles,
      formatFileSize,
      formatDate,
      getFileIcon,
      isValidFileName,
    ]
  );

  return (
    <FileManagerContext.Provider value={contextValue}>
      {children}
    </FileManagerContext.Provider>
  );
}

export function useFileManager() {
  const context = useContext(FileManagerContext);
  if (context === undefined) {
    throw new Error("useFileManager must be used within a FileManagerProvider");
  }
  return context;
}

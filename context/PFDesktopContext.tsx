"use client";

import React, {
  createContext,
  useContext,
  useState,
  ReactNode,
  useCallback,
} from "react";

// Font options including dyslexia-friendly fonts
export type FontOption = "inter" | "opendyslexic" | "comic-sans" | "arial";

// Background options
export type BackgroundOption = "default" | "dark" | "light" | "custom";

// OS type
export type OSType = "mac" | "windows";

// Process/App types
export interface Process {
  id: string;
  title: string;
  type: "app" | "window";
  component: ReactNode;
  isFocused: boolean;
  isMinimized: boolean;
  isMaximized: boolean;
  zIndex: number;
  position: { x: number; y: number };
  size: { width: number; height: number };
  defaultSize: { width: number; height: number };
  defaultPosition: { x: number; y: number };
}

interface DesktopContextType {
  // OS type
  osType: OSType;
  setOSType: (os: OSType) => void;

  // Accessibility Controls
  zoomFactor: number;
  setZoomFactor: (factor: number) => void;
  font: FontOption;
  setFont: (font: FontOption) => void;

  // Background
  background: BackgroundOption;
  setBackground: (background: BackgroundOption) => void;
  customBackgroundUrl: string | null;
  setCustomBackgroundUrl: (url: string | null) => void;

  // Process Management
  processes: Process[];
  addProcess: (process: Omit<Process, "zIndex">) => void;
  removeProcess: (id: string) => void;
  focusProcess: (id: string) => void;
  minimizeProcess: (id: string) => void;
  restoreProcess: (id: string) => void;
  maximizeProcess: (id: string) => void;
  updateProcess: (id: string, updates: Partial<Process>) => void;
  updateProcessPosition: (id: string, x: number, y: number) => void;
  updateProcessSize: (id: string, width: number, height: number) => void;
  getNextZIndex: () => number;
  bringWindowIntoView: (id: string) => void;
  hasFullscreenWindow: () => boolean;

  // Font loading
  loadFont: (font: FontOption) => void;
}

const DesktopContext = createContext<DesktopContextType | undefined>(undefined);

interface DesktopProviderProps {
  children: ReactNode;
}

export function DesktopProvider({ children }: DesktopProviderProps) {
  const [osType, setOSType] = useState<OSType>("mac");
  const [zoomFactor, setZoomFactor] = useState(1);
  const [font, setFont] = useState<FontOption>("inter");
  const [background, setBackground] = useState<BackgroundOption>("default");
  const [customBackgroundUrl, setCustomBackgroundUrl] = useState<string | null>(
    "/space-wallpaper.png"
  );
  const [processes, setProcesses] = useState<Process[]>([]);
  const [nextZIndex, setNextZIndex] = useState(10000);

  // Process management functions
  const addProcess = useCallback(
    (process: Omit<Process, "zIndex">) => {
      const newProcess: Process = {
        ...process,
        zIndex: nextZIndex,
      };
      setProcesses((prev) => [...prev, newProcess]);
      setNextZIndex((prev) => prev + 1);
    },
    [nextZIndex]
  );

  const removeProcess = useCallback((id: string) => {
    setProcesses((prev) => prev.filter((p) => p.id !== id));
  }, []);

  const focusProcess = useCallback(
    (id: string) => {
      setProcesses((prev) =>
        prev.map((p) => ({
          ...p,
          isFocused: p.id === id,
          zIndex: p.id === id ? nextZIndex : p.zIndex,
        }))
      );
      setNextZIndex((prev) => prev + 1);
    },
    [nextZIndex]
  );

  const minimizeProcess = useCallback((id: string) => {
    setProcesses((prev) =>
      prev.map((p) => (p.id === id ? { ...p, isMinimized: true } : p))
    );
  }, []);

  const restoreProcess = useCallback((id: string) => {
    setProcesses((prev) =>
      prev.map((p) => (p.id === id ? { ...p, isMinimized: false } : p))
    );
  }, []);

  const maximizeProcess = useCallback(
    (id: string) => {
      setProcesses((prev) =>
        prev.map((p) => {
          if (p.id === id) {
            if (p.isMaximized) {
              // Restore to default size and position
              return {
                ...p,
                isMaximized: false,
                size: p.defaultSize,
                position: p.defaultPosition,
                zIndex: nextZIndex, // Give it a new z-index when restored
              };
            } else {
              // Maximize to full screen with highest z-index
              return {
                ...p,
                isMaximized: true,
                size: { width: window.innerWidth, height: window.innerHeight },
                position: { x: 0, y: 0 },
                zIndex: 100000, // Special z-index for fullscreen windows
              };
            }
          }
          return p;
        })
      );
      // Increment z-index counter when maximizing/restoring
      setNextZIndex((prev) => prev + 1);
    },
    [nextZIndex]
  );

  const updateProcess = useCallback((id: string, updates: Partial<Process>) => {
    setProcesses((prev) =>
      prev.map((p) => (p.id === id ? { ...p, ...updates } : p))
    );
  }, []);

  const updateProcessPosition = useCallback(
    (id: string, x: number, y: number) => {
      setProcesses((prev) =>
        prev.map((p) => (p.id === id ? { ...p, position: { x, y } } : p))
      );
    },
    []
  );

  const updateProcessSize = useCallback(
    (id: string, width: number, height: number) => {
      setProcesses((prev) =>
        prev.map((p) => (p.id === id ? { ...p, size: { width, height } } : p))
      );
    },
    []
  );

  const getNextZIndex = useCallback(() => {
    const newZIndex = nextZIndex;
    setNextZIndex((prev) => prev + 1);
    return newZIndex;
  }, [nextZIndex]);

  const bringWindowIntoView = useCallback((id: string) => {
    setProcesses((prev) =>
      prev.map((p) => {
        if (p.id === id) {
          // Check if window is off-screen and bring it back into view
          const viewportWidth = window.innerWidth;
          const viewportHeight = window.innerHeight;

          let newX = p.position.x;
          let newY = p.position.y;

          // If window is completely off-screen to the right, bring it to the right edge
          if (p.position.x > viewportWidth) {
            newX = Math.max(0, viewportWidth - p.size.width);
          }
          // If window is completely off-screen to the left, bring it to the left edge
          else if (p.position.x + p.size.width < 0) {
            newX = 0;
          }

          // If window is completely off-screen to the bottom, bring it to the bottom edge
          if (p.position.y > viewportHeight) {
            newY = Math.max(0, viewportHeight - p.size.height);
          }
          // If window is completely off-screen to the top, bring it to the top edge
          else if (p.position.y + p.size.height < 0) {
            newY = 0;
          }

          // Preserve fullscreen z-index if the window is maximized
          const newZIndex = p.isMaximized ? 100000 : p.zIndex;

          return { ...p, position: { x: newX, y: newY }, zIndex: newZIndex };
        }
        return p;
      })
    );
  }, []);

  // Check if any window is currently fullscreen
  const hasFullscreenWindow = useCallback(() => {
    return processes.some((p) => p.isMaximized);
  }, [processes]);

  // Load fonts dynamically
  const loadFont = useCallback((font: FontOption) => {
    const link = document.createElement("link");
    link.rel = "stylesheet";

    switch (font) {
      case "opendyslexic":
        link.href =
          "https://fonts.googleapis.com/css2?family=OpenDyslexic:wght@400;700&display=swap";
        break;
      case "comic-sans":
        link.href =
          "https://fonts.googleapis.com/css2?family=Comic+Neue:wght@400;700&display=swap";
        break;
      case "arial":
        // Arial is system font, no need to load
        return;
      default:
        // Inter is already loaded by Next.js
        return;
    }

    document.head.appendChild(link);
  }, []);

  const value: DesktopContextType = {
    osType,
    setOSType,
    zoomFactor,
    setZoomFactor,
    font,
    setFont,
    background,
    setBackground,
    customBackgroundUrl,
    setCustomBackgroundUrl,
    processes,
    addProcess,
    removeProcess,
    focusProcess,
    minimizeProcess,
    restoreProcess,
    maximizeProcess,
    updateProcess,
    updateProcessPosition,
    updateProcessSize,
    getNextZIndex,
    bringWindowIntoView,
    hasFullscreenWindow,
    loadFont,
  };

  return (
    <DesktopContext.Provider value={value}>{children}</DesktopContext.Provider>
  );
}

// Custom hook to use the desktop context
export function useDesktop() {
  const context = useContext(DesktopContext);
  if (context === undefined) {
    throw new Error("useDesktop must be used within a DesktopProvider");
  }
  return context;
}

// Hook specifically for background management
export function useBackground() {
  const {
    background,
    setBackground,
    customBackgroundUrl,
    setCustomBackgroundUrl,
  } = useDesktop();

  const getBackgroundStyle = () => {
    switch (background) {
      case "dark":
        return "bg-gray-900";
      case "light":
        return "bg-gray-100";
      case "custom":
        return customBackgroundUrl
          ? `bg-cover bg-center bg-no-repeat`
          : "bg-gray-800";
      default:
        return customBackgroundUrl
          ? `bg-cover bg-center bg-no-repeat`
          : "bg-gray-800";
    }
  };

  const getBackgroundImage = () => {
    if (
      (background === "custom" || background === "default") &&
      customBackgroundUrl
    ) {
      return {
        backgroundImage: `url(${customBackgroundUrl})`,
        backgroundSize: "cover",
        backgroundPosition: "center",
        backgroundRepeat: "no-repeat",
      };
    }
    return {};
  };

  return {
    background,
    setBackground,
    customBackgroundUrl,
    setCustomBackgroundUrl,
    getBackgroundStyle,
    getBackgroundImage,
  };
}

// Hook specifically for process management
export function useProcesses() {
  const {
    osType,
    setOSType,
    processes,
    addProcess,
    removeProcess,
    focusProcess,
    minimizeProcess,
    restoreProcess,
    maximizeProcess,
    updateProcess,
    updateProcessPosition,
    updateProcessSize,
    getNextZIndex,
    bringWindowIntoView,
    hasFullscreenWindow,
  } = useDesktop();

  return {
    osType,
    setOSType,
    processes,
    addProcess,
    removeProcess,
    focusProcess,
    minimizeProcess,
    restoreProcess,
    maximizeProcess,
    updateProcess,
    updateProcessPosition,
    updateProcessSize,
    getNextZIndex,
    bringWindowIntoView,
    hasFullscreenWindow,
  };
}

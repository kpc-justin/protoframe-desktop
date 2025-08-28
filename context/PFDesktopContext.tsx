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

// Visibility modes for processes
export type VisibilityMode =
  | "minimized"
  | "normal"
  | "fullscreen"
  | "presentation";

// Process/App types
export interface Process {
  id: string;
  title: string;
  type: "app" | "window";
  component: ReactNode;
  isFocused: boolean;
  visibilityMode: VisibilityMode;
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
  setProcessVisibility: (id: string, mode: VisibilityMode) => void;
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
  const [nextZIndex, setNextZIndex] = useState(100);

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
        prev.map((p) => {
          let newZIndex = p.zIndex;

          if (p.id === id) {
            // If the app is in fullscreen or presentation mode, keep the appropriate z-index
            if (p.visibilityMode === "fullscreen") {
              newZIndex = 2000; // Fullscreen z-index
            } else if (p.visibilityMode === "presentation") {
              newZIndex = 3000; // Presentation z-index
            } else {
              // Regular apps get next available z-index
              newZIndex = nextZIndex;
            }
          }

          return {
            ...p,
            isFocused: p.id === id,
            zIndex: newZIndex,
          };
        })
      );
      setNextZIndex((prev) => prev + 1);
    },
    [nextZIndex]
  );

  const setProcessVisibility = useCallback(
    (id: string, mode: VisibilityMode) => {
      setProcesses((prev) =>
        prev.map((p) => {
          if (p.id === id) {
            let newZIndex = p.zIndex;
            let newSize = p.size;
            let newPosition = p.position;

            switch (mode) {
              case "minimized":
                newZIndex = 0; // Will be hidden with CSS display: none
                break;
              case "normal":
                newZIndex = nextZIndex;
                newSize = p.defaultSize;
                newPosition = p.defaultPosition;
                break;
              case "fullscreen":
                newZIndex = 2000;
                newSize = {
                  width: window.innerWidth,
                  height: window.innerHeight,
                };
                newPosition = { x: 0, y: 0 };
                break;
              case "presentation":
                newZIndex = 3000;
                newSize = {
                  width: window.innerWidth,
                  height: window.innerHeight,
                };
                newPosition = { x: 0, y: 0 };
                break;
            }

            return {
              ...p,
              visibilityMode: mode,
              zIndex: newZIndex,
              size: newSize,
              position: newPosition,
            };
          }
          return p;
        })
      );
      // Increment z-index counter when changing visibility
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

          // Preserve appropriate z-index based on visibility mode
          let newZIndex = p.zIndex;
          if (p.visibilityMode === "fullscreen") {
            newZIndex = 2000;
          } else if (p.visibilityMode === "presentation") {
            newZIndex = 3000;
          }

          return { ...p, position: { x: newX, y: newY }, zIndex: newZIndex };
        }
        return p;
      })
    );
  }, []);

  // Check if any window is currently fullscreen or in presentation mode
  const hasFullscreenWindow = useCallback(() => {
    return processes.some(
      (p) =>
        p.visibilityMode === "fullscreen" || p.visibilityMode === "presentation"
    );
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
    setProcessVisibility,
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

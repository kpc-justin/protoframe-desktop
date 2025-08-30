"use client";

import React, {
  createContext,
  useContext,
  useState,
  ReactNode,
  useCallback,
  useEffect,
} from "react";

// Font options including dyslexia-friendly fonts
export type FontOption = "inter" | "opendyslexic" | "ibm-plex-mono" | "arial";

// Background options
export type BackgroundOption = string;

// Accent color options
export type AccentColor =
  | "blue"
  | "purple"
  | "green"
  | "red"
  | "yellow"
  | "pink"
  | "indigo"
  | "gray";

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
  switchOS: (os: OSType) => void;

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

  // Accent Color
  accentColor: AccentColor;
  setAccentColor: (color: AccentColor) => void;

  // Spotlight Management
  showSpotlight: boolean;
  setShowSpotlight: (show: boolean) => void;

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

export const DesktopContext = createContext<DesktopContextType | undefined>(
  undefined
);

interface DesktopProviderProps {
  children: ReactNode;
}

export function DesktopProvider({ children }: DesktopProviderProps) {
  const [osType, setOSType] = useState<OSType>("mac");

  // Custom OS switching function that updates process components
  const switchOS = useCallback(async (newOS: OSType) => {
    setOSType(newOS);

    // Update existing processes to use the new OS components
    setProcesses((prevProcesses) => {
      return prevProcesses.map((process) => {
        // Only update system apps that have OS-specific versions
        if (process.id === "file-explorer" || process.id === "settings") {
          // Dynamically import the appropriate component for the new OS
          let newComponent: ReactNode;

          if (newOS === "windows") {
            if (process.id === "file-explorer") {
              import("@/components/(windows)/file-explorer").then((module) => {
                // Update the process with the new component
                updateProcess(process.id, {
                  component: React.createElement(module.default, {
                    processId: process.id,
                  }),
                });
              });
            } else if (process.id === "settings") {
              import("@/components/(windows)/settings").then((module) => {
                updateProcess(process.id, {
                  component: React.createElement(module.default, {
                    processId: process.id,
                  }),
                });
              });
            }
          } else if (newOS === "mac") {
            if (process.id === "file-explorer") {
              import("@/components/(mac)/file-explorer").then((module) => {
                updateProcess(process.id, {
                  component: React.createElement(module.default, {
                    processId: process.id,
                  }),
                });
              });
            } else if (process.id === "settings") {
              import("@/components/(mac)/settings").then((module) => {
                updateProcess(process.id, {
                  component: React.createElement(module.default, {
                    processId: process.id,
                  }),
                });
              });
            }
          }
        }

        return process;
      });
    });
  }, []);
  const [zoomFactor, setZoomFactor] = useState(1);
  const [font, setFont] = useState<FontOption>("inter");
  const [background, setBackground] = useState<BackgroundOption>(
    "/space-wallpaper.png"
  );
  const [customBackgroundUrl, setCustomBackgroundUrl] = useState<string | null>(
    "/space-wallpaper.png"
  );
  const [accentColor, setAccentColor] = useState<AccentColor>("blue");
  const [showSpotlight, setShowSpotlight] = useState(false);
  const [processes, setProcesses] = useState<Process[]>([]);
  const [nextZIndex, setNextZIndex] = useState(100);

  // Apply font on mount
  useEffect(() => {
    loadFont(font);
  }, []);

  // Apply zoom factor to document using CSS custom properties
  useEffect(() => {
    const root = document.documentElement;

    // Set CSS custom properties for zoom
    root.style.setProperty("--zoom-factor", zoomFactor.toString());
    root.style.setProperty("--zoom-scale", `${zoomFactor}`);

    // Zoom is now applied directly to individual components via CSS classes
    // No container-level scaling needed
  }, [zoomFactor]);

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
        prev.map((p) => {
          if (p.id === id) {
            // Get viewport dimensions
            const viewportWidth = window.innerWidth;
            const viewportHeight = window.innerHeight;

            // Apply boundary constraints to prevent windows from going off-screen
            let constrainedX = x;
            let constrainedY = y;

            // Constrain X position - ensure at least part of the window is visible
            if (x + p.size.width < 50) {
              // If window would be mostly off-screen to the left, keep it visible
              constrainedX = Math.max(-p.size.width + 50, 0);
            } else if (x > viewportWidth - 50) {
              // If window would be mostly off-screen to the right, keep it visible
              constrainedX = Math.min(
                viewportWidth - 50,
                viewportWidth - p.size.width
              );
            }

            // Constrain Y position - ensure at least part of the window is visible
            if (y + p.size.height < 50) {
              // If window would be mostly off-screen to the top, keep it visible
              constrainedY = Math.max(-p.size.height + 50, 0);
            } else if (y > viewportHeight - 50) {
              // If window would be mostly off-screen to the bottom, keep it visible
              constrainedY = Math.min(
                viewportHeight - 50,
                viewportHeight - p.size.height
              );
            }

            return { ...p, position: { x: constrainedX, y: constrainedY } };
          }
          return p;
        })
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
      case "inter":
        // Inter is already loaded by Next.js
        break;
      case "opendyslexic":
        // Load OpenDyslexic using @font-face
        const existingOpenDyslexic =
          document.querySelector("#opendyslexic-font");
        if (!existingOpenDyslexic) {
          const style = document.createElement("style");
          style.id = "opendyslexic-font";
          style.textContent = `
            @font-face {
              font-family: 'OpenDyslexic';
              src: url('/OpenDyslexic-Regular.otf') format('opentype');
              font-weight: normal;
              font-style: normal;
            }
            @font-face {
              font-family: 'OpenDyslexic';
              src: url('/OpenDyslexic-Bold.otf') format('opentype');
              font-weight: bold;
              font-style: normal;
            }
            @font-face {
              font-family: 'OpenDyslexic';
              src: url('/OpenDyslexic-Italic.otf') format('opentype');
              font-weight: normal;
              font-style: italic;
            }
            @font-face {
              font-family: 'OpenDyslexic';
              src: url('/OpenDyslexic-BoldItalic.otf') format('opentype');
              font-weight: bold;
              font-style: italic;
            }
          `;
          document.head.appendChild(style);
        }
        break;
      case "ibm-plex-mono":
        // Load IBM Plex Mono from Google Fonts
        const existingIbmPlex = document.querySelector("#ibm-plex-font");
        if (!existingIbmPlex) {
          const link = document.createElement("link");
          link.id = "ibm-plex-font";
          link.rel = "stylesheet";
          link.href =
            "https://fonts.googleapis.com/css2?family=IBM+Plex+Mono:ital,wght@0,400;0,500;0,600;0,700;1,400;1,500;1,600;1,700&display=swap";
          document.head.appendChild(link);
        }
        break;
      case "arial":
        // Arial is system font, no need to load
        break;
      default:
        break;
    }

    // Only append link if we have a href (for external fonts)
    if (link.href) {
      link.onerror = () => {
        console.warn(`Failed to load font: ${font}`);
        // Fallback to Comic Sans if OpenDyslexic fails
        if (font === "opendyslexic") {
          const body = document.body;
          body.style.fontFamily = "Comic Neue, system-ui, sans-serif";
          document.documentElement.style.fontFamily =
            "Comic Neue, system-ui, sans-serif";
        }
      };
      document.head.appendChild(link);
    }

    // Apply the font to the body element
    const body = document.body;
    let fontFamily = "";

    switch (font) {
      case "inter":
        fontFamily = "Inter, system-ui, sans-serif";
        break;
      case "opendyslexic":
        fontFamily = "OpenDyslexic, 'Comic Neue', system-ui, sans-serif";
        break;
      case "ibm-plex-mono":
        fontFamily = "'IBM Plex Mono', monospace";
        break;
      case "arial":
        fontFamily = "Arial, system-ui, sans-serif";
        break;
      default:
        fontFamily = "Inter, system-ui, sans-serif";
    }

    body.style.fontFamily = fontFamily;

    // Also apply to html element to ensure it cascades properly
    document.documentElement.style.fontFamily = fontFamily;

    // Force the font on all elements by adding a CSS class
    const existingFontClass = document.querySelector(".applied-font");
    if (existingFontClass) {
      existingFontClass.remove();
    }

    const style = document.createElement("style");
    style.className = "applied-font";
    style.textContent = `
      * {
        font-family: ${fontFamily} !important;
      }
    `;
    document.head.appendChild(style);

    console.log(`Font applied: ${font} -> ${fontFamily}`);
    console.log(`Body font-family: ${body.style.fontFamily}`);
    console.log(
      `Computed font-family: ${window.getComputedStyle(body).fontFamily}`
    );
  }, []);

  const value: DesktopContextType = {
    osType,
    setOSType,
    switchOS,
    zoomFactor,
    setZoomFactor,
    font,
    setFont,
    background,
    setBackground,
    customBackgroundUrl,
    setCustomBackgroundUrl,
    accentColor,
    setAccentColor,
    showSpotlight,
    setShowSpotlight,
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

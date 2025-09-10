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
export type BackgroundOption = "default" | "dark" | "light" | string;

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

// Guided flow step interface
export interface GuidedFlowStep {
  title: string;
  detail: string;
  icon: string;
  target?: string; // CSS selector (id or class) to target the element
  position?: "top" | "bottom" | "left" | "right" | "center"; // Position of tooltip relative to target
  offset?: { x: number; y: number }; // Custom offset for positioning
  disabled?: boolean; // Whether this step is disabled (default: false)
}

// Guided flow state interface
export interface GuidedFlowState {
  isActive: boolean;
  currentStepIndex: number;
  steps: GuidedFlowStep[];
  isCompleted: boolean;
}

// Visibility modes for processes
export type VisibilityMode =
  | "normal"
  | "minimized"
  | "maximized"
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

export type Theme = "light" | "dark" | "system";

interface DesktopContextType {
  // OS type
  osType: OSType;
  setOSType: (os: OSType) => void;
  switchOS: (os: OSType) => void;

  // Theme Management
  theme: Theme;
  setTheme: (theme: Theme) => void;
  themeOptions: Array<{ value: Theme; label: string; description: string }>;
  resolvedTheme: "light" | "dark";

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

  // Guided Flow Management
  guidedFlow: GuidedFlowState;
  startGuidedFlow: (steps: GuidedFlowStep[]) => void;
  setGuidedFlowStep: (stepIndex: number) => void;
  nextStep: () => void;
  previousStep: () => void;
  completeGuidedFlow: () => void;
  skipGuidedFlow: () => void;
  resetGuidedFlow: () => void;
}

export const DesktopContext = createContext<DesktopContextType | undefined>(
  undefined
);

interface DesktopProviderProps {
  children: ReactNode;
}

export function DesktopProvider({ children }: DesktopProviderProps) {
  const [osType, setOSType] = useState<OSType>("mac");

  // Theme Management
  const [theme, setThemeState] = useState<Theme>(() => {
    // Try to get user preference from localStorage, fallback to "system"
    if (typeof window !== "undefined") {
      const saved = localStorage.getItem("userThemePreference");
      return (saved as Theme) || "system";
    }
    return "system";
  });

  // Get the actual resolved theme (light or dark)
  const getResolvedTheme = useCallback(
    (preference: Theme): "light" | "dark" => {
      if (preference === "system") {
        if (typeof window !== "undefined") {
          const mediaQuery = window.matchMedia("(prefers-color-scheme: dark)");
          return mediaQuery.matches ? "dark" : "light";
        }
        return "light";
      }
      return preference;
    },
    []
  );

  // Apply theme to document for Tailwind dark: variant
  const setTheme = useCallback(
    (preference: Theme) => {
      setThemeState(preference);

      // Save user preference to localStorage
      if (typeof window !== "undefined") {
        localStorage.setItem("userThemePreference", preference);
      }

      // Get the actual resolved theme and apply it
      const resolvedTheme = getResolvedTheme(preference);
      const root = document.documentElement;

      // Store the actual applied theme in localStorage
      if (typeof window !== "undefined") {
        localStorage.setItem("theme", resolvedTheme);
      }

      // Apply the resolved theme
      root.classList.toggle("dark", resolvedTheme === "dark");
    },
    [getResolvedTheme]
  );

  // Initialize theme and handle system theme changes
  useEffect(() => {
    // Apply theme immediately on mount
    const root = document.documentElement;
    const resolvedTheme = getResolvedTheme(theme);
    root.classList.toggle("dark", resolvedTheme === "dark");

    // Listen for system theme changes when using "system" theme
    if (theme === "system") {
      const mediaQuery = window.matchMedia("(prefers-color-scheme: dark)");
      const handleChange = () => {
        const root = document.documentElement;
        const resolvedTheme = getResolvedTheme(theme);
        root.classList.toggle("dark", resolvedTheme === "dark");

        // Update localStorage with new resolved theme
        if (typeof window !== "undefined") {
          localStorage.setItem("theme", resolvedTheme);
        }
      };

      mediaQuery.addEventListener("change", handleChange);
      return () => mediaQuery.removeEventListener("change", handleChange);
    }
  }, [theme, getResolvedTheme]);

  const themeOptions = [
    {
      value: "light" as Theme,
      label: "Light",
      description: "Bright, clean interface",
    },
    { value: "dark" as Theme, label: "Dark", description: "Easy on the eyes" },
    {
      value: "system" as Theme,
      label: "System",
      description: "Follows system preference",
    },
  ];

  // Accessibility Controls
  const [zoomFactor, setZoomFactor] = useState(1);
  const [font, setFont] = useState<FontOption>("inter");

  // Background
  const [background, setBackground] = useState<BackgroundOption>("default");
  const [customBackgroundUrl, setCustomBackgroundUrl] = useState<string | null>(
    "/space-wallpaper.png"
  );

  // Accent Color
  const [accentColor, setAccentColor] = useState<AccentColor>("blue");

  // Spotlight Management
  const [showSpotlight, setShowSpotlight] = useState(false);

  // Process Management
  const [processes, setProcesses] = useState<Process[]>([]);
  const [nextZIndex, setNextZIndex] = useState(1000);

  // Guided Flow Management
  const [guidedFlow, setGuidedFlow] = useState<GuidedFlowState>({
    isActive: false,
    currentStepIndex: 0,
    steps: [],
    isCompleted: false,
  });

  const getNextZIndex = useCallback(() => {
    const newZIndex = nextZIndex;
    setNextZIndex((prev) => prev + 1);
    return newZIndex;
  }, [nextZIndex]);

  const addProcess = useCallback(
    (process: Omit<Process, "zIndex">) => {
      const newProcess: Process = {
        ...process,
        zIndex: getNextZIndex(),
      };
      setProcesses((prev) => [...prev, newProcess]);
    },
    [getNextZIndex]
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
          zIndex: p.id === id ? getNextZIndex() : p.zIndex,
        }))
      );
    },
    [getNextZIndex]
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
                newZIndex = getNextZIndex();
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
    },
    [getNextZIndex]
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

  // Custom OS switching function that updates process components
  const switchOS = useCallback(
    async (newOS: OSType) => {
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
                import("@/components/(windows)/file-explorer").then(
                  (module) => {
                    // Update the process with the new component
                    updateProcess(process.id, {
                      component: React.createElement(module.default, {
                        processId: process.id,
                      }),
                    });
                  }
                );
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
    },
    [updateProcess]
  );

  // Load fonts dynamically
  const loadFont = useCallback((font: FontOption) => {
    let fontFamily: string;

    switch (font) {
      case "inter":
        fontFamily = "Inter, system-ui, sans-serif";
        break;
      case "opendyslexic":
        fontFamily = "OpenDyslexic, system-ui, sans-serif";
        break;
      case "ibm-plex-mono":
        fontFamily = "IBM Plex Mono, monospace";
        break;
      case "arial":
        fontFamily = "Arial, system-ui, sans-serif";
        break;
      default:
        fontFamily = "Inter, system-ui, sans-serif";
    }

    const body = document.body;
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

  // Apply font on mount
  useEffect(() => {
    loadFont(font);
  }, [font, loadFont]);

  // Apply zoom factor to document using CSS custom properties
  useEffect(() => {
    const root = document.documentElement;

    // Set CSS custom properties for zoom
    root.style.setProperty("--zoom-factor", zoomFactor.toString());
    root.style.setProperty("--zoom-scale", `${zoomFactor}`);

    // Zoom is now applied directly to individual components via CSS classes
    // No container-level scaling needed
  }, [zoomFactor]);

  // Guided Flow Methods
  const startGuidedFlow = useCallback((steps: GuidedFlowStep[]) => {
    setGuidedFlow({
      isActive: true,
      currentStepIndex: 0,
      steps,
      isCompleted: false,
    });
  }, []);

  const setGuidedFlowStep = useCallback((stepIndex: number) => {
    setGuidedFlow((prev) => ({
      ...prev,
      currentStepIndex: Math.max(0, Math.min(stepIndex, prev.steps.length - 1)),
    }));
  }, []);

  const nextStep = useCallback(() => {
    setGuidedFlow((prev) => {
      if (prev.currentStepIndex < prev.steps.length - 1) {
        return {
          ...prev,
          currentStepIndex: prev.currentStepIndex + 1,
        };
      } else {
        return {
          ...prev,
          isCompleted: true,
          isActive: false,
        };
      }
    });
  }, []);

  const previousStep = useCallback(() => {
    setGuidedFlow((prev) => {
      if (prev.currentStepIndex > 0) {
        return {
          ...prev,
          currentStepIndex: prev.currentStepIndex - 1,
        };
      }
      return prev;
    });
  }, []);

  const completeGuidedFlow = useCallback(() => {
    setGuidedFlow((prev) => ({
      ...prev,
      isCompleted: true,
      isActive: false,
    }));
  }, []);

  const skipGuidedFlow = useCallback(() => {
    setGuidedFlow((prev) => ({
      ...prev,
      isActive: false,
    }));
  }, []);

  const resetGuidedFlow = useCallback(() => {
    setGuidedFlow({
      isActive: false,
      currentStepIndex: 0,
      steps: [],
      isCompleted: false,
    });
  }, []);

  const value: DesktopContextType = {
    osType,
    setOSType,
    switchOS,
    theme,
    setTheme,
    themeOptions,
    resolvedTheme: getResolvedTheme(theme),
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
    guidedFlow,
    startGuidedFlow,
    setGuidedFlowStep,
    nextStep,
    previousStep,
    completeGuidedFlow,
    skipGuidedFlow,
    resetGuidedFlow,
  };

  return (
    <DesktopContext.Provider value={value}>{children}</DesktopContext.Provider>
  );
}

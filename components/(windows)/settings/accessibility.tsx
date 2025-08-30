import React, { useState, useEffect, useRef } from "react";
import { Users, Eye, Type, Check } from "lucide-react";
import { useSettings } from "@/hooks/useSettings";
import Button from "@/components/ui/button";

const Accessibility = () => {
  const { zoomFactor, changeZoom, font, changeFont, fontOptions, accentColor } =
    useSettings();

  // Local state for zoom slider with debouncing
  const [localZoom, setLocalZoom] = useState(zoomFactor);

  useEffect(() => {
    // Debounce then changeZoom()
    const timeout = setTimeout(() => {
      console.log("Changing zoom to", localZoom);
      changeZoom(localZoom);
    }, 300);

    return () => clearTimeout(timeout);
  }, [localZoom]);

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-2xl font-semibold mb-2">Accessibility</h2>
        <p className="text-gray-600 dark:text-gray-300">
          Make ProtoFrame easier to use
        </p>
      </div>

      <div className="space-y-6">
        {/* Font Selection */}
        <div className="space-y-3">
          <h3 className="text-lg font-medium flex items-center gap-2">
            <Type className="h-5 w-5" />
            Font Selection
          </h3>
          <p className="text-sm text-gray-600 dark:text-gray-300">
            Current font: <span className="font-medium">{font}</span>
          </p>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
            {fontOptions.map((option) => (
              <Button
                key={option.value}
                variant={font === option.value ? "accent" : "outline"}
                accentColor={accentColor}
                onClick={() => changeFont(option.value as any)}
                className="w-full h-auto p-4 text-left justify-start"
              >
                <div className="flex items-center justify-between w-full">
                  <div>
                    <div
                      className="font-medium"
                      style={{
                        fontFamily:
                          option.value === "inter"
                            ? "Inter, system-ui, sans-serif"
                            : option.value === "opendyslexic"
                            ? "OpenDyslexic, 'Comic Neue', system-ui, sans-serif"
                            : option.value === "ibm-plex-mono"
                            ? "'IBM Plex Mono', monospace"
                            : option.value === "arial"
                            ? "Arial, system-ui, sans-serif"
                            : "Inter, system-ui, sans-serif",
                      }}
                    >
                      {option.label}
                    </div>
                    <div className="text-sm text-gray-600 dark:text-gray-300">
                      {option.description}
                    </div>
                  </div>
                  {font === option.value && <Check className="h-5 w-5" />}
                </div>
              </Button>
            ))}
          </div>
        </div>

        {/* Zoom Control */}
        <div className="space-y-3">
          <h3 className="text-lg font-medium flex items-center gap-2">
            <Eye className="h-5 w-5" />
            Zoom Level
          </h3>
          <div className="space-y-2">
            <div className="flex items-center justify-between">
              <span className="text-sm text-gray-600 dark:text-gray-300">
                80%
              </span>
              <span className="text-sm font-medium">
                {Math.round(localZoom * 100)}%
              </span>
              <span className="text-sm text-gray-600 dark:text-gray-300">
                150%
              </span>
            </div>
            <input
              type="range"
              min="0.8"
              max="1.5"
              step="0.1"
              value={localZoom}
              onChange={(e) => setLocalZoom(parseFloat(e.target.value))}
              className={`w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer slider slider-${accentColor}`}
            />
          </div>
        </div>
      </div>
    </div>
  );
};

export default Accessibility;

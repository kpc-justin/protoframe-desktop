import React from "react";
import { Palette, Check } from "lucide-react";
import { useSettings } from "@/hooks/useSettings";
import { useTheme } from "@/hooks/useTheme";
import Button from "@/components/ui/button";

const Personalization = () => {
  const { background, setBackground, accentColor, setAccentColor } =
    useSettings();
  const { theme, setTheme, themeOptions } = useTheme();

  // Background image options
  const backgroundImages = [
    { src: "/space-wallpaper.png", alt: "Nebula/Galaxy" },
    { src: "/mountain-landscape.png", alt: "Mountain Landscape" },
    { src: "/tropical-sunset.png", alt: "Tropical Beach" },
  ];

  return (
    <div className="space-y-8">
      <div>
        <h2 className="text-2xl font-semibold mb-2">Personalization</h2>
        <p className="text-gray-600 dark:text-gray-300">
          Customize your desktop experience
        </p>
      </div>

      <div className="space-y-8">
        {/* Theme Selection */}
        <div className="space-y-4">
          <h3 className="text-xl font-medium">Theme</h3>
          <p className="text-gray-600 dark:text-gray-300">
            Choose your preferred color scheme
          </p>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
            {themeOptions.map((option) => (
              <Button
                key={option.value}
                variant={theme === option.value ? "accent" : "outline"}
                accentColor={accentColor}
                onClick={() => setTheme(option.value as any)}
                className="w-full h-auto p-4 text-left justify-start"
              >
                <div className="flex items-center justify-between w-full">
                  <div>
                    <div className="font-medium">{option.label}</div>
                    <div className="text-sm text-gray-600 dark:text-gray-300">
                      {option.description}
                    </div>
                  </div>
                  {theme === option.value && <Check className="h-5 w-5" />}
                </div>
              </Button>
            ))}
          </div>
        </div>

        {/* Desktop Background */}
        <div className="space-y-4">
          <h3 className="text-xl font-medium">Desktop Background</h3>
          <p className="text-gray-600 dark:text-gray-300">
            Choose a background for your desktop.
          </p>
          <div className="grid grid-cols-3 gap-4">
            {backgroundImages.map((bg) => (
              <button
                key={bg.src}
                onClick={() => setBackground(bg.src)}
                className={`relative aspect-video rounded-lg overflow-hidden border-2 transition-all hover:scale-105 ${
                  background === bg.src
                    ? "border-blue-500"
                    : "border-gray-200 hover:border-gray-300"
                }`}
              >
                <img
                  src={bg.src}
                  alt={bg.alt}
                  className="w-full h-full object-cover"
                />
                {background === bg.src && (
                  <div
                    className={`absolute top-2 left-2 w-6 h-6 rounded-full flex items-center justify-center ${
                      accentColor === "blue"
                        ? "bg-blue-500"
                        : accentColor === "purple"
                        ? "bg-purple-500"
                        : accentColor === "green"
                        ? "bg-green-500"
                        : accentColor === "red"
                        ? "bg-red-500"
                        : accentColor === "yellow"
                        ? "bg-yellow-500"
                        : accentColor === "pink"
                        ? "bg-pink-500"
                        : accentColor === "indigo"
                        ? "bg-indigo-500"
                        : accentColor === "gray"
                        ? "bg-gray-500"
                        : "bg-blue-500"
                    }`}
                  >
                    <Check className="h-4 w-4 text-white" />
                  </div>
                )}
              </button>
            ))}
          </div>
        </div>

        {/* Accent Colors */}
        <div className="space-y-4">
          <h3 className="text-xl font-medium">Accent Colors</h3>
          <p className="text-gray-300">
            Choose an accent color that appears on buttons, links, and selected
            items.
          </p>
          <div className="grid grid-cols-7 gap-3">
            {[
              { color: "bg-blue-500", value: "blue" },
              { color: "bg-purple-500", value: "purple" },
              { color: "bg-green-500", value: "green" },
              { color: "bg-red-500", value: "red" },
              { color: "bg-yellow-500", value: "yellow" },
              { color: "bg-pink-500", value: "pink" },
              { color: "bg-indigo-500", value: "indigo" },
              { color: "bg-gray-500", value: "gray" },
            ].map((swatch) => (
              <button
                key={swatch.value}
                onClick={() => setAccentColor(swatch.value as any)}
                className={`w-12 h-12 ${
                  swatch.color
                } rounded-lg border-2 transition-all hover:scale-110 ${
                  accentColor === swatch.value
                    ? `border-white ring-2 ${
                        swatch.value === "blue"
                          ? "ring-blue-300"
                          : swatch.value === "purple"
                          ? "ring-purple-300"
                          : swatch.value === "green"
                          ? "ring-green-300"
                          : swatch.value === "red"
                          ? "ring-red-300"
                          : swatch.value === "yellow"
                          ? "ring-yellow-300"
                          : swatch.value === "pink"
                          ? "ring-pink-300"
                          : swatch.value === "indigo"
                          ? "ring-indigo-300"
                          : swatch.value === "gray"
                          ? "ring-gray-300"
                          : "ring-blue-300"
                      }`
                    : "border-gray-200 hover:border-gray-300"
                }`}
              >
                {accentColor === swatch.value && (
                  <Check className="w-full h-full text-white flex items-center justify-center" />
                )}
              </button>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Personalization;

import React from "react";
import { Monitor } from "lucide-react";
import { useSettings } from "@/hooks/useSettings";

const Apps = () => {
  const { accentColor } = useSettings();

  // Get accent color classes
  const getAccentColorClasses = () => {
    switch (accentColor) {
      case "blue":
        return "bg-blue-600";
      case "purple":
        return "bg-purple-600";
      case "green":
        return "bg-green-600";
      case "red":
        return "bg-red-600";
      case "yellow":
        return "bg-yellow-600";
      case "pink":
        return "bg-pink-600";
      case "indigo":
        return "bg-indigo-600";
      case "gray":
        return "bg-gray-600";
      default:
        return "bg-blue-600";
    }
  };

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-2xl font-semibold mb-2">Apps</h2>
        <p className="text-gray-600 dark:text-gray-300">
          Manage installed applications and updates
        </p>
      </div>

      <div className="space-y-6">
        <div className="p-4 border border-gray-200 dark:border-gray-700 rounded-lg">
          <h3 className="font-medium mb-2">Installed Apps</h3>
          <div className="space-y-2">
            <div className="flex items-center justify-between p-2 bg-gray-50 dark:bg-gray-800 rounded">
              <span className="text-gray-900 dark:text-gray-100">
                ProtoFrame Desktop
              </span>
              <span className="text-sm text-gray-600 dark:text-gray-400">
                v0.2.0
              </span>
            </div>
            <div className="flex items-center justify-between p-2 bg-gray-50 dark:bg-gray-800 rounded">
              <span className="text-gray-900 dark:text-gray-100">
                File Explorer
              </span>
              <span className="text-sm text-gray-600 dark:text-gray-400">
                v1.0.0
              </span>
            </div>
          </div>
        </div>

        <div className="p-4 border border-gray-200 dark:border-gray-700 rounded-lg">
          <h3 className="font-medium mb-2">Auto-updates</h3>
          <div className="flex items-center justify-between">
            <span className="text-sm text-gray-600 dark:text-gray-300">
              Automatically check for updates
            </span>
            <button
              className={`relative inline-flex h-6 w-11 items-center rounded-full ${getAccentColorClasses()}`}
            >
              <span className="inline-block h-4 w-4 transform translate-x-6 rounded-full bg-white" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Apps;

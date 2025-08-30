import React from "react";
import { Smartphone } from "lucide-react";
import { useSettings } from "@/hooks/useSettings";

const Mobile = () => {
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
        <h2 className="text-2xl font-semibold mb-2">Mobile Controller</h2>
        <p className="text-muted-foreground">
          Control ProtoFrame from your mobile device
        </p>
      </div>

      <div className="space-y-6">
        <div className="p-4 border rounded-lg">
          <h3 className="font-medium mb-2">Enable Mobile Control</h3>
          <p className="text-sm text-muted-foreground mb-4">
            Allow mobile devices to control ProtoFrame
          </p>
          <div className="flex items-center justify-between">
            <span className="text-sm text-muted-foreground">
              Mobile control enabled
            </span>
            <button
              className={`relative inline-flex h-6 w-11 items-center rounded-full ${getAccentColorClasses()}`}
            >
              <span className="inline-block h-4 w-4 transform translate-x-6 rounded-full bg-white" />
            </button>
          </div>
        </div>

        <div className="p-4 border rounded-lg">
          <h3 className="font-medium mb-2">Connection Code</h3>
          <p className="text-sm text-muted-foreground mb-4">
            Use this code to connect your mobile device
          </p>
          <div className="bg-gray-100 p-3 rounded-lg text-center">
            <span className="text-2xl font-mono font-bold text-gray-800">
              ABC-123
            </span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Mobile;

import React from "react";
import { Volume2 } from "lucide-react";
import { useSettings } from "@/hooks/useSettings";
import Toggle from "@/components/ui/toggle";

const Sound = () => {
  const { accentColor } = useSettings();

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-2xl font-semibold mb-2">Sound</h2>
        <p className="text-gray-600 dark:text-gray-300">
          Manage system audio and notifications
        </p>
      </div>

      <div className="space-y-6">
        <div className="p-4 border rounded-lg">
          <h3 className="font-medium mb-2">System Volume</h3>
          <div className="space-y-2">
            <div className="flex items-center justify-between">
              <span className="text-sm text-gray-600 dark:text-gray-300">
                0%
              </span>
              <span className="text-sm font-medium">75%</span>
              <span className="text-sm text-gray-600 dark:text-gray-300">
                100%
              </span>
            </div>
            <input
              type="range"
              min="0"
              max="100"
              defaultValue={75}
              className={`w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer slider slider-${accentColor}`}
            />
          </div>
        </div>

        <div className="p-4 border rounded-lg">
          <h3 className="font-medium mb-2">Notification Sounds</h3>
          <div className="flex items-center justify-between">
            <span className="text-sm text-gray-600 dark:text-gray-300">
              Play notification sounds
            </span>
            <Toggle
              checked={true}
              accentColor={accentColor}
              onChange={() => {}}
            />
          </div>
        </div>
      </div>
    </div>
  );
};

export default Sound;

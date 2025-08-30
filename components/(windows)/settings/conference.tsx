import React from "react";
import { Presentation } from "lucide-react";
import { useSettings } from "@/hooks/useSettings";
import Select from "@/components/ui/select";

const Conference = () => {
  const { accentColor } = useSettings();

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-2xl font-semibold mb-2">Conference Audio</h2>
        <p className="text-gray-600 dark:text-gray-300">
          Configure audio settings for conferences and meetings
        </p>
      </div>

      <div className="space-y-6">
        <div className="p-4 border rounded-lg">
          <h3 className="font-medium mb-2">Audio Input</h3>
          <p className="text-sm text-gray-600 dark:text-gray-300 mb-4">
            Select your microphone
          </p>
          <Select accentColor={accentColor}>
            <option>Default Microphone</option>
            <option>USB Microphone</option>
            <option>Built-in Microphone</option>
          </Select>
        </div>

        <div className="p-4 border rounded-lg">
          <h3 className="font-medium mb-2">Audio Output</h3>
          <p className="text-sm text-gray-600 dark:text-gray-300 mb-4">
            Select your speakers or headphones
          </p>
          <Select accentColor={accentColor}>
            <option>Default Speakers</option>
            <option>USB Headphones</option>
            <option>Built-in Speakers</option>
          </Select>
        </div>
      </div>
    </div>
  );
};

export default Conference;

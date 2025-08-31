"use client";

import React, { useState } from "react";
import {
  Settings as SettingsIcon,
  Monitor,
  Palette,
  Volume2,
  Users,
  Search,
  ChevronRight,
  Smartphone,
  Presentation,
} from "lucide-react";
import Application from "../application";
import TitleBar from "../title-bar";
import { useProcesses } from "@/hooks/useProcesses";
import { useTheme } from "@/hooks/useTheme";
import { useSettings } from "@/hooks/useSettings";

// Import section components
import Personalization from "./settings/personalization";
import Accessibility from "./settings/accessibility";
import Conference from "./settings/conference";
import Sound from "./settings/sound";
import Mobile from "./settings/mobile";
import Apps from "./settings/apps";

interface SettingsProps {
  processId: string;
}

const Settings = ({ processId }: SettingsProps) => {
  const {
    processes,
    updateProcessPosition,
    setProcessVisibility,
    removeProcess,
  } = useProcesses();

  const { accentColor } = useSettings();

  const [activeSection, setActiveSection] = useState("personalization");
  const [searchQuery, setSearchQuery] = useState("");

  // Get the current process using the passed processId
  const currentProcess = processes.find((p) => p.id === processId);

  const handleClose = () => {
    if (currentProcess) {
      removeProcess(currentProcess.id);
    }
  };

  const handlePositionChange = (x: number, y: number) => {
    if (currentProcess) {
      updateProcessPosition(currentProcess.id, x, y);
    }
  };

  const sections = [
    {
      id: "personalization",
      name: "Personalization",
      icon: <Palette className="h-5 w-5" />,
    },
    {
      id: "accessibility",
      name: "Accessibility",
      icon: <Users className="h-5 w-5" />,
    },
    {
      id: "conference",
      name: "Conference Audio",
      icon: <Presentation className="h-5 w-5" />,
    },
    { id: "sound", name: "Sound", icon: <Volume2 className="h-5 w-5" /> },
    {
      id: "mobile",
      name: "Mobile Controller",
      icon: <Smartphone className="h-5 w-5" />,
    },
    { id: "apps", name: "Apps", icon: <Monitor className="h-5 w-5" /> },
  ];

  // Get accent color classes
  const getAccentColorClasses = () => {
    switch (accentColor) {
      case "blue":
        return "bg-blue-100 text-blue-900";
      case "purple":
        return "bg-purple-100 text-purple-900";
      case "green":
        return "bg-green-100 text-green-900";
      case "red":
        return "bg-red-100 text-red-900";
      case "yellow":
        return "bg-yellow-100 text-yellow-900";
      case "pink":
        return "bg-pink-100 text-pink-900";
      case "indigo":
        return "bg-indigo-100 text-indigo-900";
      case "gray":
        return "bg-gray-100 text-gray-900";
      default:
        return "bg-blue-100 text-blue-900";
    }
  };

  const renderContent = () => {
    switch (activeSection) {
      case "personalization":
        return <Personalization />;
      case "accessibility":
        return <Accessibility />;
      case "conference":
        return <Conference />;
      case "sound":
        return <Sound />;
      case "mobile":
        return <Mobile />;
      case "apps":
        return <Apps />;
      default:
        return (
          <div className="flex flex-col items-center justify-center h-full py-12">
            <div className="p-4 rounded-full mb-4 bg-gray-100 dark:bg-gray-800">
              <SettingsIcon className="h-8 w-8 text-gray-600 dark:text-gray-300" />
            </div>
            <h3 className="text-lg font-medium mb-2 text-gray-900 dark:text-gray-100">
              Settings
            </h3>
            <p className="text-center max-w-md text-gray-600 dark:text-gray-300">
              Select a category from the sidebar to view and modify settings.
            </p>
          </div>
        );
    }
  };

  return (
    <Application
      className="flex flex-col overflow-hidden h-full bg-white text-gray-900 dark:bg-gray-900 dark:text-gray-100"
      processId={processId}
      isResizable={true}
    >
      {/* Title Bar */}
      <TitleBar
        title="Settings"
        processId={processId}
        onClose={handleClose}
        onPositionChange={handlePositionChange}
      />

      {/* Main Content */}
      <div className="flex flex-1 overflow-hidden">
        {/* Sidebar */}
        <div className="w-64 border-r border-gray-200 bg-gray-50 overflow-y-auto modern-scrollbar dark:border-gray-700 dark:bg-gray-800">
          <div className="p-4">
            <div className="relative mb-4">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-gray-400" />
              <input
                type="text"
                placeholder="Find a setting"
                className="w-full pl-9 pr-3 py-2 border border-gray-200 bg-white text-gray-900 placeholder-gray-400 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent dark:border-gray-600 dark:bg-gray-700 dark:text-gray-100"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
              />
            </div>

            <div className="space-y-1">
              {sections.map((section) => (
                <button
                  key={section.id}
                  className={`w-full text-left p-3 rounded-lg text-sm transition-colors ${
                    activeSection === section.id
                      ? `${getAccentColorClasses()} font-medium`
                      : "text-gray-600 hover:bg-gray-100 hover:text-gray-900 dark:text-gray-300 dark:hover:bg-gray-700 dark:hover:text-gray-100"
                  }`}
                  onClick={() => setActiveSection(section.id)}
                >
                  <div className="flex items-center w-full justify-between">
                    <div className="flex items-center">
                      <span className="mr-3">{section.icon}</span>
                      <span>{section.name}</span>
                    </div>
                    <ChevronRight className="h-4 w-4 opacity-50" />
                  </div>
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Main Content Area */}
        <div className="flex-1 overflow-y-auto p-6 modern-scrollbar bg-white dark:bg-gray-900">
          {renderContent()}
        </div>
      </div>
    </Application>
  );
};

export default Settings;

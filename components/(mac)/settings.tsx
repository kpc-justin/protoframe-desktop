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
  Eye,
  Type,
  Image,
  MonitorSmartphone,
  RotateCcw,
  Check,
} from "lucide-react";
import Application from "../application";
import TitleBar from "../title-bar";
import { useProcesses } from "@/hooks/useProcesses";
import { useSettings } from "@/hooks/useSettings";
import { useTheme } from "@/hooks/useTheme";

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

  const {
    // OS Settings
    osType,
    switchOS,
    osOptions,

    // Accessibility Settings
    zoomFactor,
    changeZoom,
    font,
    changeFont,
    fontOptions,

    // Background Settings
    background,
    setBackground,
    customBackgroundUrl,
    setCustomBackgroundUrl,
    backgroundOptions,

    // Spotlight Settings
    showSpotlight,
    setShowSpotlight,

    // Utility functions
    resetToDefaults,
  } = useSettings();

  const { theme, setTheme, themeOptions } = useTheme();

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

  const renderContent = () => {
    switch (activeSection) {
      case "personalization":
        return <PersonalizationSection />;
      case "accessibility":
        return <AccessibilitySection />;
      case "conference":
        return <ConferenceSection />;
      case "sound":
        return <SoundSection />;
      case "mobile":
        return <MobileSection />;
      case "apps":
        return <AppsSection />;
      default:
        return (
          <div className="flex flex-col items-center justify-center h-full py-12">
            <div className="p-4 rounded-full mb-4 bg-gray-100">
              <SettingsIcon className="h-8 w-8 text-gray-600" />
            </div>
            <h3 className="text-lg font-medium mb-2 text-gray-900">Settings</h3>
            <p className="text-center max-w-md text-gray-600">
              Select a category from the sidebar to view and modify settings.
            </p>
          </div>
        );
    }
  };

  // Personalization Section Component
  const PersonalizationSection = () => (
    <div className="space-y-8">
      <div>
        <h2 className="text-2xl font-semibold mb-2 text-gray-900">
          Personalization
        </h2>
        <p className="text-gray-600">Customize your desktop experience</p>
      </div>

      <div className="space-y-8">
        {/* Desktop Background */}
        <div className="space-y-4">
          <h3 className="text-xl font-medium text-gray-900">
            Desktop Background
          </h3>
          <p className="text-gray-600">Choose a background for your desktop.</p>
          <div className="grid grid-cols-3 gap-4">
            {[
              {
                src: "/space-wallpaper.png",
                alt: "Nebula/Galaxy",
                selected: background === "default",
              },
              {
                src: "/mountain-landscape.png",
                alt: "Mountain Landscape",
                selected: background === "light",
              },
              {
                src: "/tropical-sunset.png",
                alt: "Tropical Beach",
                selected: background === "custom",
              },
            ].map((bg, index) => (
              <button
                key={index}
                onClick={() =>
                  setBackground(
                    index === 0 ? "default" : index === 1 ? "light" : "custom"
                  )
                }
                className={`relative aspect-video rounded-lg overflow-hidden border-2 transition-all duration-200 hover:scale-105 ${
                  bg.selected
                    ? "border-blue-500"
                    : "border-gray-200 hover:border-gray-300"
                }`}
              >
                <img
                  src={bg.src}
                  alt={bg.alt}
                  className="w-full h-full object-cover"
                />
                {bg.selected && (
                  <div className="absolute top-2 left-2 w-6 h-6 bg-blue-500 rounded-full flex items-center justify-center">
                    <Check className="h-4 w-4 text-white" />
                  </div>
                )}
              </button>
            ))}
          </div>
        </div>

        {/* Accent Colors */}
        <div className="space-y-4">
          <h3 className="text-xl font-medium text-gray-900">Accent Colors</h3>
          <p className="text-gray-600">
            Choose an accent color that appears on buttons, links, and selected
            items.
          </p>
          <div className="grid grid-cols-7 gap-3">
            {[
              { color: "bg-blue-500", selected: true },
              { color: "bg-purple-500" },
              { color: "bg-green-500" },
              { color: "bg-red-500" },
              { color: "bg-yellow-500" },
              { color: "bg-pink-500" },
              { color: "bg-indigo-500" },
              { color: "bg-gray-500" },
            ].map((swatch, index) => (
              <button
                key={index}
                className={`w-12 h-12 ${
                  swatch.color
                } rounded-lg border-2 transition-all duration-200 hover:scale-110 ${
                  swatch.selected
                    ? "border-white ring-2 ring-blue-300"
                    : "border-gray-200 hover:border-gray-300"
                }`}
              >
                {swatch.selected && (
                  <Check className="w-full h-full text-white flex items-center justify-center" />
                )}
              </button>
            ))}
          </div>
        </div>
      </div>
    </div>
  );

  // Accessibility Section Component
  const AccessibilitySection = () => (
    <div className="space-y-6">
      <div>
        <h2 className="text-2xl font-semibold mb-2 text-gray-900">
          Accessibility
        </h2>
        <p className="text-gray-600">Make ProtoFrame easier to use</p>
      </div>

      <div className="space-y-6">
        {/* Font Selection */}
        <div className="space-y-3">
          <h3 className="text-lg font-medium flex items-center gap-2 text-gray-900">
            <Type className="h-5 w-5" />
            Font Selection
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
            {fontOptions.map((option) => (
              <button
                key={option.value}
                onClick={() => changeFont(option.value as any)}
                className={`p-4 border rounded-lg text-left transition-all duration-200 ${
                  font === option.value
                    ? "border-blue-500 bg-blue-50 shadow-sm"
                    : "border-gray-200 hover:border-gray-300 hover:shadow-sm bg-white"
                }`}
              >
                <div className="flex items-center justify-between">
                  <div>
                    <div className="font-medium text-gray-900">
                      {option.label}
                    </div>
                    <div className="text-sm text-gray-600">
                      {option.description}
                    </div>
                  </div>
                  {font === option.value && (
                    <Check className="h-5 w-5 text-blue-500" />
                  )}
                </div>
              </button>
            ))}
          </div>
        </div>

        {/* Zoom Control */}
        <div className="space-y-3">
          <h3 className="text-lg font-medium flex items-center gap-2 text-gray-900">
            <Eye className="h-5 w-5" />
            Zoom Level
          </h3>
          <div className="space-y-2">
            <div className="flex items-center justify-between">
              <span className="text-sm text-gray-600">80%</span>
              <span className="text-sm font-medium text-gray-900">
                {Math.round(zoomFactor * 100)}%
              </span>
              <span className="text-sm text-gray-600">150%</span>
            </div>
            <input
              type="range"
              min="0.8"
              max="1.5"
              step="0.1"
              value={zoomFactor}
              onChange={(e) => changeZoom(parseFloat(e.target.value))}
              className="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer slider focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>
        </div>
      </div>
    </div>
  );

  // Conference Section Component
  const ConferenceSection = () => (
    <div className="space-y-6">
      <div>
        <h2 className="text-2xl font-semibold mb-2 text-gray-900">
          Conference Audio
        </h2>
        <p className="text-gray-600">
          Configure audio settings for conferences and meetings
        </p>
      </div>

      <div className="space-y-6">
        <div className="p-4 border border-gray-200 rounded-lg bg-white">
          <h3 className="font-medium text-gray-900 mb-2">Audio Input</h3>
          <p className="text-sm text-gray-600 mb-4">Select your microphone</p>
          <select className="w-full p-2 border border-gray-200 rounded-lg bg-gray-50 text-gray-900">
            <option>Default Microphone</option>
            <option>USB Microphone</option>
            <option>Built-in Microphone</option>
          </select>
        </div>

        <div className="p-4 border border-gray-200 rounded-lg bg-white">
          <h3 className="font-medium text-gray-900 mb-2">Audio Output</h3>
          <p className="text-sm text-gray-600 mb-4">
            Select your speakers or headphones
          </p>
          <select className="w-full p-2 border border-gray-200 rounded-lg bg-gray-50 text-gray-900">
            <option>Default Speakers</option>
            <option>USB Headphones</option>
            <option>Built-in Speakers</option>
          </select>
        </div>
      </div>
    </div>
  );

  // Sound Section Component
  const SoundSection = () => (
    <div className="space-y-6">
      <div>
        <h2 className="text-2xl font-semibold mb-2 text-gray-900">Sound</h2>
        <p className="text-gray-600">Manage system audio and notifications</p>
      </div>

      <div className="space-y-6">
        <div className="p-4 border border-gray-200 rounded-lg bg-white">
          <h3 className="font-medium text-gray-900 mb-2">System Volume</h3>
          <div className="space-y-2">
            <div className="flex items-center justify-between">
              <span className="text-sm text-gray-600">0%</span>
              <span className="text-sm font-medium text-gray-900">75%</span>
              <span className="text-sm text-gray-600">100%</span>
            </div>
            <input
              type="range"
              min="0"
              max="100"
              value="75"
              className="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer slider focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>
        </div>

        <div className="p-4 border border-gray-200 rounded-lg bg-white">
          <h3 className="font-medium text-gray-900 mb-2">
            Notification Sounds
          </h3>
          <div className="flex items-center justify-between">
            <span className="text-sm text-gray-600">
              Play notification sounds
            </span>
            <button className="relative inline-flex h-6 w-11 items-center rounded-full bg-blue-600">
              <span className="inline-block h-4 w-4 transform translate-x-6 rounded-full bg-white" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );

  // Mobile Section Component
  const MobileSection = () => (
    <div className="space-y-6">
      <div>
        <h2 className="text-2xl font-semibold mb-2 text-gray-900">
          Mobile Controller
        </h2>
        <p className="text-gray-600">
          Control ProtoFrame from your mobile device
        </p>
      </div>

      <div className="space-y-6">
        <div className="p-4 border border-gray-200 rounded-lg bg-white">
          <h3 className="font-medium text-gray-900 mb-2">
            Enable Mobile Control
          </h3>
          <p className="text-sm text-gray-600 mb-4">
            Allow mobile devices to control ProtoFrame
          </p>
          <div className="flex items-center justify-between">
            <span className="text-sm text-gray-600">
              Mobile control enabled
            </span>
            <button className="relative inline-flex h-6 w-11 items-center rounded-full bg-blue-600">
              <span className="inline-block h-4 w-4 transform translate-x-6 rounded-full bg-white" />
            </button>
          </div>
        </div>

        <div className="p-4 border border-gray-200 rounded-lg bg-white">
          <h3 className="font-medium text-gray-900 mb-2">Connection Code</h3>
          <p className="text-sm text-gray-600 mb-4">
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

  // Apps Section Component
  const AppsSection = () => (
    <div className="space-y-6">
      <div>
        <h2 className="text-2xl font-semibold mb-2 text-gray-900">Apps</h2>
        <p className="text-gray-600">
          Manage installed applications and updates
        </p>
      </div>

      <div className="space-y-6">
        <div className="p-4 border border-gray-200 rounded-lg bg-white">
          <h3 className="font-medium text-gray-900 mb-2">Installed Apps</h3>
          <div className="space-y-2">
            <div className="flex items-center justify-between p-2 bg-gray-50 rounded">
              <span className="text-gray-900">ProtoFrame Desktop</span>
              <span className="text-sm text-gray-600">v0.2.0</span>
            </div>
            <div className="flex items-center justify-between p-2 bg-gray-50 rounded">
              <span className="text-gray-900">File Explorer</span>
              <span className="text-sm text-gray-600">v1.0.0</span>
            </div>
          </div>
        </div>

        <div className="p-4 border border-gray-200 rounded-lg bg-white">
          <h3 className="font-medium text-gray-900 mb-2">Auto-updates</h3>
          <div className="flex items-center justify-between">
            <span className="text-sm text-gray-600">
              Automatically check for updates
            </span>
            <button className="relative inline-flex h-6 w-11 items-center rounded-full bg-blue-600">
              <span className="inline-block h-4 w-4 transform translate-x-6 rounded-full bg-white" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );

  return (
    <Application
      className="flex flex-col bg-gray-50 text-gray-900 overflow-hidden h-full"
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
        <div className="w-64 border-r border-gray-200 overflow-y-auto light-scrollbar bg-white">
          <div className="p-4">
            <div className="relative mb-4">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-gray-400" />
              <input
                type="text"
                placeholder="Find a setting"
                className="w-full pl-9 pr-3 py-2 border border-gray-200 rounded-lg bg-gray-50 text-gray-900 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
              />
            </div>

            <div className="space-y-1">
              {sections.map((section) => (
                <button
                  key={section.id}
                  className={`w-full text-left p-3 rounded-lg text-sm transition-all duration-200 ${
                    activeSection === section.id
                      ? "bg-blue-100 text-blue-900 font-medium shadow-sm"
                      : "text-gray-600 hover:bg-gray-100 hover:text-gray-900"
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

            {/* Reset Button */}
            <div className="mt-6 pt-4 border-t border-gray-200">
              <button
                onClick={resetToDefaults}
                className="w-full flex items-center justify-center gap-2 p-3 text-sm text-gray-600 hover:text-gray-900 hover:bg-gray-100 rounded-lg transition-colors duration-200"
              >
                <RotateCcw className="h-4 w-4" />
                Reset to Defaults
              </button>
            </div>
          </div>
        </div>

        {/* Main Content Area */}
        <div className="flex-1 overflow-y-auto p-6 light-scrollbar bg-gray-50">
          {renderContent()}
        </div>
      </div>
    </Application>
  );
};

export default Settings;

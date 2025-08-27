"use client";

import React from "react";
import { Monitor, Zap, Users, Globe } from "lucide-react";
import Application from "./application";
import TitleBar from "./title-bar";
import { useProcesses } from "@/context/PFDesktopContext";

interface AboutProps {
  processId: string;
}

function About({ processId }: AboutProps) {
  const {
    processes,
    updateProcessPosition,
    maximizeProcess,
    removeProcess,
    minimizeProcess,
  } = useProcesses();

  // Get the current process using the passed processId
  const currentProcess = processes.find((p) => p.id === processId);

  const handleClose = () => {
    if (currentProcess) {
      removeProcess(currentProcess.id);
    }
  };

  const handleMinimize = () => {
    if (currentProcess) {
      minimizeProcess(currentProcess.id);
    }
  };

  const handleMaximize = () => {
    if (currentProcess) {
      maximizeProcess(currentProcess.id);
    }
  };

  const handlePositionChange = (x: number, y: number) => {
    if (currentProcess) {
      updateProcessPosition(currentProcess.id, x, y);
    }
  };

  return (
    <Application
      className="flex flex-col bg-white text-gray-900 overflow-hidden h-full"
      processId={processId}
      isResizable={true}
    >
      {/* Title Bar */}
      <TitleBar
        title="About ProtoFrame"
        processId={processId}
        onClose={handleClose}
        onMinimize={handleMinimize}
        onMaximize={handleMaximize}
        onPositionChange={handlePositionChange}
      />

      {/* Header */}
      <div className="bg-gradient-to-r from-blue-600 to-purple-700 text-white p-8 flex-shrink-0">
        <div className="flex items-center gap-4 mb-4">
          <div className="w-16 h-16 bg-white/20 rounded-lg flex items-center justify-center">
            <Monitor className="h-8 w-8" />
          </div>
          <div>
            <h1 className="text-3xl font-bold">ProtoFrame Desktop</h1>
            <p className="text-blue-100">Version 0.2.0</p>
          </div>
        </div>
        <p className="text-lg opacity-90">
          Rapid prototyping platform for desktop applications
        </p>
      </div>

      {/* Main Content - Expand to fill available space */}
      <div className="flex-1 overflow-auto light-scrollbar min-h-0">
        <div className="p-8 h-full">
          <div className="max-w-4xl mx-auto space-y-8">
            {/* Overview */}
            <section>
              <h2 className="text-2xl font-semibold mb-4">
                About ProtoFrame Desktop
              </h2>
              <p className="text-gray-600 leading-relaxed mb-4">
                ProtoFrame Desktop is a revolutionary prototyping platform that
                enables designers and developers to create interactive desktop
                application prototypes with unprecedented speed and ease. Built
                with modern web technologies, it provides a native desktop
                experience while maintaining the flexibility of web-based
                development.
              </p>
              <p className="text-gray-600 leading-relaxed">
                Whether you're designing enterprise software, creative tools, or
                productivity applications, ProtoFrame Desktop gives you the
                power to bring your ideas to life quickly and share them with
                stakeholders for immediate feedback.
              </p>
            </section>

            {/* Features */}
            <section>
              <h2 className="text-2xl font-semibold mb-4">Key Features</h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="flex items-start gap-3">
                  <div className="w-10 h-10 bg-blue-100 rounded-lg flex items-center justify-center flex-shrink-0">
                    <Zap className="h-5 w-5 text-blue-600" />
                  </div>
                  <div>
                    <h3 className="font-semibold mb-1">Rapid Prototyping</h3>
                    <p className="text-gray-600 text-sm">
                      Create interactive prototypes in minutes, not hours. Drag,
                      drop, and configure components with ease.
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <div className="w-10 h-10 bg-green-100 rounded-lg flex items-center justify-center flex-shrink-0">
                    <Users className="h-5 w-5 text-green-600" />
                  </div>
                  <div>
                    <h3 className="font-semibold mb-1">Team Collaboration</h3>
                    <p className="text-gray-600 text-sm">
                      Share prototypes with your team and stakeholders. Gather
                      feedback and iterate quickly.
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <div className="w-10 h-10 bg-purple-100 rounded-lg flex items-center justify-center flex-shrink-0">
                    <Monitor className="h-5 w-5 text-purple-600" />
                  </div>
                  <div>
                    <h3 className="font-semibold mb-1">Desktop-First Design</h3>
                    <p className="text-gray-600 text-sm">
                      Purpose-built for desktop application prototyping with
                      native OS patterns and behaviors.
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <div className="w-10 h-10 bg-orange-100 rounded-lg flex items-center justify-center flex-shrink-0">
                    <Globe className="h-5 w-5 text-orange-600" />
                  </div>
                  <div>
                    <h3 className="font-semibold mb-1">Cross-Platform</h3>
                    <p className="text-gray-600 text-sm">
                      Run on Windows, macOS, and Linux. Share prototypes that
                      work everywhere.
                    </p>
                  </div>
                </div>
              </div>
            </section>

            {/* System Information */}
            <section>
              <h2 className="text-2xl font-semibold mb-4">
                System Information
              </h2>
              <div className="bg-gray-50 rounded-lg p-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm">
                  <div>
                    <span className="font-medium text-gray-700">Version:</span>
                    <span className="ml-2 text-gray-600">0.2.0</span>
                  </div>
                  <div>
                    <span className="font-medium text-gray-700">Build:</span>
                    <span className="ml-2 text-gray-600">2025.06.04</span>
                  </div>
                  <div>
                    <span className="font-medium text-gray-700">Platform:</span>
                    <span className="ml-2 text-gray-600">
                      Desktop Application
                    </span>
                  </div>
                  <div>
                    <span className="font-medium text-gray-700">
                      Architecture:
                    </span>
                    <span className="ml-2 text-gray-600">
                      Cross-Platform Native
                    </span>
                  </div>
                </div>
              </div>
            </section>
          </div>
        </div>
      </div>

      {/* Footer */}
      <div className="border-t border-gray-200 p-6 bg-gray-50 flex-shrink-0">
        <div className="max-w-4xl mx-auto text-center text-sm text-gray-500">
          <p>© 2024 ProtoFrame. Built with ❤️ for designers and developers.</p>
        </div>
      </div>
    </Application>
  );
}

export default About;

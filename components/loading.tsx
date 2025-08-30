"use client";

import React from "react";
import Application from "./application";
import { Loader2 } from "lucide-react";

interface LoadingProps {
  processId: string;
  title?: string;
  size?: { width: number; height: number };
  position?: { x: number; y: number };
}

const Loading: React.FC<LoadingProps> = ({
  processId,
  title = "Loading...",
  size = { width: 400, height: 300 },
  position = { x: 100, y: 100 },
}) => {
  return (
    <Application
      processId={processId}
      className="bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-700 rounded-lg shadow-lg"
      initialPosition={position}
      isResizable={false}
    >
      {/* Loading Content */}
      <div className="flex flex-col items-center justify-center h-full p-6 space-y-4">
        {/* Spinner */}
        <div className="relative">
          <Loader2 className="h-12 w-12 animate-spin text-blue-500" />
          <div className="absolute inset-0 rounded-full border-4 border-gray-200 dark:border-gray-700"></div>
        </div>

        {/* Title */}
        <h2 className="text-lg font-medium text-gray-900 dark:text-white text-center">
          {title}
        </h2>

        {/* Loading dots */}
        <div className="flex space-x-1">
          <div className="w-2 h-2 bg-blue-500 rounded-full animate-bounce"></div>
          <div
            className="w-2 h-2 bg-blue-500 rounded-full animate-bounce"
            style={{ animationDelay: "0.1s" }}
          ></div>
          <div
            className="w-2 h-2 bg-blue-500 rounded-full animate-bounce"
            style={{ animationDelay: "0.2s" }}
          ></div>
        </div>

        {/* Skeleton content */}
        <div className="w-full max-w-xs space-y-3">
          <div className="h-3 bg-gray-200 dark:bg-gray-700 rounded animate-pulse"></div>
          <div className="h-3 bg-gray-200 dark:bg-gray-700 rounded animate-pulse w-3/4"></div>
          <div className="h-3 bg-gray-200 dark:bg-gray-700 rounded animate-pulse w-1/2"></div>
        </div>
      </div>
    </Application>
  );
};

export default Loading;

"use client";

import React from "react";
import Application from "../application";
import TitleBar from "../title-bar";
import { useProcesses } from "@/hooks/useProcesses";

interface FileExplorerProps {
  processId: string;
}

const FileExplorer = ({ processId }: FileExplorerProps) => {
  const {
    processes,
    updateProcessPosition,
    setProcessVisibility,
    removeProcess,
  } = useProcesses();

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

  if (!currentProcess) return null;

  return (
    <Application
      processId={processId}
      className="bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-700 rounded-lg shadow-lg"
      initialPosition={currentProcess.position}
      isResizable={true}
    >
      <TitleBar
        title="File Explorer"
        onClose={handleClose}
        onPositionChange={handlePositionChange}
        processId={processId}
      />
      <div className="flex-1 p-6">
        <div className="text-center text-gray-500">
          <h2 className="text-lg font-medium mb-2">macOS File Explorer</h2>
          <p>This is the macOS version of the file explorer</p>
        </div>
      </div>
    </Application>
  );
};

export default FileExplorer;

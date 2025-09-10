"use client";

import React from "react";
import { useGuidedFlow } from "@/hooks/useGuidedFlow";
import {
  macGuidedFlowSteps,
  windowsGuidedFlowSteps,
} from "@/utils/guidedFlowData";

interface GuidedFlowTriggerProps {
  className?: string;
  children?: React.ReactNode;
  variant?: "button" | "link" | "icon";
  osType?: "mac" | "windows";
  [key: string]: any; // Allow any additional props like data attributes
}

export function GuidedFlowTrigger({
  className = "",
  children,
  variant = "button",
  osType = "mac",
  ...restProps
}: GuidedFlowTriggerProps) {
  const { guidedFlow, startGuidedFlow, resetGuidedFlow } = useGuidedFlow();

  const handleClick = (event: React.MouseEvent) => {
    // Check if the current step is disabled
    const currentStep = guidedFlow.steps[guidedFlow.currentStepIndex];
    const isCurrentStepDisabled = currentStep?.disabled === true;

    // If tour is active and current step is disabled, prevent the action
    if (guidedFlow.isActive && isCurrentStepDisabled) {
      event.preventDefault();
      event.stopPropagation();
      return;
    }

    // If tour is completed, reset and start fresh
    if (guidedFlow.isCompleted) {
      resetGuidedFlow();
    }

    // Always start/restart the tour when the trigger button is clicked
    const steps =
      osType === "mac" ? macGuidedFlowSteps : windowsGuidedFlowSteps;
    startGuidedFlow(steps);
  };

  const getButtonContent = () => {
    if (children) return children;

    if (guidedFlow.isCompleted) {
      return "Restart Tour";
    }

    return "Start Tour";
  };

  const getButtonClasses = () => {
    const baseClasses = "transition-colors duration-200";

    switch (variant) {
      case "link":
        return `${baseClasses} text-blue-600 hover:text-blue-800 dark:text-blue-400 dark:hover:text-blue-300 underline cursor-pointer ${className}`;
      case "icon":
        return `${baseClasses} p-2 rounded-full hover:bg-gray-100 dark:hover:bg-gray-700 cursor-pointer ${className}`;
      case "button":
      default:
        return `${baseClasses} px-4 py-2 bg-blue-500 text-white rounded-lg hover:bg-blue-600 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 dark:focus:ring-offset-gray-800 ${className}`;
    }
  };

  return (
    <button
      onClick={handleClick}
      className={getButtonClasses()}
      aria-label={
        guidedFlow.isCompleted ? "Restart guided tour" : "Start guided tour"
      }
      {...restProps}
    >
      {getButtonContent()}
    </button>
  );
}

// Helper component for icon variant
export function GuidedFlowIconTrigger({
  className = "",
  icon = "🎯",
}: {
  className?: string;
  icon?: string;
}) {
  return (
    <GuidedFlowTrigger variant="icon" className={className}>
      <span className="text-lg" role="img" aria-label="Tour">
        {icon}
      </span>
    </GuidedFlowTrigger>
  );
}

// Helper component for link variant
export function GuidedFlowLinkTrigger({
  className = "",
  children,
}: {
  className?: string;
  children?: React.ReactNode;
}) {
  return (
    <GuidedFlowTrigger variant="link" className={className}>
      {children || "Take a tour"}
    </GuidedFlowTrigger>
  );
}

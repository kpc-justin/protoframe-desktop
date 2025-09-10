import { useContext } from "react";
import { DesktopContext } from "@/context/PFDesktopContext";

// Guided flow step interface
export interface GuidedFlowStep {
  title: string;
  detail: string;
  icon: string;
}

// Guided flow state interface
export interface GuidedFlowState {
  isActive: boolean;
  currentStepIndex: number;
  steps: GuidedFlowStep[];
  isCompleted: boolean;
}

// Hook specifically for guided flow management
export function useGuidedFlow() {
  const context = useContext(DesktopContext);
  if (context === undefined) {
    throw new Error("useGuidedFlow must be used within a DesktopProvider");
  }

  const {
    guidedFlow,
    startGuidedFlow,
    setGuidedFlowStep,
    nextStep,
    previousStep,
    completeGuidedFlow,
    skipGuidedFlow,
    resetGuidedFlow,
  } = context;

  return {
    guidedFlow,
    startGuidedFlow,
    setGuidedFlowStep,
    nextStep,
    previousStep,
    completeGuidedFlow,
    skipGuidedFlow,
    resetGuidedFlow,
  };
}

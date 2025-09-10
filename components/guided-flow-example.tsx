"use client";

import React from "react";
import { useGuidedFlow } from "@/hooks/useGuidedFlow";
import { defaultGuidedFlowSteps } from "@/utils/guidedFlowData";

export function GuidedFlowExample() {
  const {
    guidedFlow,
    startGuidedFlow,
    nextStep,
    previousStep,
    completeGuidedFlow,
    skipGuidedFlow,
    resetGuidedFlow,
  } = useGuidedFlow();

  const handleStartFlow = () => {
    startGuidedFlow(defaultGuidedFlowSteps);
  };

  const currentStep = guidedFlow.steps[guidedFlow.currentStepIndex];

  return (
    <div className="p-6 max-w-md mx-auto bg-white dark:bg-gray-800 rounded-lg shadow-lg">
      <h2 className="text-xl font-bold mb-4">Guided Flow Example</h2>

      {!guidedFlow.isActive && !guidedFlow.isCompleted && (
        <div className="space-y-4">
          <p className="text-gray-600 dark:text-gray-300">
            Click the button below to start the guided flow tour.
          </p>
          <button
            onClick={handleStartFlow}
            className="w-full px-4 py-2 bg-blue-500 text-white rounded hover:bg-blue-600 transition-colors"
          >
            Start Guided Flow
          </button>
        </div>
      )}

      {guidedFlow.isActive && currentStep && (
        <div className="space-y-4">
          <div className="flex items-center space-x-3">
            <div className="w-8 h-8 bg-blue-500 text-white rounded-full flex items-center justify-center text-sm font-bold">
              {guidedFlow.currentStepIndex + 1}
            </div>
            <h3 className="text-lg font-semibold">{currentStep.title}</h3>
          </div>

          <p className="text-gray-600 dark:text-gray-300">
            {currentStep.detail}
          </p>

          <div className="flex justify-between">
            <button
              onClick={previousStep}
              disabled={guidedFlow.currentStepIndex === 0}
              className="px-4 py-2 bg-gray-300 text-gray-700 rounded hover:bg-gray-400 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
            >
              Previous
            </button>

            <div className="space-x-2">
              <button
                onClick={skipGuidedFlow}
                className="px-4 py-2 bg-gray-500 text-white rounded hover:bg-gray-600 transition-colors"
              >
                Skip
              </button>

              {guidedFlow.currentStepIndex === guidedFlow.steps.length - 1 ? (
                <button
                  onClick={completeGuidedFlow}
                  className="px-4 py-2 bg-green-500 text-white rounded hover:bg-green-600 transition-colors"
                >
                  Complete
                </button>
              ) : (
                <button
                  onClick={nextStep}
                  className="px-4 py-2 bg-blue-500 text-white rounded hover:bg-blue-600 transition-colors"
                >
                  Next
                </button>
              )}
            </div>
          </div>

          <div className="text-sm text-gray-500 dark:text-gray-400">
            Step {guidedFlow.currentStepIndex + 1} of {guidedFlow.steps.length}
          </div>
        </div>
      )}

      {guidedFlow.isCompleted && (
        <div className="space-y-4">
          <div className="text-center">
            <div className="w-16 h-16 bg-green-500 text-white rounded-full flex items-center justify-center text-2xl mx-auto mb-4">
              ✓
            </div>
            <h3 className="text-lg font-semibold text-green-600 dark:text-green-400">
              Guided Flow Completed!
            </h3>
            <p className="text-gray-600 dark:text-gray-300">
              You've completed the guided tour. You can restart it anytime.
            </p>
          </div>

          <button
            onClick={resetGuidedFlow}
            className="w-full px-4 py-2 bg-blue-500 text-white rounded hover:bg-blue-600 transition-colors"
          >
            Start Over
          </button>
        </div>
      )}
    </div>
  );
}

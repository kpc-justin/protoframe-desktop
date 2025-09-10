"use client";

import React, { useEffect, useState, useCallback, useRef } from "react";
import { useGuidedFlow } from "@/hooks/useGuidedFlow";
import { useDesktop } from "../hooks/useDesktop";
import {
  macGuidedFlowSteps,
  windowsGuidedFlowSteps,
} from "@/utils/guidedFlowData";

interface GuidedFlowOverlayProps {
  osType: "mac" | "windows";
}

interface ElementPosition {
  top: number;
  left: number;
  width: number;
  height: number;
}

export function GuidedFlowOverlay({ osType }: GuidedFlowOverlayProps) {
  const {
    guidedFlow,
    nextStep,
    previousStep,
    completeGuidedFlow,
    skipGuidedFlow,
    startGuidedFlow,
    setGuidedFlowStep,
  } = useGuidedFlow();
  const { theme, resolvedTheme } = useDesktop();
  const [isVisible, setIsVisible] = useState(false);
  const [targetElement, setTargetElement] = useState<Element | null>(null);
  const [elementPosition, setElementPosition] =
    useState<ElementPosition | null>(null);
  const [tooltipPosition, setTooltipPosition] = useState<{
    top: number;
    left: number;
  } | null>(null);
  const hasInitialized = useRef(false);
  const targetElementRef = useRef<Element | null>(null);

  // Get the appropriate guided flow steps for the current OS
  const getGuidedFlowSteps = useCallback(() => {
    return osType === "mac" ? macGuidedFlowSteps : windowsGuidedFlowSteps;
  }, [osType]);

  // Find and position the target element
  const updateTargetElement = useCallback(() => {
    if (!guidedFlow.isActive || guidedFlow.steps.length === 0) {
      setTargetElement(null);
      setElementPosition(null);
      setTooltipPosition(null);
      return;
    }

    const currentStep = guidedFlow.steps[guidedFlow.currentStepIndex];
    if (!currentStep || !currentStep.target || currentStep.disabled) {
      setTargetElement(null);
      setElementPosition(null);
      setTooltipPosition(null);
      return;
    }

    // Find the target element
    const element = document.querySelector(currentStep.target);
    if (!element) {
      console.warn(`Target element not found: ${currentStep.target}`);
      setTargetElement(null);
      setElementPosition(null);
      setTooltipPosition(null);
      return;
    }

    console.log(
      "Found target element:",
      element,
      "Tag:",
      element.tagName,
      "Classes:",
      element.className,
      "Data attributes:",
      element.getAttributeNames().filter((name) => name.startsWith("data-"))
    );

    setTargetElement(element as Element);
    targetElementRef.current = element as Element;

    // Add highlight class to the target element
    element.classList.add("guided-flow-highlight");
    console.log(
      "Added guided-flow-highlight class to element:",
      element,
      "Has class:",
      element.classList.contains("guided-flow-highlight"),
      "All classes:",
      Array.from(element.classList)
    );

    // Get element position
    const rect = element.getBoundingClientRect();
    const position: ElementPosition = {
      top: rect.top + window.scrollY,
      left: rect.left + window.scrollX,
      width: rect.width,
      height: rect.height,
    };
    setElementPosition(position);

    // Calculate tooltip position with proper offsets
    const tooltipWidth = 320; // Width to match user's change
    const tooltipHeight = 120; // Much smaller height
    const padding = 80; // Much larger padding (40px + 40px upward offset)
    const arrowOffset = 0; // No arrow needed

    let tooltipTop = 0;
    let tooltipLeft = 0;

    switch (currentStep.position) {
      case "top":
        tooltipTop = position.top - tooltipHeight - padding;
        tooltipLeft = position.left + (position.width - tooltipWidth) / 2;
        break;
      case "bottom":
        tooltipTop = position.top + position.height + padding;
        tooltipLeft = position.left + (position.width - tooltipWidth) / 2;
        break;
      case "left":
        tooltipTop = position.top + (position.height - tooltipHeight) / 2;
        tooltipLeft = position.left - tooltipWidth - padding;
        break;
      case "right":
        tooltipTop = position.top + (position.height - tooltipHeight) / 2;
        tooltipLeft = position.left + position.width + padding;
        break;
      case "center":
      default:
        // For center, position to the side to avoid covering
        tooltipTop = position.top + (position.height - tooltipHeight) / 2;
        tooltipLeft = position.left + position.width + padding;
        break;
    }

    // Ensure tooltip stays within viewport
    const viewportWidth = window.innerWidth;
    const viewportHeight = window.innerHeight;

    if (tooltipLeft < padding) {
      tooltipLeft = padding;
    } else if (tooltipLeft + tooltipWidth > viewportWidth - padding) {
      tooltipLeft = viewportWidth - tooltipWidth - padding;
    }

    if (tooltipTop < padding) {
      tooltipTop = padding;
    } else if (tooltipTop + tooltipHeight > viewportHeight - padding) {
      tooltipTop = viewportHeight - tooltipHeight - padding;
    }

    setTooltipPosition({ top: tooltipTop, left: tooltipLeft });
  }, [guidedFlow.isActive, guidedFlow.steps, guidedFlow.currentStepIndex]);

  // Load guided flow state from localStorage on mount
  useEffect(() => {
    if (hasInitialized.current) return;
    hasInitialized.current = true;

    const savedState = localStorage.getItem("guided-flow");
    let currentStepIndex = 0;

    if (savedState) {
      try {
        const parsedState = JSON.parse(savedState);
        currentStepIndex = parsedState[osType] || 0;
      } catch (error) {
        console.error("Failed to parse saved guided flow state:", error);
        currentStepIndex = 0;
      }
    }

    // Start guided flow with the saved step index
    const steps = getGuidedFlowSteps();
    if (steps.length > 0) {
      startGuidedFlow(steps);
      // Set the current step index after starting
      if (currentStepIndex > 0) {
        setGuidedFlowStep(currentStepIndex);
      }
      setIsVisible(true);
    }
  }, [getGuidedFlowSteps, startGuidedFlow, setGuidedFlowStep, osType]);

  // Save guided flow state to localStorage whenever it changes
  useEffect(() => {
    if (!hasInitialized.current) return;

    const savedState = localStorage.getItem("guided-flow");
    let guidedFlowState = { windows: 0, mac: 0 };

    if (savedState) {
      try {
        guidedFlowState = JSON.parse(savedState);
      } catch (error) {
        console.error("Failed to parse existing guided flow state:", error);
        guidedFlowState = { windows: 0, mac: 0 };
      }
    }

    // Update the current environment's step index
    guidedFlowState[osType] = guidedFlow.currentStepIndex;

    localStorage.setItem("guided-flow", JSON.stringify(guidedFlowState));
  }, [guidedFlow.currentStepIndex, osType]);

  // Update visibility based on guided flow state
  useEffect(() => {
    if (guidedFlow.isActive) {
      setIsVisible(true);
    } else {
      setIsVisible(false);
    }
  }, [guidedFlow.isActive]);

  // Update target element when step changes
  useEffect(() => {
    // Clean up previous highlight
    if (targetElementRef.current) {
      console.log(
        "Removing guided-flow-highlight class from element:",
        targetElementRef.current
      );
      targetElementRef.current.classList.remove("guided-flow-highlight");
    }

    updateTargetElement();
  }, [updateTargetElement]);

  // Clean up highlight when tour ends
  useEffect(() => {
    if (!guidedFlow.isActive && targetElementRef.current) {
      console.log(
        "Tour ended, removing guided-flow-highlight class from element:",
        targetElementRef.current
      );
      targetElementRef.current.classList.remove("guided-flow-highlight");
    }
  }, [guidedFlow.isActive]);

  // Clean up on unmount
  useEffect(() => {
    return () => {
      if (targetElementRef.current) {
        console.log(
          "Component unmounting, removing guided-flow-highlight class from element:",
          targetElementRef.current
        );
        targetElementRef.current.classList.remove("guided-flow-highlight");
      }
    };
  }, []);

  // Handle window resize and scroll
  useEffect(() => {
    const handleResize = () => updateTargetElement();
    const handleScroll = () => updateTargetElement();

    window.addEventListener("resize", handleResize);
    window.addEventListener("scroll", handleScroll);

    return () => {
      window.removeEventListener("resize", handleResize);
      window.removeEventListener("scroll", handleScroll);
    };
  }, [updateTargetElement]);

  // Listen for clicks on target element to auto-progress
  useEffect(() => {
    if (!targetElementRef.current || !guidedFlow.isActive) return;

    const currentStep = guidedFlow.steps[guidedFlow.currentStepIndex];
    if (currentStep?.disabled) return;

    const handleTargetClick = (event: Event) => {
      // Check if the clicked element is the target or contains the target
      const clickedElement = event.target as Element;
      const isTargetClick =
        targetElementRef.current?.contains(clickedElement) ||
        targetElementRef.current === clickedElement;

      if (isTargetClick) {
        // Prevent the default action temporarily
        event.preventDefault();
        event.stopPropagation();

        // Advance the tour first
        nextStep();

        // Only re-trigger the original action if the step is NOT disabled
        if (!currentStep?.disabled) {
          // Store the original event details
          const originalEvent = {
            target: event.target,
            currentTarget: event.currentTarget,
            type: event.type,
            bubbles: event.bubbles,
            cancelable: event.cancelable,
          };

          // Then manually trigger the original action
          setTimeout(() => {
            if (clickedElement instanceof HTMLElement) {
              // Create a new click event and dispatch it
              const newEvent = new MouseEvent("click", {
                bubbles: originalEvent.bubbles,
                cancelable: originalEvent.cancelable,
                view: window,
                detail: 1,
                screenX: (event as MouseEvent).screenX,
                screenY: (event as MouseEvent).screenY,
                clientX: (event as MouseEvent).clientX,
                clientY: (event as MouseEvent).clientY,
                button: (event as MouseEvent).button,
                buttons: (event as MouseEvent).buttons,
              });

              clickedElement.dispatchEvent(newEvent);
            }
          }, 50);
        }
      }
    };

    // Add click listener to the target element
    targetElementRef.current.addEventListener("click", handleTargetClick, true);

    return () => {
      if (targetElementRef.current) {
        targetElementRef.current.removeEventListener(
          "click",
          handleTargetClick,
          true
        );
      }
    };
  }, [
    targetElementRef.current,
    guidedFlow.isActive,
    guidedFlow.currentStepIndex,
    nextStep,
  ]);

  if (!isVisible || !guidedFlow.isActive || guidedFlow.steps.length === 0) {
    return null;
  }

  const currentStep = guidedFlow.steps[guidedFlow.currentStepIndex];
  if (!currentStep) return null;

  const isFirstStep = guidedFlow.currentStepIndex === 0;
  const isLastStep =
    guidedFlow.currentStepIndex === guidedFlow.steps.length - 1;

  return (
    <>
      {/* Tooltip - positioned to not block the highlighted element */}
      {tooltipPosition && (
        <div
          className="fixed z-[10000] pointer-events-auto"
          style={{
            top: tooltipPosition.top,
            left: tooltipPosition.left,
            width: "320px",
          }}
        >
          <div className="bg-white dark:bg-gray-800 rounded-lg shadow-2xl border border-gray-200 dark:border-gray-700">
            {/* Header */}
            <div className="flex items-center justify-between p-3 border-b border-gray-200 dark:border-gray-700">
              <div className="flex items-center space-x-2">
                <div className="w-6 h-6 bg-blue-500 text-white rounded-full flex items-center justify-center text-xs font-bold">
                  {guidedFlow.currentStepIndex + 1}
                </div>
                <div>
                  <h3 className="font-semibold text-gray-900 dark:text-white text-sm">
                    {currentStep.title}
                  </h3>
                  <p className="text-xs text-gray-500 dark:text-gray-400">
                    {guidedFlow.currentStepIndex + 1} of{" "}
                    {guidedFlow.steps.length}
                  </p>
                </div>
              </div>

              <button
                onClick={skipGuidedFlow}
                className="text-gray-400 hover:text-gray-600 dark:hover:text-gray-300 transition-colors"
                aria-label="Skip guided flow"
              >
                <svg
                  className="w-4 h-4"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M6 18L18 6M6 6l12 12"
                  />
                </svg>
              </button>
            </div>

            {/* Content */}
            <div className="p-3">
              <p className="text-gray-700 dark:text-gray-300 text-xs leading-relaxed">
                {currentStep.detail}
              </p>
              <div className="mt-2 flex items-center text-xs text-blue-600 dark:text-blue-400 font-medium">
                <svg
                  className="w-3 h-3 mr-1"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M15 15l-2 5L9 9l11 4-5 2zm0 0l5 5M7.188 2.239l.777 2.897M5.136 7.965l-2.898-.777M13.95 4.05l-2.122 2.122m-5.657 5.656l-2.12 2.122"
                  />
                </svg>
                Click the highlighted element above to continue
              </div>
            </div>

            {/* Progress Bar */}
            <div className="h-1 bg-gray-200 dark:bg-gray-700">
              <div
                className="h-full bg-blue-500 transition-all duration-300"
                style={{
                  width: `${
                    ((guidedFlow.currentStepIndex + 1) /
                      guidedFlow.steps.length) *
                    100
                  }%`,
                }}
              />
            </div>
          </div>
        </div>
      )}
    </>
  );
}

"use client";

import React, { useState, useEffect } from "react";
import { createPortal } from "react-dom";
import { ChevronLeft, ChevronRight, Play, X } from "lucide-react";
import Application from "./application";
import TitleBar from "./title-bar";
import { useProcesses } from "@/hooks/useProcesses";

// Presentation component that will be rendered in a portal
function PresentationPortal({
  slides,
  currentSlide,
  handlePrevSlide,
  handleNextSlide,
  exitPresentation,
}: {
  slides: any[];
  currentSlide: number;
  handlePrevSlide: () => void;
  handleNextSlide: () => void;
  exitPresentation: () => void;
}) {
  useEffect(() => {
    // Prevent scrolling during presentation
    document.body.style.overflow = "hidden";

    // Handle keyboard navigation
    const handleKeyPress = (e: KeyboardEvent) => {
      switch (e.key) {
        case "ArrowRight":
        case " ": // Spacebar
          e.preventDefault();
          handleNextSlide();
          break;
        case "ArrowLeft":
          e.preventDefault();
          handlePrevSlide();
          break;
        case "Escape":
          e.preventDefault();
          exitPresentation();
          break;
      }
    };

    document.addEventListener("keydown", handleKeyPress);

    return () => {
      // Clean up
      document.body.style.overflow = "auto";
      document.removeEventListener("keydown", handleKeyPress);
    };
  }, [currentSlide, handleNextSlide, handlePrevSlide, exitPresentation]);

  const [showHints, setShowHints] = useState(true);
  const [showControls, setShowControls] = useState(false);

  useEffect(() => {
    const hintTimer = setTimeout(() => {
      setShowHints(false);
    }, 1000); // Hide after 2 seconds

    return () => clearTimeout(hintTimer);
  }, []);

  // Show controls on mouse movement, hide after 3 seconds of no movement
  useEffect(() => {
    let timeoutId: NodeJS.Timeout;

    const handleMouseMove = () => {
      setShowControls(true);
      clearTimeout(timeoutId);
      timeoutId = setTimeout(() => {
        setShowControls(false);
      }, 2000);
    };

    document.addEventListener("mousemove", handleMouseMove);

    return () => {
      document.removeEventListener("mousemove", handleMouseMove);
      clearTimeout(timeoutId);
    };
  }, []);

  return (
    <div
      className="fixed inset-0 bg-black flex flex-col"
      style={{ zIndex: 999999 }}
    >
      {/* Presentation Controls */}
      <div
        className={`absolute top-4 right-4 z-10 flex items-center gap-2 transition-opacity duration-300 ${
          showControls ? "opacity-100" : "opacity-0"
        }`}
      >
        <div className="bg-black/50 text-white px-3 py-1 rounded-full text-sm">
          {currentSlide + 1} / {slides.length}
        </div>
        <button
          className="bg-black/50 hover:bg-black/70 text-white rounded-full p-2 transition-colors"
          onClick={exitPresentation}
        >
          <X className="h-5 w-5" />
        </button>
      </div>

      {/* Navigation Hints */}
      <div
        className={`absolute bottom-4 left-1/2 transform -translate-x-1/2 z-10 transition-opacity duration-2000 ease-out ${
          showHints ? "opacity-100" : "opacity-0"
        }`}
      >
        <div className="bg-black/50 text-white px-4 py-2 rounded-full text-sm flex items-center gap-4">
          <span>← → Navigate</span>
          <span>Space Next</span>
          <span>Esc Exit</span>
        </div>
      </div>

      {/* Slide Content */}
      <div className="flex-1 flex items-center justify-center">
        <div
          className={`w-full h-full flex flex-col items-center justify-center ${slides[currentSlide].background}`}
        >
          <h1 className="text-white text-6xl font-bold text-center mb-8 leading-tight px-8">
            {slides[currentSlide].title}
          </h1>
          <p className="text-white text-2xl opacity-90 text-center max-w-4xl leading-relaxed px-8">
            {slides[currentSlide].content}
          </p>
        </div>
      </div>

      {/* Navigation Arrows */}
      {currentSlide > 0 && (
        <button
          className={`absolute left-4 top-1/2 transform -translate-y-1/2 bg-black/30 hover:bg-black/50 text-white rounded-full h-12 w-12 flex items-center justify-center transition-all duration-300 ${
            showControls ? "opacity-100" : "opacity-0"
          }`}
          onClick={handlePrevSlide}
        >
          <ChevronLeft className="h-8 w-8" />
        </button>
      )}

      {currentSlide < slides.length - 1 && (
        <button
          className={`absolute right-4 top-1/2 transform -translate-y-1/2 bg-black/30 hover:bg-black/50 text-white rounded-full h-12 w-12 flex items-center justify-center transition-all duration-300 ${
            showControls ? "opacity-100" : "opacity-0"
          }`}
          onClick={handleNextSlide}
        >
          <ChevronRight className="h-8 w-8" />
        </button>
      )}

      {/* Click areas for navigation */}
      <div
        className="absolute left-0 top-0 w-1/3 h-full cursor-pointer"
        onClick={handlePrevSlide}
        style={{ zIndex: 1 }}
      />
      <div
        className="absolute right-0 top-0 w-1/3 h-full cursor-pointer"
        onClick={handleNextSlide}
        style={{ zIndex: 1 }}
      />
    </div>
  );
}

interface PitchDeckProps {
  processId: string;
}

function PitchDeck({ processId }: PitchDeckProps) {
  const {
    processes,
    updateProcessPosition,
    setProcessVisibility,
    removeProcess,
  } = useProcesses();

  const [currentSlide, setCurrentSlide] = useState(0);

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
  const [isPresenting, setIsPresenting] = useState(false);
  const [slides] = useState([
    {
      id: 1,
      title: "Vision",
      content: "We help founders validate before they overbuild.",
      background: "bg-gradient-to-br from-slate-900 via-blue-900 to-slate-800",
    },
    {
      id: 2,
      title: "Problem",
      content: "Early founders build too much without proof of demand.",
      background: "bg-gradient-to-br from-blue-900 via-slate-800 to-blue-800",
    },
    {
      id: 3,
      title: "Solution",
      content: "Tooling to rapidly prototype, test, and validate real usage.",
      background: "bg-gradient-to-br from-purple-900 via-blue-900 to-slate-900",
    },
    {
      id: 4,
      title: "Market",
      content: "Millions of idea-stage founders, underserved by current tools.",
      background: "bg-gradient-to-br from-slate-800 via-purple-900 to-blue-900",
    },
    {
      id: 5,
      title: "Go-To-Market",
      content:
        "Marketing campaign grounded in founder behavior research. Executed by an external vendor to drive adoption and onboarding.",
      background: "bg-gradient-to-br from-blue-900 via-purple-800 to-slate-900",
    },
    {
      id: 6,
      title: "Competition",
      content:
        "Most tools focus on launching MVPs. They lack validation, tracking, and funding-readiness support. ProtoFrame fills this early-stage gap.",
      background:
        "bg-gradient-to-br from-purple-800 via-pink-700 to-purple-900",
    },
    {
      id: 7,
      title: "Revenue Model",
      content:
        "Subscription plans from $25 to $300/month • Milestone billing: pay only when goals are met • Platform fee starts at 2%, decreases with volume",
      background: "bg-gradient-to-br from-pink-700 via-purple-800 to-blue-900",
    },
    {
      id: 8,
      title: "Team",
      content: "Founder-led team with technical depth and startup experience.",
      background: "bg-gradient-to-br from-slate-900 via-blue-800 to-purple-800",
    },
    {
      id: 9,
      title: "Financials",
      content: "Lean growth: $100K Year 1 → $500K Year 2 → $2M+ Year 3",
      background: "bg-gradient-to-br from-blue-800 via-slate-900 to-purple-900",
    },
    {
      id: 10,
      title: "Traction",
      content: "Platform ready; targeting 100 onboarded founders by end of Q4.",
      background: "bg-gradient-to-br from-purple-900 via-pink-800 to-slate-900",
    },
    {
      id: 11,
      title: "The Ask",
      content:
        "Seeking investment to accelerate growth and market penetration.",
      background: "bg-gradient-to-br from-pink-800 via-purple-900 to-blue-900",
    },
    {
      id: 12,
      title: "Thank You",
      content: "Questions?",
      background: "bg-gradient-to-br from-slate-900 via-purple-800 to-pink-700",
    },
  ]);

  const handlePrevSlide = () => {
    setCurrentSlide((prev) => (prev > 0 ? prev - 1 : prev));
  };

  const handleNextSlide = () => {
    setCurrentSlide((prev) => (prev < slides.length - 1 ? prev + 1 : prev));
  };

  const startPresentation = () => {
    setIsPresenting(true);
  };

  const exitPresentation = () => {
    setIsPresenting(false);
  };

  // Slide Overview Mode
  return (
    <>
      {/* Use createPortal to render the presentation outside the normal DOM flow */}
      {isPresenting &&
        createPortal(
          <PresentationPortal
            slides={slides}
            currentSlide={currentSlide}
            handlePrevSlide={handlePrevSlide}
            handleNextSlide={handleNextSlide}
            exitPresentation={exitPresentation}
          />,
          document.body
        )}

      <Application
        className="flex flex-col h-full bg-white text-gray-900 dark:bg-gray-900 dark:text-gray-100"
        processId={processId}
        isResizable={true}
      >
        {/* Title Bar */}
        <TitleBar
          title="ProtoFrame Pitch Deck"
          processId={processId}
          onClose={handleClose}
          onPositionChange={handlePositionChange}
        />

        {/* Header */}
        <div className="flex items-center justify-between px-6 py-4 border-b border-gray-200 dark:border-gray-700 bg-gray-50 dark:bg-gray-800 flex-shrink-0">
          <div>
            <h2 className="text-xl font-semibold text-gray-900 dark:text-gray-100">
              ProtoFrame Company Pitch
            </h2>
            <p className="text-sm text-gray-600 dark:text-gray-400">
              {slides.length} slides
            </p>
          </div>
          <div className="flex items-center gap-3">
            <button
              className="bg-gradient-to-r from-pink-600 to-purple-600 text-white hover:from-pink-700 hover:to-purple-700 px-6 py-2 rounded-lg font-medium transition-all duration-200 shadow-md hover:shadow-lg"
              onClick={startPresentation}
            >
              <Play className="h-4 w-4 mr-2 inline" />
              Start Presentation
            </button>
          </div>
        </div>

        {/* Slide Grid */}
        <div className="flex-1 overflow-auto p-6 min-h-0 modern-scrollbar">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {slides.map((slide, index) => (
              <div
                key={slide.id}
                className={`aspect-[16/10] rounded-lg overflow-hidden cursor-pointer border-2 transition-all hover:scale-105 ${
                  currentSlide === index
                    ? "border-pink-500 shadow-lg shadow-pink-500/25"
                    : "border-gray-200 dark:border-gray-700 hover:border-purple-400 dark:hover:border-purple-500"
                }`}
                onClick={() => setCurrentSlide(index)}
              >
                <div
                  className={`w-full h-full flex flex-col items-center justify-center p-4 ${slide.background}`}
                >
                  <div className="text-white text-sm font-bold text-center mb-2">
                    {slide.title}
                  </div>
                  <div className="text-white text-xs opacity-80 text-center leading-tight leading-relaxed">
                    {slide.content}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Footer */}
        <div className="h-16 border-t border-gray-200 dark:border-gray-700 flex items-center justify-between px-6 bg-gray-50 dark:bg-gray-800 flex-shrink-0">
          <div className="flex items-center space-x-4">
            <button
              className="px-3 py-2 text-sm text-gray-600 dark:text-gray-400 hover:bg-gray-100 dark:hover:bg-gray-700 rounded-md transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
              onClick={handlePrevSlide}
              disabled={currentSlide === 0}
            >
              <ChevronLeft className="h-4 w-4 mr-1 inline" />
              Previous
            </button>
            <span className="text-sm text-gray-600 dark:text-gray-400">
              Slide {currentSlide + 1} of {slides.length}
            </span>
            <button
              className="px-3 py-2 text-sm text-gray-600 dark:text-gray-400 hover:bg-gray-100 dark:hover:bg-gray-700 rounded-md transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
              onClick={handleNextSlide}
              disabled={currentSlide === slides.length - 1}
            >
              Next
              <ChevronRight className="h-4 w-4 ml-1 inline" />
            </button>
          </div>
          <button
            className="px-4 py-2 text-sm border border-purple-400 dark:border-purple-500 text-purple-600 dark:text-purple-400 hover:bg-purple-50 dark:hover:bg-purple-900/20 rounded-md transition-colors"
            onClick={startPresentation}
          >
            <Play className="h-4 w-4 mr-1 inline" />
            Present from Slide {currentSlide + 1}
          </button>
        </div>
      </Application>
    </>
  );
}

export default PitchDeck;

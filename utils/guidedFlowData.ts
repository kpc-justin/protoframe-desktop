import { GuidedFlowStep } from "@/context/PFDesktopContext";

// Mac-specific guided flow steps
export const macGuidedFlowSteps: GuidedFlowStep[] = [
  {
    title: "Switch Environments",
    detail:
      "Click the ProtoFrame logo in the top-left corner to toggle between Mac and Windows environments.",
    icon: "protoframe-logo",
    target: "[data-platform-switch]",
    position: "bottom",
  },
  {
    title: "Menu Bar",
    detail:
      "The menu bar at the top contains system-wide options and app-specific menus. Click on any menu to explore available options.",
    icon: "menu",
    target: ".taskbar",
    position: "bottom",
    disabled: true, // Example of a disabled step
  },
  {
    title: "App Search",
    detail:
      "Press Cmd+K to open Spotlight search. This is your gateway to finding and launching apps, files, and system functions.",
    icon: "search",
    target: "[title*='Spotlight Search']",
    position: "bottom",
  },
  {
    title: "Guided Tour",
    detail:
      "Click this button anytime to restart the guided tour and learn about ProtoFrame features.",
    icon: "tour",
    target: "[data-guided-tour-trigger]",
    position: "bottom",
  },
  {
    title: "Dock",
    detail:
      "The dock at the bottom shows your favorite apps and running applications. Click any icon to launch or switch to that app.",
    icon: "dock",
    target: "[data-dock]",
    position: "top",
  },
  {
    title: "Pitch Deck",
    detail:
      "Opens a viewer for pitch decks within the current environment. Decks are read-only and presentation-focused.",
    icon: "presentation",
    target: "[data-app='pitch-deck']",
    position: "right",
  },
  {
    title: "Sign Up",
    detail:
      "Launches the sign-up flow for the active product, not for ProtoFrame itself. Handles product-specific onboarding.",
    icon: "user-plus",
    target: "[data-app='sign-up']",
    position: "right",
  },
  {
    title: "Share",
    detail:
      "Shares the current URL of your view. Supports link sharing, invites, or previews, following product permissions.",
    icon: "share",
    target: "[data-app='share']",
    position: "right",
  },
  {
    title: "About",
    detail:
      "Displays information about the active product. If no product is set, shows ProtoFrame environment details such as version, license, and credits.",
    icon: "info",
    target: "[data-app='about']",
    position: "right",
  },
  {
    title: "User Settings",
    detail:
      "Manages both ProtoFrame global settings (profile, billing, identity) and local product settings (roles, notifications, preferences).",
    icon: "user",
    target: "[data-app='settings']",
    position: "right",
  },
];

// Windows-specific guided flow steps
export const windowsGuidedFlowSteps: GuidedFlowStep[] = [
  {
    title: "Switch Environments",
    detail:
      "Click the ProtoFrame logo in the bottom-left corner to toggle between Mac and Windows environments.",
    icon: "protoframe-logo",
    target: "[data-platform-switch]",
    position: "top",
  },
  {
    title: "Start Menu",
    detail:
      "Click the Start button in the bottom-left to access apps, settings, and system functions. This is your main navigation hub.",
    icon: "start-menu",
    target: "[data-start-menu]",
    position: "top",
  },
  {
    title: "App Search",
    detail:
      "Press Ctrl+K to open the global search. This behaves like the Start menu search, helping you find apps and files quickly.",
    icon: "search",
    target: "[title*='Start Menu']",
    position: "top",
  },
  {
    title: "Guided Tour",
    detail:
      "Click this button anytime to restart the guided tour and learn about ProtoFrame features.",
    icon: "tour",
    target: "[data-guided-tour-trigger]",
    position: "top",
  },
  {
    title: "Taskbar",
    detail:
      "The taskbar at the bottom shows running applications and pinned apps. Click any icon to switch to that app or launch it.",
    icon: "taskbar",
    target: "[data-taskbar]",
    position: "top",
  },
  {
    title: "Pitch Deck",
    detail:
      "Opens a viewer for pitch decks within the current environment. Decks are read-only and presentation-focused.",
    icon: "presentation",
    target: "[data-app='pitch-deck']",
    position: "right",
  },
  {
    title: "Sign Up",
    detail:
      "Launches the sign-up flow for the active product, not for ProtoFrame itself. Handles product-specific onboarding.",
    icon: "user-plus",
    target: "[data-app='sign-up']",
    position: "right",
  },
  {
    title: "Share",
    detail:
      "Shares the current URL of your view. Supports link sharing, invites, or previews, following product permissions.",
    icon: "share",
    target: "[data-app='share']",
    position: "right",
  },
  {
    title: "About",
    detail:
      "Displays information about the active product. If no product is set, shows ProtoFrame environment details such as version, license, and credits.",
    icon: "info",
    target: "[data-app='about']",
    position: "right",
  },
  {
    title: "User Settings",
    detail:
      "Manages both ProtoFrame global settings (profile, billing, identity) and local product settings (roles, notifications, preferences).",
    icon: "user",
    target: "[data-app='settings']",
    position: "right",
  },
];

// Default guided flow steps (fallback)
export const defaultGuidedFlowSteps: GuidedFlowStep[] = macGuidedFlowSteps;

// Helper function to create custom guided flow steps
export function createGuidedFlowSteps(
  steps: Partial<GuidedFlowStep>[]
): GuidedFlowStep[] {
  return steps.map((step) => ({
    title: step.title || "",
    detail: step.detail || "",
    icon: step.icon || "info",
  }));
}

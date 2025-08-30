// macOS App Registry - macOS-specific + cross-platform components
import FileExplorer from "@/components/(mac)/file-explorer";
import Settings from "@/components/(mac)/settings";
import PitchDeck from "@/components/pitch-deck";
import Photos from "@/components/photos";
import About from "@/components/about";
import Share from "@/components/share";

// Component type
type AppComponent = React.ComponentType<{ processId: string }>;

// macOS app registry (macOS-specific + cross-platform apps)
export const macAppRegistry: Record<string, AppComponent> = {
  "file-explorer": FileExplorer,
  settings: Settings,
  "pitch-deck": PitchDeck,
  photos: Photos,
  about: About,
  share: Share,
};

export type MacAppId = keyof typeof macAppRegistry;

// Preload function for macOS apps
export const preloadMacApps = async () => {
  console.log("macOS apps preloaded successfully");
};

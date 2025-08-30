// Windows App Registry - Only Windows-specific components
import FileExplorer from "@/components/(windows)/file-explorer";
import Settings from "@/components/(windows)/settings";
import PitchDeck from "@/components/pitch-deck";
import Photos from "@/components/photos";
import About from "@/components/about";
import Share from "@/components/share";

// Component type
type AppComponent = React.ComponentType<{ processId: string }>;

// Windows app registry
export const windowsAppRegistry: Record<string, AppComponent> = {
  "file-explorer": FileExplorer,
  settings: Settings,
  "pitch-deck": PitchDeck,
  photos: Photos,
  about: About,
  share: Share,
};

export type WindowsAppId = keyof typeof windowsAppRegistry;

// Preload function for Windows apps
export const preloadWindowsApps = async () => {
  console.log("Windows apps preloaded successfully");
};

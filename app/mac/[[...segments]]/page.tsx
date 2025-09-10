import Desktop from "@/components/desktop";
import Menubar from "@/components/(mac)/menu-bar";
import Dock from "@/components/(mac)/dock";
import { GuidedFlowOverlay } from "@/components/guided-flow-overlay";
import { parseRoute, fetchViewModel } from "@/utils/route-parser";

export default async function MacPage({
  params,
}: {
  params: Promise<{ segments?: string[] }>;
}) {
  const { segments } = await params;
  const route = parseRoute(segments);
  const vm = await fetchViewModel(route);
  if (vm) console.log(vm);

  return (
    <Desktop osType="mac">
      {/* Mac-specific UI layout */}
      <div className="h-screen flex flex-col text-gray-300 overflow-hidden">
        {/* Menu Bar at Top */}
        <Menubar pageName="Mac Desktop" appConfigs={{}} />

        {/* Main Content Area */}
        <div className="flex-1 relative pt-6">
          {/* Desktop content can go here */}
        </div>

        {/* Dock at Bottom */}
        <Dock />
      </div>

      {/* Guided Flow Overlay */}
      <GuidedFlowOverlay osType="mac" />
    </Desktop>
  );
}

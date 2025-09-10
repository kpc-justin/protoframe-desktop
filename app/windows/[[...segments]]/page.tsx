import Desktop from "@/components/desktop";
import TaskBar from "@/components/(windows)/task-bar";
import { GuidedFlowOverlay } from "@/components/guided-flow-overlay";
import { parseRoute, fetchViewModel } from "@/utils/route-parser";

export default async function WindowsPage({
  params,
}: {
  params: Promise<{ segments?: string[] }>;
}) {
  const { segments } = await params;
  const route = parseRoute(segments);
  const vm = await fetchViewModel(route);
  if (vm) console.log(vm);

  return (
    <Desktop osType="windows">
      {/* Windows-specific UI layout */}
      <div className="h-screen flex flex-col text-white overflow-hidden">
        {/* Main Content Area - This gets zoomed */}
        <div className="flex-1 relative">
          {/* Desktop content can go here */}
        </div>
      </div>

      {/* Taskbar at Bottom - This stays fixed and unzoomed */}
      <TaskBar pageName="Windows Desktop" />

      {/* Guided Flow Overlay */}
      <GuidedFlowOverlay osType="windows" />
    </Desktop>
  );
}

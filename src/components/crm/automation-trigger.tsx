import { ArrowRight } from "lucide-react";
import { useCrmAutomation } from "@/data/hooks/useCrm";
import { useEffect } from "react";

export interface TriggeredAction {
  type: string;
  template: string;
  agent: string;
  note: string;
}

interface AutomationTriggerProps {
  conversationId: string;
}

export function AutomationTrigger({ conversationId }: AutomationTriggerProps) {
  const {
    data: automationData,
    isLoading,
    isError,
    error,
    refetch,
    isFetching,
  } = useCrmAutomation(conversationId, !!conversationId);

  const action: TriggeredAction =
    Array.isArray(automationData?.output?.action)
      ? automationData?.output?.action[0] ?? { type: "", template: "", agent: "", note: "" }
      : automationData?.output?.action ?? { type: "", template: "", agent: "", note: "" };

  useEffect(() => {
    console.log(
      "Automation action Trigger data:",
      automationData?.output.action
    );
  }, [automationData]);
  if (isLoading || isFetching) {
    return <div className="text-center py-4">Loading automation data...</div>;
  }
  if (isError) {
    return (
      <div className="text-red-400 p-4 space-y-3">
        <div>
          Error: {(error as Error)?.message || "Failed to load automation data"}
        </div>
        <button
          onClick={() => refetch()}
          className="text-sm px-3 py-1 rounded bg-white/10 hover:bg-white/20 border border-white/20"
        >
          Retry
        </button>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div
        key={action.note}
        className="grid grid-cols-1 md:grid-cols-[1fr_auto_1fr] gap-6 items-center"
      >
        <div className="p-4 backdrop-blur-md bg-white/5 rounded-lg font-bold border border-gray-700/50">
          <h4 className="text-yellow-400 font-bold mb-3">Trigger</h4>
          <div className="space-y-2 text-sm text-gray-300">
            <div>
              <span className="text-gray-400 font-bold">Type:</span>{" "}
              <span className="text-white font-bold">{action.type}</span>
            </div>
            {action.note && (
              <div>
                <span className="text-gray-400">Note:</span>{" "}
                <span className="text-white">{action.note}</span>
              </div>
            )}
          </div>
        </div>
        <div className="flex items-center justify-center">
          <ArrowRight className="w-5 h-5 text-white" />
        </div>
        <div className="p-4 backdrop-blur-md bg-white/5 rounded-lg font-bold border border-gray-700/50">
          <h4 className="text-blue-400 font-bold mb-3">Action</h4>
          <div className="space-y-2">
            <div className="flex items-center gap-2 text-sm">
              <span className="text-gray-300 font-bold">Template:</span>
              <span className="text-white capitalize font-bold">
                {action.template.replace(/-/g, " ")}
              </span>
            </div>
            {action.agent && (
              <div className="flex items-center gap-2 text-sm">
                <span className="text-gray-400 font-bold">Agent:</span>
                <span className="text-white font-bold">
                  {action.agent || "None"}
                </span>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

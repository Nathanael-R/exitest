import { useCrmLeadScores } from "@/data/hooks/useCrm";
import { FollowUpTable } from "./follow-up-table";
import { LeadScoringDashboard } from "./lead-scoring-dashboard.tsx";
import { PersonaRadarChart } from "./persona-radar-chart";
import CRMtagcomp from "./crm-tag";

interface CrmDetailContentProps {
  selectedSections: string[];
  conversationId?: string;
}

export default function CrmDetailsContent({
  selectedSections = [],
  conversationId,
}: CrmDetailContentProps) {
  const sectionTagsEnabled = selectedSections.includes("3.2");
  const sectionAutomationEnabled = selectedSections.includes("3.5");

  const { data, isLoading, isError, error } = useCrmLeadScores(conversationId);

  return (
    <div className="min-h-screen text-white space-y-6">
      {selectedSections.includes("3.1") && conversationId && (
        <div className="col-span-12">
          <LeadScoringDashboard conversationId={conversationId} data={data} />
        </div>
      )}
      {selectedSections.includes("3.3") && (
        <div className="col-span-12 md:col-span-6 border border-white/20 rounded-2xl backdrop-blur-md bg-white/1 overflow-hidden">
          <div className="px-6 pb-4">
            {conversationId && (
              <PersonaRadarChart conversationId={conversationId} />
            )}
          </div>
          <div className="backdrop-blur-md bg-white/20 py-3">
            <h3 className="text-lg font-semibold text-white text-center">
              Cautious Evaluator
            </h3>
          </div>
        </div>
      )}

      <div className="flex flex-col lg:flex-row gap-6">
        {selectedSections.includes("3.2") && (
          <CRMtagcomp conversationId={conversationId} />
        )}

        {selectedSections.includes("3.4") && conversationId && (
          <FollowUpTable conversationId={conversationId} />
        )}
      </div>

      {/* 
        {selectedSections.includes("3.5") && conversationId && (
          <div className="col-span-12 md:col-span-8 lg:col-span-8 backdrop-blur-md bg-white/5 border border-white/20 p-6 rounded-2xl">
            <h2 className="text-xl font-semibold mb-4">
              3.5 – Automation Configuration
            </h2>
            <AutomationTrigger conversationId={conversationId} />
          </div>
        )} */}
    </div>
  );
}

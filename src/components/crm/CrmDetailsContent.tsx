import { useTranslation } from "react-i18next";
import CRMtagcomp from "./crm-tag";
import { LeadScoringDashboard } from "./lead-scoring-dashboard.tsx";
import { PersonaRadarChart } from "./persona-radar-chart";
import { Card, CardContent } from "../ui/card";
import { VideoComp } from "../video-comp";
import { FollowUpTable } from "./follow-up-table";

interface CrmDetailContentProps {
  selectedSections: string[];
  conversationId?: string;
}

export default function CrmDetailsContent({
  selectedSections = [],
  conversationId,
}: CrmDetailContentProps) {
  const { t } = useTranslation();

  return (
    <div className="min-h-screen text-white space-y-6">
      <Card className="bg-transparent border border-gray-700/40 overflow-hidden">
        <CardContent className="p-0">
          {conversationId && <VideoComp conversationId={conversationId} />}
        </CardContent>
      </Card>
      {selectedSections.includes("3.1") && conversationId && (
        <div className="col-span-12">
          <LeadScoringDashboard conversationId={conversationId} />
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
              {t("crm.persona.cautiousEvaluator", "Cautious Evaluator")}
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

      
        {/* {selectedSections.includes("3.5") && conversationId && (
          <div className="col-span-12 md:col-span-8 lg:col-span-8 backdrop-blur-md bg-white/5 border border-white/20 p-6 rounded-2xl">
            <h2 className="text-xl font-semibold mb-4">
              3.5 – Automation Configuration
            </h2>
            <AutomationItem conversationId={conversationId} />
          </div>
        )} */}
    </div>
  );
}

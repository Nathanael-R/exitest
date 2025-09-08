import { Button } from "@/components/ui/button";
import { Settings } from "lucide-react";
import { useEffect } from "react";
import ExtractionNonVerbal from "./components/extraction-nonverbal";
import FeedbackMapping from "./components/feedback";
import MoodAnalysis from "./components/mood-analysis";
import SimulationComp from "./components/simulation";

export default function StrategicDecisionDashboard({
  conversationId,
  selectedSections,
}: {
  conversationId?: string;
  selectedSections: string[];
}) {
  useEffect(() => {
    console.log("Selected Sections:", selectedSections, conversationId);
  }, [selectedSections]);

  const componentSections = [
    { id: "5.1", comp: conversationId ? <MoodAnalysis /> : null },
    { id: "5.2", comp: conversationId ? <FeedbackMapping /> : null },
    { id: "5.3", comp: conversationId ? <SimulationComp /> : null },
    {
      id: "5.4",
      comp: conversationId ? (
        <ExtractionNonVerbal conversationId={conversationId} />
      ) : null,
    },
  ];
  return (
    <div className="min-h-screen bg-[url(/bg.png)] bg-black/90 bg-no-repeat bg-cover bg-blend-overlay text-white p-6">
      <div className="space-y-8">
        <div className="flex items-center justify-between">
          <h1 className="text-2xl font-semibold text-balance">
            Strategic Decision Support
          </h1>
          <Button
            variant="outline"
            size="icon"
            className="border-gray-700 bg-gray-800 hover:bg-gray-700"
          >
            <Settings className="h-4 w-4" />
          </Button>
        </div>
        {componentSections.map(
          (section) =>
            selectedSections.includes(section.id) &&
            conversationId && <div key={section.id}>{section.comp}</div>
        )}
      </div>
    </div>
  );
}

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
    <div className="min-h-screen bg-[url(/bg.png)] bg-black/90 bg-no-repeat bg-cover bg-blend-overlay text-white">
      <div className="space-y-8">
        {componentSections.map(
          (section) =>
            selectedSections.includes(section.id) &&
            conversationId && <div key={section.id}>{section.comp}</div>
        )}
      </div>
    </div>
  );
}

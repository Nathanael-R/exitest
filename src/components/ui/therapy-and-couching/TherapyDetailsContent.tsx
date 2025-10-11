import { useEffect, useState } from "react";
import { useParams, useSearchParams } from "react-router-dom";
import { EmotionalIntensityChart } from "./EmotionalIntensityChart";
import { EmotionalPatternsChart } from "./EmotionalPatternsChart";
import { LongTermProgressChart } from "./LongTermProgressChart";
import { PromptSuggestions } from "./PromptSuggestions";
import { StressAnxietyChart } from "./StressAnxietyChart";
import { AvatarReactionsTable } from "./avatar-reactions-table";
import { Card, CardContent } from "../card";
import { VideoComp } from "@/components/video-comp";

export default function TherapyDashboard() {
  const { conversationId } = useParams<{ conversationId: string }>();
  const [searchParams] = useSearchParams();
  const initialSectionsParam = searchParams.get("sections");

  // State to manage currently visible sections
  const [currentVisibleSections, setCurrentVisibleSections] = useState<
    string[]
  >(initialSectionsParam ? initialSectionsParam.split(",") : []);

  useEffect(() => {
    const newSectionsParam = searchParams.get("sections");
    const newSections = newSectionsParam ? newSectionsParam.split(",") : [];
    if (
      JSON.stringify(newSections) !== JSON.stringify(currentVisibleSections)
    ) {
      setCurrentVisibleSections(newSections);
    }
  }, [searchParams, currentVisibleSections]);

  const componentSections = [
    {
      id: "7.1",
      comp: conversationId ? (
        <StressAnxietyChart conversationId={conversationId} />
      ) : null,
    },
    {
      id: "7.2",
      comp: conversationId ? (
        <EmotionalPatternsChart conversationId={conversationId} />
      ) : null,
    },
    {
      id: "7.3",
      comp: conversationId ? (
        <LongTermProgressChart conversationId={conversationId} />
      ) : null,
    },
    {
      id: "7.4.1",
      comp: conversationId ? (
        <AvatarReactionsTable conversationId={conversationId} />
      ) : null,
    },
    {
      id: "7.4.2",
      comp: conversationId ? (
        <PromptSuggestions conversationId={conversationId} />
      ) : null,
    },
    {
      id: "7.5",
      comp: conversationId ? (
        <EmotionalIntensityChart conversationId={conversationId} />
      ) : null,
    },
  ];

  return (
    <div className="w-full py-5 md:py-8 text-white">
      <Card className="bg-transparent border border-gray-700/40 overflow-hidden">
        <CardContent className="p-0">
          {conversationId && <VideoComp conversationId={conversationId} />}
        </CardContent>
      </Card>
      <div className="space-y-6">
        {/* <div className="flex items-center justify-between">
          <h1 className="text-2xl font-semibold text-balance text-white">
            Therapy, Coaching & Mental Processes
          </h1>
          <Button
            variant="outline"
            size="icon"
            className="border-gray-700 bg-gray-800 hover:bg-gray-700"
          >
            <Settings className="h-4 w-4" />
          </Button>
        </div> */}
        <div className="space-y-8">
          {componentSections.map(
            (section) =>
              currentVisibleSections.includes(section.id) &&
              conversationId && <div key={section.id}>{section.comp}</div>
          )}
        </div>
      </div>
    </div>
  );
}

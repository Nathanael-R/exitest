import { PersonaSelect } from "@/components/conversation-analysis/persona-select";
import { VideoComp } from "@/components/video-comp";
import { ConversationPersona } from "@/data/fetchers/conversation-analysis-fetchers";
import { useOniokoUser } from "@/hooks/useOniokoUser";
import { useQueryClient } from "@tanstack/react-query";
import { useCallback, useEffect, useState } from "react";
import { useTranslation } from "react-i18next";
import { useParams, useSearchParams } from "react-router-dom";
import { Card, CardContent } from "../card";
import { EmotionalPatternsChart } from "./EmotionalPatternsChart";
import { LongTermProgressChart } from "./LongTermProgressChart";
import { PromptSuggestions } from "./PromptSuggestions";
import { StressAnxietyChart } from "./StressAnxietyChart";
import { AvatarReactionsTable } from "./avatar-reactions-table";
import { EmotionalIntensityChart } from "./EmotionalIntensityChart";

export default function TherapyDashboard({
  persona,
  onPersonaChange,
}: {
  persona: ConversationPersona;
  onPersonaChange: (persona: ConversationPersona) => void;
}) {
  const { conversationId } = useParams<{ conversationId: string }>();
  const [searchParams] = useSearchParams();
  const initialSectionsParam = searchParams.get("sections");
  const { t } = useTranslation();
  // State to manage currently visible sections
  const [currentVisibleSections, setCurrentVisibleSections] = useState<
    string[]
  >(initialSectionsParam ? initialSectionsParam.split(",") : []);
  const queryClient = useQueryClient();
  const { isSuperAdmin } = useOniokoUser();
  const handlePersonaSelect = useCallback(
    (nextPersona: ConversationPersona) => {
      if (nextPersona === persona) return;
      onPersonaChange(nextPersona);
      queryClient.invalidateQueries({
        queryKey: ["conversation", "needs-objections-ideas", conversationId],
        exact: false,
      });
      queryClient.invalidateQueries({
        queryKey: ["conversation", "follow-up", conversationId],
        exact: false,
      });
    },
    [persona, onPersonaChange, queryClient, conversationId]
  );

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
    // {
    //   id: "7.3",
    //   comp: conversationId ? (
    //     <LongTermProgressChart conversationId={conversationId} />
    //   ) : null,
    // },
    {
      id: "7.4.1",
      comp: conversationId ? (
        <AvatarReactionsTable conversationId={conversationId} />
      ) : null,
    },
    {
      id: "7.4",
      comp: conversationId ? (
        <PromptSuggestions conversationId={conversationId} persona={persona} />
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
      {isSuperAdmin && (
        <div
          className="w-full border border-white/20 bg-white/5 rounded-2xl p-4 md:p-6"
          data-tour="persona-selector"
        >
          <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <h2 className="text-lg font-semibold text-white">
                {t("persona.title", "Persona")}
              </h2>
              <p className="text-sm text-gray-300">
                {t(
                  "persona.description",
                  "These are possible personas you can select that will affect your result."
                )}
              </p>
            </div>
            <PersonaSelect
              value={persona}
              onChange={handlePersonaSelect}
              className="w-full sm:w-60"
              showDescription={false}
            />
          </div>
        </div>
      )}

      <Card
        className="bg-transparent border border-gray-700/40 overflow-hidden"
        data-tour="therapy-video"
      >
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
              conversationId && (
                <div key={section.id} data-tour={`section-${section.id}`}>
                  {section.comp}
                </div>
              )
          )}
        </div>
      </div>
    </div>
  );
}

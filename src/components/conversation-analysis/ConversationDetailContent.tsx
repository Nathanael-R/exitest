import { Card, CardContent } from "../ui/card";
import { VideoComp } from "../video-comp";
import { EmotionalHighlightsSection } from "./sections/emotional-highlights-section";
import { FollowUpRecommendationsSection } from "./sections/follow-up-recommendations-section";
import { NeedsObjectionsIdeasSection } from "./sections/needs-objections-ideas-section";
import { ProtocolSection } from "./sections/protocol-section";
import type { ConversationPersona } from "@/data/fetchers/conversation-analysis-fetchers";
import { useCallback } from "react";
import { useQueryClient } from "@tanstack/react-query";
import { PersonaSelect } from "./persona-select";
import { useTranslation } from "react-i18next";
import { useOniokoUser } from "@/hooks/useOniokoUser";

interface ConversationDetailContentProps {
  selectedSections: string[];
  conversationId?: string;
  persona: ConversationPersona;
  onPersonaChange: (persona: ConversationPersona) => void;
}

export function ConversationDetailContent({
  selectedSections,
  conversationId,
  persona,
  onPersonaChange,
}: ConversationDetailContentProps) {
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
  const { t } = useTranslation();

  return (
    <div className="space-y-4 md:space-y-6 w-full">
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
        data-tour="conversation-video"
      >
        <CardContent className="p-0">
          {conversationId && <VideoComp conversationId={conversationId} />}
        </CardContent>
      </Card>

      <div className="flex-1 space-y-6 w-full max-w-full">
        {selectedSections.includes("2.2") && (
          <div data-tour="section-2.2">
            <EmotionalHighlightsSection conversationId={conversationId} />
          </div>
        )}

        {selectedSections.includes("2.3") && (
          <div data-tour="section-2.3">
            <NeedsObjectionsIdeasSection
              conversationId={conversationId}
              persona={persona}
            />
          </div>
        )}

        {selectedSections.includes("2.4") && (
          <div data-tour="section-2.4">
            <FollowUpRecommendationsSection
              conversationId={conversationId}
              persona={persona}
            />
          </div>
        )}

        {selectedSections.includes("2.5") && (
          <div data-tour="section-2.5">
            <ProtocolSection conversationId={conversationId} />
          </div>
        )}
      </div>
    </div>
  );
}

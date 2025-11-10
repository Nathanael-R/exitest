import { Card, CardContent } from "../ui/card";
import { VideoComp } from "../video-comp";
import { EmotionalHighlightsSection } from "./sections/emotional-highlights-section";
import { FollowUpRecommendationsSection } from "./sections/follow-up-recommendations-section";
import { NeedsObjectionsIdeasSection } from "./sections/needs-objections-ideas-section";
import { ProtocolSection } from "./sections/protocol-section";

interface ConversationDetailContentProps {
  selectedSections: string[];
  conversationId?: string;
}

export function ConversationDetailContent({
  selectedSections,
  conversationId,
}: ConversationDetailContentProps) {
  return (
    <div className="space-y-4 md:space-y-6 w-full">
      <Card className="bg-transparent border border-gray-700/40 overflow-hidden">
        <CardContent className="p-0">
          {conversationId && <VideoComp conversationId={conversationId} />}
        </CardContent>
      </Card>

      <div className="flex-1 space-y-6 w-full max-w-full">
        {selectedSections.includes("2.2") && (
          <EmotionalHighlightsSection conversationId={conversationId} />
        )}

        {selectedSections.includes("2.3") && (
          <NeedsObjectionsIdeasSection conversationId={conversationId} />
        )}

        {selectedSections.includes("2.4") && (
          <FollowUpRecommendationsSection conversationId={conversationId} />
        )}

        {selectedSections.includes("2.5") && (
          <ProtocolSection conversationId={conversationId} />
        )}
      </div>
    </div>
  );
}

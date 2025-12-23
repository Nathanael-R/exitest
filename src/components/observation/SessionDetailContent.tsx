import { BodyLanguageSection } from "./BodyLanguage";
import { EmotionalHighlightsSection } from "./EmotionalHighlightsSection";
import { LiveTranscriptionSection } from "./LiveTranscriptionSection";
import { ObjectRecognitionSection } from "./ObjectRecognitionSection";
import { ScreenshotTagging } from "./ScreenshotTagging";
import { VisualSummariesSection } from "./VisualSummariesSection";
import { useTranslation } from "react-i18next";

interface SessionDetailContentProps {
  selectedSections: string[];
  conversationId?: string;
}

export function SessionDetailContent({
  selectedSections,
  conversationId,
}: SessionDetailContentProps) {
  const { t } = useTranslation();
  if (!conversationId) {
    return (
      <div className="p-4 text-yellow-400 bg-yellow-900/20 rounded-lg">
        {t(
          "admin.observation.sessionDetails.noConversation",
          "No conversation selected. Please select a conversation to view details."
        )}
      </div>
    );
  }

  return (
    <div className="space-y-8 px-0 md-px-10 lg-px-20 ">
      {selectedSections.includes("1.1") && (
        <LiveTranscriptionSection conversationId={conversationId} />
      )}

      {selectedSections.includes("1.1.1") && (
        <BodyLanguageSection conversationId={conversationId} />
      )}
      {/* 1.2 Emotional Highlights */}
      <div className="grid grid-cols-12 gap-8">
        {selectedSections.includes("1.2") && conversationId && (
          <EmotionalHighlightsSection conversationId={conversationId} className={`${selectedSections.includes("1.3") ? "" : "col-span-12"}`}/>
        )}

        {selectedSections.includes("1.3") && conversationId && (
          <ObjectRecognitionSection conversationId={conversationId} />
        )}
      </div>

      <div className="grid grid-cols-1 md:grid-cols-12 gap-6">
        {/* 1.4 Visual Summaries */}
        {selectedSections.includes("1.4") && conversationId && (
          <VisualSummariesSection
            conversationId={conversationId}
            className={`${selectedSections.includes("1.5") ? "" : "col-span-12"}`}
          />
        )}

        {/* 1.5 Screenshot Tagging */}
        {selectedSections.includes("1.5") && (
          <ScreenshotTagging conversationId={conversationId} />
        )}
      </div>
    </div>
  );
}

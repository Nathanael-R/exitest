import "@/styles/video-overrides.css";
import "video.js/dist/video-js.css";
import { VideoComp } from "../video-comp";

interface LiveTranscriptionSectionProps {
  conversationId: string;
}

import { useTranslation } from "react-i18next";

export function LiveTranscriptionSection({
  conversationId,
}: LiveTranscriptionSectionProps) {
  const { t } = useTranslation();

  return (
    <div className="md:p-6 p-2 bg-white/10 border border-white/20 rounded-2xl">
      <h2 className="text-xl font-semibold mb-2">
        {t("xtm.selection.sections.1.1.title", "1.1 Live transcription of body language & facial expressions")}
      </h2>
      <p className="text-gray-400 mb-6 text-sm">
        {t("xtm.selection.sections.1.1.description", "Identifies key user concerns and suggestions from transcripts.")}
      </p>
      <VideoComp conversationId={conversationId} />
    </div>
  );
}

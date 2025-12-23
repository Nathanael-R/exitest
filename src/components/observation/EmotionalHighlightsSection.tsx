import React from 'react';
import { Skeleton } from "@/components/ui/skeleton";
import { EmotionalObservastion } from "./EmotionObservastion";
import { useEmotionalHighlights } from "@/data/hooks/useConversationAnalysis";

interface EmotionalHighlightsSectionProps {
  conversationId: string;
  className?: string;
}

import { useTranslation } from "react-i18next";

export function EmotionalHighlightsSection({ conversationId, className }: EmotionalHighlightsSectionProps) {
  const { t } = useTranslation();
  const { data, isLoading, error } = useEmotionalHighlights(conversationId);
  const items = (data?.output ?? []).map((item) => ({
    timestamp: item.timestamp || new Date().toISOString(),
    emotional_state: item.emotional_state ?? "unknown",
    confidence: typeof item.confidence === 'number' ? item.confidence : 0,
  }));
  return (
    <div className={`border backdrop-blur-md bg-white/10 border-white/20 p-6 rounded-2xl ${className ? className : "col-span-12 lg:col-span-6"}`}>
      <h2 className="text-xl font-semibold mb-4">
        {t("xtm.selection.sections.1.2.title", "1.2 Emotional highlights and shifts")}
      </h2>
      <p className="text-gray-400 mb-6">
        {t(
          "xtm.selection.sections.1.2.description",
          "Tracks emotion changes to pinpoint key engagement moments."
        )}
      </p>
      
      {isLoading && (
        <div className="space-y-2">
          {[1, 2, 3].map((i) => (
            <Skeleton key={i} className="h-16 w-full bg-white/10" />
          ))}
        </div>
      )}
      
      {!!error && (
        <div className="text-red-400 p-2 rounded bg-red-900/30">
          {(error as Error).message || t("observation.errors.failedToLoadEmotionalData", "Failed to load emotional data")}
        </div>
      )}
      
      {!isLoading && !error && items.length > 0 ? (
        <EmotionalObservastion data={items} />
      ) : (
        <p className="text-gray-400 italic">
          {t("observation.empty.noEmotionalData", "No emotional data available")}
        </p>
      )}
    </div>
  );
}

import { Skeleton } from "@/components/ui/skeleton";
import { useVisualSummaries } from "@/data/hooks/useObservation";
import { useTranslation } from "react-i18next";

interface VisualSummariesSectionProps {
  conversationId: string;
  className?: string;
}

export function VisualSummariesSection({ conversationId, className }: VisualSummariesSectionProps) {
  const { t } = useTranslation();
  const { data, isLoading, error } = useVisualSummaries(conversationId);

  return (
    <div className={`col-span-12  border border-white/20 p-6 rounded-2xl backdrop-blur-md bg-white/10 ${className ? className : "md:col-span-6 lg:col-span-8"}`}>
      <h2 className="text-xl font-semibold mb-4">
        {t("xtm.selection.sections.1.4.title", "1.4 Visual Summaries")}
      </h2>
      <p className="text-gray-400 mb-6">
        {t(
          "xtm.selection.sections.1.4.description",
          "Creates a short, human-readable summary from signals"
        )}
      </p>
      <div className="space-y-4 text-sm text-gray-300 max-h-[250px] md:max-h-[300px] lg:max-h-[300px] overflow-y-auto overflow-scroll [scrollbar-width:none] [-ms-overflow-style:none] [&::-webkit-scrollbar]:hidden">
        {isLoading && (
          <div className="space-y-2">
            {[1, 2, 3].map((i) => (
              <Skeleton key={i} className="h-16 w-full bg-white/10" />
            ))}
          </div>
        )}
        {!!error && (
          <div className="text-red-400 p-2 rounded bg-red-900/30">
            {(error as Error).message || t("observation.errors.failedToLoadVisualSummaries", "Failed to load visual summaries")}
          </div>
        )}
        {!isLoading && !error && (data?.length ?? 0) > 0 ? (
          data!.map((summary, index) => (
            <div
              key={index}
              className="border-b border-white/10 pb-3 last:border-0 last:pb-0"
            >
              <div className="flex items-start gap-3">
                <span className="text-xs px-2 py-1 rounded text-white/90 whitespace-nowrap mt-0.5">
                  {summary.timestamp || "--:--:--"}
                </span>
                <span className="text-white/90 whitespace-nowrap mt-0.5"> - </span>
                <p className="flex-1">{summary.visual_summary}</p>
              </div>
            </div>
          ))
        ) : (
          <p className="text-gray-400 italic py-2">
            {t("observation.empty.noVisualSummaries", "No visual summary data available")}
          </p>
        )}
      </div>
    </div>
  );
}

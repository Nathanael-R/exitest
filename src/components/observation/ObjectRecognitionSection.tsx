import React from "react";
import { useObjectRecognition } from "@/data/hooks/useObservation";
import { useTranslation } from "react-i18next";

interface ObjectRecognitionSectionProps {
  conversationId: string;
}

// Helper function to format time string
const formatTimeString = (timeStr: string) => {
  if (!timeStr) return "N/A";
  try {
    // If the time is already in HH:mm:ss format, just return it
    if (/^\d{2}:\d{2}:\d{2}$/.test(timeStr)) {
      return timeStr;
    }
    // If it's a valid date string, format just the time part
    const date = new Date(timeStr);
    if (!isNaN(date.getTime())) {
      return date.toLocaleTimeString([], {
        hour: "2-digit",
        minute: "2-digit",
        second: "2-digit",
      });
    }
    return timeStr;
  } catch (e) {
    console.error("Error formatting time:", e);
    return timeStr;
  }
};

export function ObjectRecognitionSection({
  conversationId,
}: ObjectRecognitionSectionProps) {
  const { t } = useTranslation();
  const { data, isLoading, error } = useObjectRecognition(conversationId);
  return (
    <div className="col-span-12 lg:col-span-6 border backdrop-blur-md bg-white/10 border-white/20 rounded-2xl p-6">
      <h2 className="text-xl font-semibold mb-1">
        {t("workflows.observation.sections.1.3.title", "1.3 Object recognition to enrich context")}
      </h2>
      <p className="text-gray-400 mb-6 text-sm">
        {t("workflows.observation.sections.1.3.desc", "Highlights moments where objects are detected.")}
      </p>

      <div className="max-h-[300px] border border-white/20 rounded-xl overflow-y-auto pr-2 [scrollbar-width:none] [-ms-overflow-style:none] [&::-webkit-scrollbar]:hidden">
        <table className="w-full text-sm text-left">
          <thead>
            <tr className="border-b border-white/10 text-white">
              <th className="py-2 px-3 font-medium">{t("table.timestamp", "Timestamp")}</th>
              <th className="py-2 px-3 font-medium">{t("table.objectDetected", "Object Detected")}</th>
              <th className="py-2 px-3 font-medium">{t("table.behaviorTag", "Behavior Tag")}</th>
            </tr>
          </thead>
          <tbody>
            {isLoading && (
              <tr>
                <td colSpan={3} className="py-3 px-3 text-gray-400 italic">
                  {t("table.loading", "Loading...")}
                </td>
              </tr>
            )}

            {!!error && (
              <tr>
                <td colSpan={3} className="py-3 px-3 text-red-400">
                  {(error as Error).message || t("table.failedToLoadBehavior", "Failed to load behavior data")}
                </td>
              </tr>
            )}

            {!isLoading && !error && (data?.length ?? 0) === 0 && (
              <tr>
                <td colSpan={3} className="py-3 px-3 text-gray-400 italic">
                  {t("table.noBehaviorData", "No behavior data available")}
                </td>
              </tr>
            )}

            {!isLoading &&
              !error &&
              data?.map((item, idx) => (
                <tr
                  key={idx}
                  className="border-b border-white/5 hover:bg-white/5 transition-colors"
                >
                  <td className="py-2 px-3 text-gray-300">
                    {formatTimeString(item.timestamp)}
                  </td>
                  <td className="py-2 px-3 text-gray-300">
                    {item.items.join(", ")}
                  </td>
                  <td className="py-2 px-3 text-gray-300">
                    {item.Behavior_Tag.join(", ")}
                  </td>
                </tr>
              ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

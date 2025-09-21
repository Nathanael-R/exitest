import React from "react";
import { Card, CardContent } from "../ui/card";
import { useTranslation } from "react-i18next";

export default function TrendSuggestions() {
  const { t } = useTranslation();
  return (
    <Card className="border-white/10 bg-white/5 lg:col-span-1">
      <CardContent className="flex items-center justify-center gap-6 p-6">
        <div className="aspect-square min-h-28 rounded-full border border-white/20 p-3">
          <div className="size-full rounded-full border-4 border-cyan-400/60 text-white flex justify-center items-center p-6 text-center">
            <p>{t("admin.trendSuggestions.studentsBreak", "20 students break")}</p>
          </div>
        </div>
        <div className="aspect-square min-h-28 rounded-full border border-white/20 p-3">
          <div className="size-full rounded-full border-4 border-cyan-400/60 text-white flex justify-center items-center p-6 text-center">
            <p>{t("admin.trendSuggestions.peakConfidence", "Peak confidence unlocked")}</p>
          </div>
        </div>
        <div className="aspect-square min-h-28 rounded-full border border-white/20 p-3">
          <div className="size-full rounded-full border-4 border-cyan-400/60 text-white flex justify-center items-center p-6 text-center">
            <p>{t("admin.trendSuggestions.topEmotion", "Top Emotion: Anxiety")}</p>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}

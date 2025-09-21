import React from "react";
import { Card, CardContent, CardHeader, CardTitle } from "../ui/card";
import { Clock, Eye, Heart } from "lucide-react";
import { useTranslation } from "react-i18next";

export default function ChallengesChart() {
  const { t } = useTranslation();
  return (
    <Card className="border-white/20 bg-transparent backdrop-blur-xl">
      <CardHeader>
        <CardTitle className="text-white text-center font-orbitron text-lg">
          {t("student.topChallenges")}
        </CardTitle>
      </CardHeader>
      <CardContent className="text-white/70 space-y-4">
        <div className="flex items-center gap-4 bg-white/5 px-4 py-3 rounded-lg">
          <div className="bg-blue-900/40 p-2 rounded-lg border border-white/20">
            <Clock className="text-white/50" size={20} />
          </div>
          <p>{t("student.difficultyDeadlines")}</p>
          <div className="ml-auto">
            <p className="text-right font-semibold">48%</p>
            <p className="text-xs">{t("admin.occurrence", "Occurrence")}</p>
          </div>
        </div>
        <div className="flex items-center gap-4 bg-white/5 px-4 py-3 rounded-lg">
          <div className="bg-blue-900/40 p-2 rounded-lg border border-white/20">
            <Heart className="text-white/50" size={20} />
          </div>
          <p>{t("student.highStressLevels")}</p>
          <p className="text-xs">{t("student.focusStressManagement")}</p>
          <div className="ml-auto">
            <p className="text-right font-semibold">32%</p>
            <p className="text-xs">{t("admin.occurrence", "Occurrence")}</p>
          </div>
        </div>
        <div className="flex items-center gap-4 bg-white/5 px-4 py-3 rounded-lg">
          <div className="bg-blue-900/40 p-2 rounded-lg border border-white/20">
            <Eye className="text-white/50" size={20} />
          </div>
          <p>{t("admin.midCallLackFocus", "Lack of Focus in Mid-call")}</p>
          <div className="ml-auto">
            <p className="text-right font-semibold">27%</p>
            <p className="text-xs">{t("admin.occurrence", "Occurrence")}</p>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}

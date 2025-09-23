import { useStudentWeeklyEngagement } from "@/data/hooks/student-dashboard/useWeeklyEngagement";
import { useAuthStore } from "@/lib/authStore";
import React from "react";
import { useTranslation } from "react-i18next";

type StudentCardTexts = {
  sessionSingular?: string;
  sessionPlural?: string;
  completedSuffix?: string;
  beginnerLabel?: string;
  advancedLabel?: string;
  proLabel?: string;
};

function DefaultCard({ sessions, texts }: { sessions?: number; texts: StudentCardTexts }) {
  return (
    <div className="relative">
      <p className="absolute w-full top-10 text-lg text-center font-bold">
        {sessions ?? 0} {sessions === 1 ? texts.sessionSingular : texts.sessionPlural} {texts.completedSuffix}
      </p>
      <img src="/beginner.png" />
      <p className="absolute bottom-10 left-1/2 transform -translate-x-1/2 font-bold text-2xl md:text-4xl bg-gradient-to-b from-white to-gray-500 bg-clip-text text-transparent">
        {texts.beginnerLabel}
      </p>
    </div>
  );
}
function SilverCard({ sessions, texts }: { sessions?: number; texts: StudentCardTexts }) {
  return (
    <div className="relative">
      <p className="absolute w-full top-10 text-lg text-center font-bold">
        {sessions ?? 0} {sessions === 1 ? texts.sessionSingular : texts.sessionPlural} {texts.completedSuffix}
      </p>
      <img src="/advanced.png" />
      <p className="absolute bottom-10 left-1/2 transform -translate-x-1/2 font-bold text-2xl md:text-4xl bg-gradient-to-b from-white to-gray-500 bg-clip-text text-transparent">
        {texts.advancedLabel}
      </p>
    </div>
  );
}
function GoldCard({ sessions, texts }: { sessions?: number; texts: StudentCardTexts }) {
  return (
    <div className="relative">
      <p className="absolute w-full top-10 text-lg text-center font-bold">
        {sessions ?? 0} {sessions === 1 ? texts.sessionSingular : texts.sessionPlural} {texts.completedSuffix}
      </p>
      <img src="/pro.png" />
      <p className="absolute bottom-10 left-1/2 transform -translate-x-1/2 font-bold text-2xl md:text-4xl bg-gradient-to-b from-white to-gray-500 bg-clip-text text-transparent">
        {texts.proLabel}
      </p>
    </div>
  );
}
export default function StudentCard({ texts }: { texts?: StudentCardTexts }) {
  const user = useAuthStore((s) => s.user);
  const userId = user?.uid || "";
  const { data, isLoading } = useStudentWeeklyEngagement(userId);
  const { t } = useTranslation();

  const defaults: StudentCardTexts = {
    sessionSingular: t("studentCard.sessionSingular", "Session"),
    sessionPlural: t("studentCard.sessionPlural", "Sessions"),
    completedSuffix: t("studentCard.completed", "completed"),
    beginnerLabel: t("studentCard.beginner", "Beginner"),
    advancedLabel: t("studentCard.advanced", "Advanced"),
    proLabel: t("studentCard.pro", "Pro"),
  };

  const merged = { ...defaults, ...(texts || {}) } as Required<StudentCardTexts>;

  if (isLoading) {
    return <DefaultCard sessions={0} texts={merged} />;
  }

  const getStudentCard = () => {
    const sessions = data?.[0]?.noOfStudentSession;
    switch (data?.[0]?.type) {
      case "beginner":
        return (
          <DefaultCard sessions={sessions} texts={merged} />
        );
      case "silver":
        return <SilverCard sessions={sessions} texts={merged} />;
      case "gold":
        return <GoldCard sessions={sessions} texts={merged} />;
      default:
        return <DefaultCard sessions={sessions} texts={merged} />;
    }
  };

  return <div className="">{getStudentCard()}</div>;
}

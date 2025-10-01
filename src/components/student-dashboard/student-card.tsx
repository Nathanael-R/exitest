import { useAuthStore } from "@/lib/authStore";
import { Button } from "@/components/ui/button";
import React from "react";
import { useTranslation } from "react-i18next";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { useStudentLevel } from "@/data/hooks/student-dashboard/useStudentLevel";
import { Progress } from "@/components/ui/progress";

type StudentCardTexts = {
  sessionSingular?: string;
  sessionPlural?: string;
  completedSuffix?: string;
  beginnerLabel?: string;
  advancedLabel?: string;
  proLabel?: string;
};

type Level = "beginner" | "silver" | "gold" | string;

export function StudentLevelCard({
  sessions,
  texts,
  level,
}: {
  sessions?: number;
  texts: StudentCardTexts;
  level?: Level;
}) {
  const imageSrc =
    level === "silver"
      ? "/advanced.png"
      : level === "gold"
      ? "/pro.png"
      : "/beginner.png";

  const label =
    level === "silver"
      ? texts.advancedLabel
      : level === "gold"
      ? texts.proLabel
      : texts.beginnerLabel;

  return (
    <div className="relative">
      <p className="absolute w-full top-10 text-lg text-center font-bold">
        {sessions ?? 0}{" "}
        {sessions === 1 ? texts.sessionSingular : texts.sessionPlural}{" "}
        {texts.completedSuffix}
      </p>
      <img src={imageSrc} alt={String(label)} />
      <p className="absolute bottom-10 left-1/2 transform -translate-x-1/2 font-bold text-2xl md:text-4xl bg-gradient-to-b from-white to-gray-500 bg-clip-text text-transparent">
        {label}
      </p>
    </div>
  );
}

function StudentCardDetails({
  level,
  sessions,
  texts,
}: {
  level?: Level;
  sessions?: number;
  texts: StudentCardTexts;
}) {
  const { t } = useTranslation();
  const perLevelRequired = 10;
  const count = sessions ?? 0;
  const levels = [
    { key: "beginner", label: texts.beginnerLabel },
    { key: "silver", label: texts.advancedLabel },
    { key: "gold", label: texts.proLabel },
  ];
  const startCall = () => (window.location.href = "/call/new");
  const progressForIndex = (index: number) => {
    const relative = count - index * perLevelRequired;
    const filled = Math.max(0, Math.min(perLevelRequired, relative));
    const pct = Math.round((filled / perLevelRequired) * 100);
    return { filled, pct };
  };

  return (
    <div className="p-6 text-white bg-black">
      <DialogHeader>
        <DialogTitle className="text-xl font-semibold">
          {t("card.title")}
        </DialogTitle>
      </DialogHeader>

      <div className="mb-4 flex items-center justify-center">
        <StudentLevelCard sessions={sessions} texts={texts} level={level} />
      </div>

      <div className="flex flex-col md:flex-row gap-4">
        {levels.map((l, i) => {
          const { filled, pct } = progressForIndex(i);
          return (
            <div key={String(l.key)} className="flex-1">
              <div className="flex items-center justify-between mb-2 text-sm text-white">
                <span>{l.label}</span>
                <span className="text-xs">
                  {filled}/{perLevelRequired}
                </span>
              </div>
              <Progress value={pct} className="bg-white/10" />
            </div>
          );
        })}
      </div>

      <div className="mt-6 flex justify-center">
        <Button
          className="bg-white text-black rounded-full px-6"
          onClick={startCall}
        >
          {t("card.session")}
        </Button>
      </div>
    </div>
  );
}

export function StudentCardComponent({ texts }: { texts?: StudentCardTexts }) {
  const user = useAuthStore((s) => s.user);
  const userId = user?.uid || "";
  const { data, isLoading } = useStudentLevel(userId);
  const { t } = useTranslation();

  const defaults: StudentCardTexts = {
    sessionSingular: t("studentCard.sessionSingular", "Session"),
    sessionPlural: t("studentCard.sessionPlural", "Sessions"),
    completedSuffix: t("studentCard.completed", "completed"),
    beginnerLabel: t("studentCard.beginner", "Beginner"),
    advancedLabel: t("studentCard.advanced", "Advanced"),
    proLabel: t("studentCard.pro", "Pro"),
  };

  const merged = {
    ...defaults,
    ...(texts || {}),
  } as Required<StudentCardTexts>;

  if (isLoading) {
    return <StudentLevelCard sessions={0} texts={merged} level="beginner" />;
  }

  const sessions = data?.count;
  const level = data?.level as Level | undefined;

  return (
    <div>
      <Dialog>
        <DialogTrigger asChild>
          <div className="cursor-pointer">
            <StudentLevelCard
              sessions={sessions}
              texts={merged}
              level={level}
            />
          </div>
        </DialogTrigger>
        <DialogContent className="max-w-4xl bg-black text-white">
          <StudentCardDetails
            level={level}
            sessions={sessions}
            texts={merged}
          />
        </DialogContent>
      </Dialog>
    </div>
  );
}

export default StudentCardComponent;

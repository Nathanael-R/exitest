import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Progress } from "@/components/ui/progress";
import { useStudentLevel } from "@/data/hooks/student-dashboard/useStudentLevel";
import { useAuthStore } from "@/lib/authStore";
import { useTranslation } from "react-i18next";

type StudentCardTexts = {
  sessionSingular?: string;
  sessionPlural?: string;
  completedSuffix?: string;
  beginnerLabel?: string;
  advancedLabel?: string;
  proLabel?: string;
};

type Level = "beginner" | "advanced" | "pro" | string;

export function StudentLevelCard({
  sessions,
  texts,
  level,
}: {
  sessions?: number;
  texts: StudentCardTexts;
  level?: Level;
}) {
  const { t } = useTranslation();

  const imageSrc =
    level === "advanced"
      ? "/advanced.png"
      : level === "pro"
      ? "/pro.png"
      : "/beginner.png";

  const label =
    level === "advanced"
      ? texts.advancedLabel
      : level === "pro"
      ? texts.proLabel
      : texts.beginnerLabel;

  return (
    <div className="relative w-full mx-auto max-w-sm rounded-lg overflow-hidden shadow-lg">
      <img
        src={imageSrc}
        className="w-full h-86 object-contain"
        alt={String(label)}
      />
      <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/30 to-transparent" />
      <div className="absolute top-15 md:top-10 left-0 right-0 flex items-center justify-center">
        <div className="text-white/80 text-center pt-2">
          {sessions ?? 0}{" "}
          {sessions === 1 ? texts.sessionSingular : texts.sessionPlural}{" "}
          {texts.completedSuffix}
        </div>
      </div>
      <div className="absolute left-0 right-0 bottom-4 p-4 flex items-center justify-center">
        <div className="flex flex-col items-center gap-3">
          <div className="font-bold text-lg md:text-2xl text-white text-center">
            {label}
          </div>
          <Button className="whitespace-nowrap">
            {t("student.moreInfo", "More info")}
          </Button>
        </div>
      </div>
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
    { key: "advanced", label: texts.advancedLabel },
    { key: "pro", label: texts.proLabel },
  ];
  const startCall = () => (window.location.href = "/call/new");
  const progressForIndex = (index: number) => {
    const relative = count - index * perLevelRequired;
    const filled = Math.max(0, Math.min(perLevelRequired, relative));
    const pct = Math.round((filled / perLevelRequired) * 100);
    return { filled, pct };
  };

  return (
    <div className="p-6 text-white h-full">
      <DialogHeader>
        <DialogTitle className="text-xl font-semibold">
          {t("card.title")}
        </DialogTitle>
      </DialogHeader>

      <StudentLevelCard sessions={sessions} texts={texts} level={level} />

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
  // const level = data?.level as Level | undefined;

  const getLevelFromCount = (
    count: number
  ): "beginner" | "advanced" | "pro" => {
    if (count >= 30) return "pro";
    if (count >= 10) return "advanced";
    return "beginner";
  };

  const level = getLevelFromCount(sessions ?? 0);

  return (
    <div>
      <Dialog>
        <DialogTrigger asChild>
          <div className="cursor-pointer h-full">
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

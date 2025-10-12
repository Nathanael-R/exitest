import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { useTopTopicsSessions } from "@/data/hooks/student-dashboard/useTopChallenges";
import { useAuthStore } from "@/lib/authStore";
import { useEffect, useMemo } from "react";
import { useTranslation } from "react-i18next";
import { useNavigate } from "react-router-dom";

function TopTopicsDialog() {
  const { t, i18n } = useTranslation();
  const user = useAuthStore((s) => s.user);
  const userId = user?.uid || "";
  const { data, isLoading, isError } = useTopTopicsSessions(userId);
  useEffect(() => {
    console.log("TopTopicsDialog data", data);
  }, [data]);
  const lang = i18n.language?.startsWith("es") ? "es" : "en";
  const sessions = useMemo(() => data ?? [], [data]);

  const getTopicTitle = (s: (typeof sessions)[number]) => {
    const t0 = s?.topics?.[0];
    if (!t0) return "";
    const name =
      (lang === "es" ? t0.topic_es : t0.topic_en) ||
      t0.topic_en ||
      t0.topic_es ||
      "";
    return name;
  };
  const navigate = useNavigate();
  return (
    <div>
      {isError ? (
        <div className="p-4 text-center text-red-300">
          {t("student.couldNotLoad", "Couldn't get data")}
        </div>
      ) : isLoading ? (
        <div className="p-6 text-center text-white/70">
          {t("common.loading", "Loading…")}
        </div>
      ) : sessions.length === 0 ? (
        <div className="p-4 text-center text-white/60">
          {t("student.noDataFound", "No data found")}
        </div>
      ) : (
        <div className="grid grid-cols-2 lg:grid-cols-3 gap-4">
          {sessions.map((session) => (
            <Card
              key={session.conversationId}
              className="bg-transparent text-white rounded-2xl flex flex-col h-full border border-white/10"
            >
              <CardHeader>
                <CardTitle className="text-white">
                  {getTopicTitle(session) ||
                    t("student.topics.untitled", "Untitled topic")}
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-3 flex-1">
                <div className="space-y-3">
                  <ul className="space-y-2">
                    {(session.topics || []).slice(0, 3).map((tp, idx) => (
                      <li key={idx} className="text-sm text-white/80">
                        <span>
                          {(lang === "es" ? tp.topic_es : tp.topic_en) ||
                            tp.topic_en ||
                            tp.topic_es ||
                            t("student.topics.untitled", "Untitled topic")}
                        </span>
                      </li>
                    ))}
                  </ul>
                </div>
              </CardContent>
              <CardFooter>
                <Button
                  variant="outline"
                  className="w-full rounded-full bg-transparent"
                  onClick={() =>
                    navigate(
                      `/student-dashboard/workflows/extended-truth-matrix/session/${session.conversationId}`
                    )
                  }
                >
                  {t("student.viewSession", "View Session")}
                </Button>
              </CardFooter>
            </Card>
          ))}
        </div>
      )}
    </div>
  );
}

export default TopTopicsDialog;

import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { ScrollArea } from "@/components/ui/scroll-area";
import { useTopTopicsSessions } from "@/data/hooks/student-dashboard/useTopChallenges";
import { useAuthStore } from "@/lib/authStore";
import { useEffect, useMemo } from "react";
import { useTranslation } from "react-i18next";
import { useNavigate } from "react-router-dom";

function TopTopicsDialog() {
  const { t } = useTranslation();
  const user = useAuthStore((s) => s.user);
  const userId = user?.uid || "";
  const { data, isLoading, isError } = useTopTopicsSessions(userId);
  useEffect(() => {
    console.log("TopTopicsDialog data", data);
  }, [data]);
  const sessions = useMemo(() => data ?? [], [data]);

  const getTopicTitle = (session: (typeof sessions)[number]) => {
    const baseTitle = session.topic?.trim();
    if (!session.topicKey) {
      return baseTitle || t("student.topics.untitled", "Untitled topic");
    }
    const translated = t(
      `student.topics.keys.${session.topicKey}`,
      baseTitle || session.topicKey
    );
    return translated || baseTitle || session.topicKey;
  };

  const formatFrequency = (value: number | undefined) => {
    if (typeof value !== "number") return null;
    return t("student.topics.frequency", "Frequency: {{count}}", {
      count: value,
    });
  };

  const formatDate = (isoString: string | undefined) => {
    if (!isoString) return null;
    const date = new Date(isoString);
    if (Number.isNaN(date.getTime())) return null;
    return date.toLocaleString(undefined, {
      year: "numeric",
      month: "short",
      day: "numeric",
      hour: "2-digit",
      minute: "2-digit",
    });
  };
  const navigate = useNavigate();
  return (
    <ScrollArea className="max-h-[60vh] pr-3">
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
          {sessions.map((session) => {
            const frequencyText = formatFrequency(session.Frequency);
            const dateText = formatDate(session.dateTime);
            return (
              <Card
                key={session.conversationId}
                className="bg-transparent text-white rounded-2xl flex flex-col h-full border border-white/10"
              >
                <CardHeader>
                  <CardTitle className="text-white">
                    {getTopicTitle(session)}
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-3 flex-1 text-sm text-white/80">
                  {session.topic && (
                    <p>
                      {t(
                        "student.topics.primaryLabel",
                        "Primary topic: {{topic}}",
                        {
                          topic: session.topic,
                        }
                      )}
                    </p>
                  )}
                  {frequencyText && <p>{frequencyText}</p>}
                  {dateText && (
                    <p>
                      {t("student.topics.date", "Date: {{value}}", {
                        value: dateText,
                      })}
                    </p>
                  )}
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
            );
          })}
        </div>
      )}
      </div>
    </ScrollArea>
  );
}

export default TopTopicsDialog;

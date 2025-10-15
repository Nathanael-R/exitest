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
import { useMemo } from "react";
import { useTranslation } from "react-i18next";
import { useNavigate } from "react-router-dom";

function TopTopicsDialog() {
  const { t } = useTranslation();
  const user = useAuthStore((s) => s.user);
  const userId = user?.uid || "";
  const { data, isLoading, isError } = useTopTopicsSessions(userId);
  const sessions = useMemo(() => data ?? [], [data]);
  const filteredSessions = useMemo(
    () =>
      sessions.filter((session) => {
        const frequency = Number(session?.Frequency ?? 0);
        return Number.isFinite(frequency) && frequency >= 2;
      }),
    [sessions]
  );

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
        <div className="p-4">
          <div className="grid grid-cols-2 lg:grid-cols-3 gap-4">
            {Array.from({ length: 2 }).map((_, i) => (
              <div
                key={i}
                className="bg-white/5 rounded-2xl p-4 h-40 flex flex-col justify-between animate-pulse"
              >
                <div className="h-6 bg-white/10 rounded w-3/4 mb-3" />
                <div className="space-y-2">
                  <div className="h-3 bg-white/6 rounded w-full" />
                  <div className="h-3 bg-white/6 rounded w-5/6" />
                </div>
                <div className="h-8 bg-white/10 rounded-full w-full mt-3" />
              </div>
            ))}
          </div>
        </div>
      ) : filteredSessions.length === 0 ? (
        <div className="p-4 text-center text-white/60">
          {t("student.noDataFound", "No data found")}
        </div>
      ) : (
        <div className="grid grid-cols-2 lg:grid-cols-3 gap-4">
          {filteredSessions.map((session) => {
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
                        "student.topTopics.topic",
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
                      {t("student.topTopics.date", "Date: {{value}}", {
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

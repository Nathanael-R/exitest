import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { useTopTopicsSessions } from "@/data/hooks/student-dashboard/useTopChallenges";
import { useAuthStore } from "@/lib/authStore";
import { BookOpenText, Clock } from "lucide-react";
import { useMemo } from "react";
import { useTranslation } from "react-i18next";
import { Button } from "../ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "../ui/card";
import TopTopicsDialog from "./top-topics/top-topics-dialog";

export default function TopicsComp() {
  const user = useAuthStore((s) => s.user);
  const userId = user?.uid || "";
  const { t } = useTranslation();
  const { data, isLoading, isError, error } = useTopTopicsSessions(userId);
  const sessions = useMemo(() => (Array.isArray(data) ? data : []), [data]);
  const filteredSessions = useMemo(
    () =>
      sessions.filter((session) => {
        const frequency = Number(session?.Frequency ?? 0);
        return Number.isFinite(frequency) && frequency >= 2;
      }),
    [sessions]
  );

  const lowFrequencyFallback = useMemo(() => {
    if (sessions.length !== 1) {
      return [];
    }
    const [singleSession] = sessions;
    const frequency = Number(singleSession?.Frequency ?? 0);
    if (Number.isFinite(frequency) && frequency < 2) {
      return [singleSession];
    }
    return [];
  }, [sessions]);

  const displaySessions = useMemo(() => {
    if (filteredSessions.length > 0) {
      return filteredSessions;
    }
    return lowFrequencyFallback;
  }, [filteredSessions, lowFrequencyFallback]);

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

  if (isError) {
    console.error("Error loading top topics sessions", error);
  }
  const startCall = () => (window.location.href = "/call/new?use_silent_observer=true");

  return (
    <Dialog>
      <DialogTrigger asChild>
        <div className="w-full">
          <Card className="border-white/20 bg-transparent backdrop-blur-xl cursor-pointer h-full">
            <CardHeader className="flex flex-col md:flex-row items-center justify-between">
              <CardTitle className="text-white font-orbitron text-lg">
                {t("student.topTopicsData.title", "Recent topics")}
              </CardTitle>
              <Button className="bg-white/10">
                {t("student.moreInfo", "More info")}
              </Button>
            </CardHeader>
            <CardContent className="text-white/80">
              {isLoading ? (
                <div className="flex items-center justify-center h-24">
                  <div className="animate-spin rounded-full h-6 w-6 border-b-2 border-green-400"></div>
                </div>
              ) : isError ? (
                <div className="text-sm text-red-400">Couldn't load topics</div>
              ) : displaySessions.length > 0 ? (
                <ul className="space-y-3">
                  {displaySessions.map((session) => (
                    <li
                      key={`${session.topicKey}-${
                        session.conversationId.join("-") || "no-session"
                      }`}
                      className="bg-white/5 capitalize rounded-md p-3 border border-white/10"
                    >
                      <div className="flex items-center gap-2">
                        <div className="bg-blue-400/10 p-3">
                          <Clock className="text-white/70 w-4 h-4" />
                        </div>
                        <p className="text-sm leading-snug">
                          {getTopicTitle(session)}
                        </p>
                      </div>
                    </li>
                  ))}
                </ul>
              ) : (
                <div className="text-sm text-white/60">
                  {t("student.topics.empty", "No recent topics yet")}
                </div>
              )}
            </CardContent>
          </Card>
        </div>
      </DialogTrigger>
      <DialogContent className="max-w-4xl bg-white/5 backdrop-blur-md border border-white/20 text-white">
        <DialogHeader>
          <DialogTitle className="text-white text-lg">
            {" "}
            {t("student.topTopicsData.title", "Recent topics")}
          </DialogTitle>
        </DialogHeader>
        {isLoading ? (
          <div className="p-6 text-center">
            <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-green-400 mx-auto" />
          </div>
        ) : isError ? (
          <div className="p-6 text-center text-red-400">
            Failed to load topics
          </div>
        ) : (
          <TopTopicsDialog />
        )}
        <div className="space-y-5">
          <div className="space-y-3">
            <div className="flex items-center gap-3">
              <BookOpenText size={15} />
              <p className="text-sm">{t("common.insight", "Insight")}</p>
            </div>
            <div className="flex gap-6 pl-2">
              <div className="bg-gray-600 min-h-8 w-[1px]" />
              <p className="text-xs text-gray-300 leading-4">
                {t("student.topTopicsSummary")}
              </p>
            </div>
          </div>
          <div className="flex justify-between">
            <DialogClose asChild>
              <Button
                variant="outline"
                className="bg-transparent rounded-full text-white"
              >
                {t("student.close", "Close")}
              </Button>
            </DialogClose>
            <Button
              className="rounded-full bg-white text-black"
              onClick={() => startCall()}
            >
              {t("student.startSession", "Start Session")}
            </Button>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}

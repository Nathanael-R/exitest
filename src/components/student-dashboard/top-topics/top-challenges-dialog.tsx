import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { ScrollArea } from "@/components/ui/scroll-area";
import { useTopChallengesSessions } from "@/data/hooks/student-dashboard/useTopChallenges";
import { useSessions, type Session } from "@/hooks/useSessions";
import { useAuthStore } from "@/lib/authStore";
import { useMemo } from "react";
import { useTranslation } from "react-i18next";
import { useNavigate } from "react-router-dom";
import { format, parseISO } from "date-fns";

function TopChallengesDialog() {
  const { t } = useTranslation();
  const user = useAuthStore((s) => s.user);
  const userId = user?.uid || "";
  const { data } = useTopChallengesSessions(userId);
  const {
    data: sessionLibrary,
    isLoading: sessionsLoading,
  } = useSessions();
  const sessionsById = useMemo(() => {
    if (!sessionLibrary) {
      return new Map<string, Session>();
    }
    return new Map(sessionLibrary.map((sessionItem) => [sessionItem.id, sessionItem]));
  }, [sessionLibrary]);
  const sessions = useMemo(() => (Array.isArray(data) ? data : []), [data]);
  const navigate = useNavigate();
  const getChallengeTitle = (s: (typeof sessions)[number]) => {
    return s?.challenge || s?.challengeKey || "";
  };
  const getSuggestion = (s: (typeof sessions)[number]) => {
    return s?.suggestion.substring(0, 200) + "..." || t("common.noData", "No data");
  };
  const buildSessionDateInfo = (session: Session) => {
    if (!session.date) {
      return {
        label: t("student.topTopics.sessionWithoutDate", "Session"),
        date: null,
        time: session.time ?? null,
      };
    }
    const isoCandidate = `${session.date}${session.time ? `T${session.time}:00` : "T00:00:00"}`;
    const parsed = parseISO(isoCandidate);
    if (Number.isNaN(parsed.getTime())) {
      return {
        label: t("student.topTopics.sessionWithoutDate", "Session"),
        date: session.date,
        time: session.time ?? null,
      };
    }
    return {
      label: format(parsed, "PPP p"),
      date: format(parsed, "PPP"),
      time: format(parsed, "p"),
    };
  };
  return (
    <ScrollArea className="max-h-[60vh] pr-3">
      <div className="grid sm:grid-cols-2 gap-4">
        {!data || sessions.length === 0
          ? Array.from({ length: 2 }).map((_, i) => (
              <Card
                key={`skeleton-${i}`}
                className="bg-transparent text-white rounded-2xl flex flex-col h-full animate-pulse"
              >
                <CardHeader>
                  <CardTitle className="text-white bg-white/10 rounded w-3/4 h-5" />
                </CardHeader>
                <CardContent className="space-y-3 flex-1">
                  <div className="h-4 bg-white/6 rounded w-full" />
                  <div className="h-3 bg-white/6 rounded w-5/6" />
                  <div className="h-3 bg-white/6 rounded w-2/3 mt-auto" />
                </CardContent>
                <CardFooter>
                  <div className="h-8 bg-white/10 rounded-full w-full" />
                </CardFooter>
              </Card>
            ))
          : sessions?.map((session) => {
              const conversationIds = Array.isArray(session.conversationId)
                ? session.conversationId
                : session.conversationId
                  ? [session.conversationId]
                  : [];
              const resolvedSessions = conversationIds.map((conversationId) => ({
                conversationId,
                sessionDetails: sessionsById.get(conversationId) ?? null,
              }));
              const hasSessionLinks = conversationIds.length > 0;
              const cardKeyBase = session.challengeKey || session.challenge || "challenge";
              const cardKey = `${cardKeyBase}-${conversationIds.join("-") || "no-session"}`;
              return (
                <Card
                  key={cardKey}
                  className="bg-transparent text-white rounded-2xl flex flex-col h-full border border-white/10"
                >
                <CardHeader>
                  <CardTitle className="text-white">
                    {getChallengeTitle(session)}
                  </CardTitle>
                </CardHeader>
                <CardContent className="flex-1 space-y-4 text-sm text-white/80">
                  <div>
                    <p className="uppercase tracking-wide text-xs text-white/60">
                      {t("student.topChallengesData.suggestion", "Suggestion")}
                    </p>
                    <p className="mt-2 text-gray-300">
                      {getSuggestion(session)}
                    </p>
                  </div>
                  <div className="border-t border-white/10 pt-4 space-y-3">
                    {resolvedSessions.length > 0 ? (
                      <p className="text-white/70">
                        {t(
                          "student.topChallenges.mentioned",
                          "Sessions this topic was mentioned"
                        )}
                      </p>
                    ) : null}
                    {!hasSessionLinks ? (
                      <p className="text-white/70">
                        {t(
                          "student.topTopics.noLinkedSessions",
                          "No linked sessions available"
                        )}
                      </p>
                    ) : sessionsLoading ? (
                      <div className="text-white/70">
                        {t(
                          "student.topTopics.loadingSessions",
                          "Loading linked sessions…"
                        )}
                      </div>
                    ) : (
                      <Accordion
                        type="single"
                        collapsible
                        className="w-full overflow-hidden rounded-xl border border-white/10"
                      >
                        {resolvedSessions.map(({ conversationId, sessionDetails }) => {
                          const sessionInfo = sessionDetails
                            ? buildSessionDateInfo(sessionDetails)
                            : null;
                          const sessionLabel = sessionInfo
                            ? t(
                                "student.topTopics.sessionAt",
                                "{{dateTime}}",
                                {
                                  dateTime: sessionInfo.label,
                                }
                              )
                            : t(
                                "student.topTopics.sessionFallback",
                                "Session {{conversationId}}",
                                { conversationId }
                              );
                          return (
                            <AccordionItem
                              key={conversationId}
                              value={`${session.challengeKey || session.challenge}-${conversationId}`}
                              className="border-white/10 first:rounded-t-xl last:rounded-b-xl [&[data-state=open]]:bg-white/5"
                            >
                              <AccordionTrigger className="px-4 text-left text-white">
                                {sessionLabel}
                              </AccordionTrigger>
                              <AccordionContent className="space-y-3 px-4 pb-4 text-white/80">
                                {sessionDetails ? (
                                  <>
                                    <div className="space-y-1 text-sm">
                                      {/* {sessionInfo?.date && (
                                        <p>
                                          <span className="text-white">
                                            {t("student.topTopics.sessionDate", "Date:")}
                                          </span>{" "}
                                          {sessionInfo.date}
                                        </p>
                                      )}
                                      {sessionInfo?.time && (
                                        <p>
                                          <span className="text-white">
                                            {t("student.topTopics.sessionTime", "Time:")}
                                          </span>{" "}
                                          {sessionInfo.time}
                                        </p>
                                      )} */}
                                      {sessionDetails.summary && (
                                        <p>
                                          <span className="text-white">
                                            {t(
                                              "student.topTopics.summary",
                                              "Summary:"
                                            )}:{" "}
                                          </span>{" "}
                                          {sessionDetails.summary}
                                        </p>
                                      )}
                                    </div>
                                    <div className="flex flex-col gap-2">
                                      <Button
                                        variant="outline"
                                        className="w-full rounded-full bg-transparent border-white/30 text-white hover:bg-white/10 hover:text-white/80"
                                        onClick={() =>
                                          navigate(
                                            `/student-dashboard/workflows/conversation-analysis/session/${conversationId}?sections=2.3,2.4,2.2,2.5`
                                          )
                                        }
                                      >
                                        {t(
                                          "student.topTopics.conversationAnalysis",
                                          "View Conversation Analysis"
                                        )}
                                      </Button>
                                      <Button
                                        variant="outline"
                                        className="w-full rounded-full bg-transparent border-white/30 text-white hover:bg-white/10 hover:text-white/80"
                                        onClick={() =>
                                          navigate(
                                            `/student-dashboard/workflows/therapy-and-coaching/session/${conversationId}?sections=7.1,7.2,7.3,7.4.2,7.5`
                                          )
                                        }
                                      >
                                        {t(
                                          "student.topTopics.emotionalAnalysis",
                                          "View Emotional Analysis"
                                        )}
                                      </Button>
                                      <Button
                                        variant="outline"
                                        className="w-full rounded-full bg-transparent border-white/30 text-white hover:bg-white/10 hover:text-white/80"
                                        onClick={() =>
                                          navigate(
                                            `/student-dashboard/workflows/extended-truth-matrix/session/${conversationId}`
                                          )
                                        }
                                      >
                                        {t(
                                          "student.viewExtendedTruthMatrix",
                                          "View Extended Truth Matrix"
                                        )}
                                      </Button>
                                    </div>
                                  </>
                                ) : (
                                  <div className="text-white/70 text-sm">
                                    {t(
                                      "student.topTopics.sessionUnavailable",
                                      "Session data is not available yet"
                                    )}
                                  </div>
                                )}
                              </AccordionContent>
                            </AccordionItem>
                          );
                        })}
                      </Accordion>
                    )}
                  </div>
                </CardContent>
              </Card>
            );
            })}
      </div>
    </ScrollArea>
  );
}

export default TopChallengesDialog;

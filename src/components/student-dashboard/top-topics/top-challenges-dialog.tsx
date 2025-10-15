import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { ScrollArea } from "@/components/ui/scroll-area";
import { useTopChallengesSessions } from "@/data/hooks/student-dashboard/useTopChallenges";
import { useAuthStore } from "@/lib/authStore";
import { useMemo } from "react";
import { useTranslation } from "react-i18next";
import { useNavigate } from "react-router-dom";

function TopChallengesDialog() {
  const { t } = useTranslation();
  const user = useAuthStore((s) => s.user);
  const userId = user?.uid || "";
  const { data } = useTopChallengesSessions(userId);
  const sessions = useMemo(() => data ?? [], [data]);
  const navigate = useNavigate();
  const getChallengeTitle = (s: (typeof sessions)[number]) => {
    // new API uses `challenge` directly
    return s?.challenge || s?.challengeKey || "";
  };
  const getSuggestion = (s: (typeof sessions)[number]) => {
    return s?.suggestion || t("common.noData", "No data");
  };
  return (
    <ScrollArea className="max-h-[60vh] pr-3">
      <div className="grid grid-cols-2 lg:grid-cols-3 gap-4">
        {/* If data is not yet available, show skeleton placeholders */}
        {!data || sessions.length === 0 ? (
          Array.from({ length: 2 }).map((_, i) => (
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
        ) : (
          sessions?.map((session) => (
            <Card
              key={session.conversationId}
              className="bg-transparent text-white rounded-2xl flex flex-col h-full"
            >
              <CardHeader>
                <CardTitle className="text-white">
                  {getChallengeTitle(session)}
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-3 flex-1">
                <p>{t("student.challenges.suggestionLabel", "Suggestion")}</p>
                <p className="text-sm text-gray-300">{getSuggestion(session)}</p>
                {/* {session.dateTime && (
                  <p className="text-xs text-gray-400 mt-2">
                    {new Date(session.dateTime).toLocaleString()}
                  </p>
                )} */}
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
          ))
        )}
      </div>
    </ScrollArea>
  );
}

export default TopChallengesDialog;

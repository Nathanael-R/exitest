import {
  Dialog,
  DialogContent,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { useTopChallenges } from "@/data/hooks/student-dashboard/useTopChallenges";
import { useAuthStore } from "@/lib/authStore";
import type { fetchStudentsTopChallengesResponse } from "@/types/data/student";
import { Clock, Heart } from "lucide-react";
import { useTranslation } from "react-i18next";
import { Button } from "../ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "../ui/card";

export default function Challenges() {
  const user = useAuthStore((s) => s.user);
  const userId = user?.uid || "";
  const { t } = useTranslation();
  const { data, isLoading, isFetching, isError } = useTopChallenges(userId);
  const first = (Array.isArray(data) ? data[0] : undefined) as
    | fetchStudentsTopChallengesResponse
    | undefined;
  const challenges: fetchStudentsTopChallengesResponse["output"]["topChallenges"] =
    first?.output?.topChallenges ?? [];
  const topics: fetchStudentsTopChallengesResponse["output"]["topTopics"] =
    first?.output?.topTopics ?? [];
  const Body = () => (
    <CardContent className="text-white/80 space-y-4">
      {isError ? (
        <div className="p-4 text-center">
          <div className="text-sm text-red-400 p-3 bg-red-900/20 rounded-lg">
            {t("student.couldNotLoad", "Couldn't get data")}
          </div>
        </div>
      ) : isLoading || isFetching ? (
        <div className="flex items-center justify-center h-24">
          <div className="animate-spin rounded-full h-6 w-6 border-b-2 border-green-400"></div>
        </div>
      ) : challenges.length === 0 && topics.length === 0 ? (
        <div className="p-4 text-center text-gray-400">
          {t("student.noDataFound")}
        </div>
      ) : (
        <div className="grid gap-6 lg:grid-cols-2">
          <div>
            <h3 className="text-white/90 font-medium mb-2">
              {t("student.topChallengesData.title")}
            </h3>
            <ul className="space-y-3">
              {challenges.slice(0, 3).map((c, idx) => (
                <li
                  key={idx}
                  className="bg-white/5 rounded-md p-3 border border-white/10"
                >
                  <p className="text-sm leading-snug">{c.challenge}</p>
                  <p className="text-xs text-white/60 mt-1">
                    {t("student.topChallengesData.subtitle")}: {c.occurrence}
                  </p>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <div className="">
              <h3 className="text-white/90 font-medium mb-2">
                {t("student.topTopicsData.title")}
              </h3>
            </div>
            <ul className="space-y-3">
              {topics.slice(0, 3).map((tpc, idx) => (
                <li
                  key={idx}
                  className="bg-white/5 rounded-md p-3 border border-white/10"
                >
                  <p className="text-sm leading-snug">{tpc.topic}</p>
                  <p className="text-xs text-white/60 mt-1">
                    {t("student.topTopicsData.subtitle")}: {tpc.frequency}
                  </p>
                </li>
              ))}
            </ul>
          </div>
        </div>
      )}
    </CardContent>
  );

  return (
    <Dialog>
      <DialogTrigger asChild>
        <div className="grid grid-cols-1 gap-3 lg:grid-cols-2">
          <Card className="border-white/20 bg-transparent backdrop-blur-xl cursor-pointer">
            <CardHeader className="flex items-center justify-between">
              <CardTitle className="text-white font-orbitron text-lg">
                {t("student.topTopicsData.title", "Recent topics")}
              </CardTitle>
              <Button className="bg-white/10">
                View more
              </Button>
            </CardHeader>
            <CardContent className="text-white/80">
              <ul className="space-y-3">
                {topics.slice(0, 3).map((tpc, idx) => (
                  <li
                    key={idx}
                    className="bg-white/5 capitalize rounded-md p-3 border border-white/10"
                  >
                    <div className="flex items-center gap-2">
                      <div className="bg-blue-400/10 p-3">
                        <Clock className="text-white/70" />
                      </div>
                      <p className="text-sm leading-snug">{tpc.topic}</p>
                    </div>
                  </li>
                ))}
              </ul>
            </CardContent>
          </Card>
          <Card className="border-white/20 bg-transparent backdrop-blur-xl cursor-pointer">
            <CardHeader className="flex items-center justify-between">
              <CardTitle className="text-white font-orbitron text-lg">
                {t("student.topChallenges")}
              </CardTitle>
              <Button className="bg-white/10">View more</Button>
            </CardHeader>
            <CardContent className="text-white/80">
              <ul className="space-y-3">
                {challenges.slice(0, 3).map((c, idx) => (
                  <li
                    key={idx}
                    className="bg-white/5 rounded-md p-3 capitalize border border-white/10"
                  >
                    <div className="flex items-center gap-2">
                      <div className="bg-white/20 p-3">
                        <Heart className="w-4 h-4 text-white/70" />
                      </div>
                      <p className="text-sm leading-snug">{c.challenge}</p>
                    </div>
                  </li>
                ))}
              </ul>
            </CardContent>
          </Card>
        </div>
      </DialogTrigger>
      <DialogContent className="max-w-2xl bg-white/5 backdrop-blur-md border border-white/20 text-white">
        <DialogHeader>
          <DialogTitle className="text-white text-lg">
            {t("student.topChallenges")}
          </DialogTitle>
        </DialogHeader>
        <Body />
        <DialogFooter className="mt-3 text-sm text-white/80">
          {t("student.topChallengesSummary")}
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}

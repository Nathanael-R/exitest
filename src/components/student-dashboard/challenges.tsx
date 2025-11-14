import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import {
  useTopChallengesSessions
} from "@/data/hooks/student-dashboard/useTopChallenges";
import { useAuthStore } from "@/lib/authStore";
import { BookOpenText, Heart } from "lucide-react";
import { useMemo } from "react";
import { useTranslation } from "react-i18next";
import { Button } from "../ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "../ui/card";
import TopTopicsDialog from "./top-topics/top-challenges-dialog";

export default function Challenges() {
  const user = useAuthStore((s) => s.user);
  const userId = user?.uid || "";
  const { t } = useTranslation();
  const { data, isLoading, isError } = useTopChallengesSessions(userId);
  const sessions = useMemo(() => Array.isArray(data) ? data : [], [data]);

  const getChallengeTitle = (s: (typeof sessions)[number]) => {
    return s?.challenge || s?.challengeKey || "";
  };
  const startCall = () => (window.location.href = "/call/new?use_silent_observer=true");

  return (
    <Dialog>
      <DialogTrigger asChild>
        <div className="w-full">
          <Card className="border-white/20 bg-transparent backdrop-blur-xl cursor-pointer h-full">
            <CardHeader className="flex flex-col md:flex-row items-center justify-between">
              <CardTitle className="text-white font-orbitron text-lg">
                {t("student.topChallenges.title")}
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
                <div className="text-sm text-red-400">
                  Couldn't load challenges
                </div>
              ) : (
                <ul className="space-y-3">
                  {sessions.slice(0, 3).map((session) => (
                    <li
                      key={session.conversationId}
                      className="bg-white/5 rounded-md p-3 capitalize border border-white/10"
                    >
                      <div className="flex items-center gap-2">
                        <div className="bg-white/20 p-3">
                          <Heart className="w-4 h-4 text-white/70" />
                        </div>
                        <p className="text-sm leading-snug">{getChallengeTitle(session)}</p>
                      </div>
                    </li>
                  ))}
                </ul>
              )}
            </CardContent>
          </Card>
        </div>
      </DialogTrigger>
      <DialogContent className="max-w-4xl bg-white/5 backdrop-blur-md border border-white/20 text-white">
        <DialogHeader>
          <DialogTitle className="text-white text-lg">
            {t("student.topChallenges.title")}
          </DialogTitle>
        </DialogHeader>
        {isLoading ? (
          <div className="p-6 text-center">
            <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-green-400 mx-auto" />
          </div>
        ) : isError ? (
          <div className="p-6 text-center text-red-400">
            Failed to load challenges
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
                {t("student.topChallengesSummary")}
              </p>
            </div>
          </div>
          <div className="flex justify-between">
            <DialogClose asChild>
              <Button
                variant="outline"
                className="bg-transparent rounded-full text-white"
              >
                {t("student.close")}
              </Button>
            </DialogClose>
            <Button
              className="rounded-full bg-white text-black"
              onClick={() => startCall()}
            >
              {t("student.startSession")}
            </Button>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}

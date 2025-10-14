import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { useTopChallenges } from "@/data/hooks/student-dashboard/useTopChallenges";
import { useAuthStore } from "@/lib/authStore";
import type { fetchStudentsTopChallengesResponse } from "@/types/data/student";
import { BookOpenText, Clock } from "lucide-react";
import { useTranslation } from "react-i18next";
import { Button } from "../ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "../ui/card";
import TopTopicsDialog from "./top-topics/top-topics-dialog";

export default function TopicsComp() {
  const user = useAuthStore((s) => s.user);
  const userId = user?.uid || "";
  const { t } = useTranslation();
  const query = useTopChallenges(userId);
  const data = query.data;
  const first = (Array.isArray(data) ? data[0] : undefined) as
    | fetchStudentsTopChallengesResponse
    | undefined;
  const topics: fetchStudentsTopChallengesResponse["output"]["topTopics"] =
    first?.output?.topTopics ?? [];
  const startCall = () => (window.location.href = "/call/new");
  // const Body = () => (
  //   <CardContent className="text-white/80 space-y-4">
  //     {isError ? (
  //       <div className="p-4 text-center">
  //         <div className="text-sm text-red-400 p-3 bg-red-900/20 rounded-lg">
  //           {t("student.couldNotLoad", "Couldn't get data")}
  //         </div>
  //       </div>
  //     ) : isLoading || isFetching ? (
  //       <div className="flex items-center justify-center h-24">
  //         <div className="animate-spin rounded-full h-6 w-6 border-b-2 border-green-400"></div>
  //       </div>
  //     ) : challenges.length === 0 && topics.length === 0 ? (
  //       <div className="p-4 text-center text-gray-400">
  //         {t("student.noDataFound")}
  //       </div>
  //     ) : (
  //       <div className="grid gap-6 lg:grid-cols-2">
  //         <div>
  //           <h3 className="text-white/90 font-medium mb-2">
  //             {t("student.topChallengesData.title")}
  //           </h3>
  //           <ul className="space-y-3">
  //             {challenges.slice(0, 3).map((c, idx) => (
  //               <li
  //                 key={idx}
  //                 className="bg-white/5 rounded-md p-3 border border-white/10"
  //               >
  //                 <p className="text-sm leading-snug">{c.challenge}</p>
  //                 <p className="text-xs text-white/60 mt-1">
  //                   {t("student.topChallengesData.subtitle")}: {c.occurrence}
  //                 </p>
  //               </li>
  //             ))}
  //           </ul>
  //         </div>
  //         <div>
  //           <div className="">
  //             <h3 className="text-white/90 font-medium mb-2">
  //               {t("student.topTopicsData.title")}
  //             </h3>
  //           </div>
  //           <ul className="space-y-3">
  //             {topics.slice(0, 3).map((tpc, idx) => (
  //               <li
  //                 key={idx}
  //                 className="bg-white/5 rounded-md p-3 border border-white/10"
  //               >
  //                 <p className="text-sm leading-snug">{tpc.topic}</p>
  //                 <p className="text-xs text-white/60 mt-1">
  //                   {t("student.topTopicsData.subtitle")}: {tpc.frequency}
  //                 </p>
  //               </li>
  //             ))}
  //           </ul>
  //         </div>
  //       </div>
  //     )}
  //   </CardContent>
  // );

  return (
    <Dialog>
      <DialogTrigger asChild>
        <div className="w-full">
          <Card className="border-white/20 bg-transparent backdrop-blur-xl cursor-pointer h-full">
            <CardHeader className="flex items-center justify-between">
              <CardTitle className="text-white font-orbitron text-lg">
                {t("student.topTopicsData.title", "Recent topics")}
              </CardTitle>
              <Button className="bg-white/10">
                {t("student.moreInfo", "More info")}
              </Button>
            </CardHeader>
            <CardContent className="text-white/80">
              {query.isLoading || query.isFetching ? (
                <div className="flex items-center justify-center h-24">
                  <div className="animate-spin rounded-full h-6 w-6 border-b-2 border-green-400"></div>
                </div>
              ) : query.isError ? (
                <div className="text-sm text-red-400">Couldn't load topics</div>
              ) : (
                <ul className="space-y-3">
                  {topics.slice(0, 3).map((tpc, idx) => (
                    <li
                      key={idx}
                      className="bg-white/5 capitalize rounded-md p-3 border border-white/10"
                    >
                      <div className="flex items-center gap-2">
                        <div className="bg-blue-400/10 p-3">
                          <Clock className="text-white/70 w-4 h-4" />
                        </div>
                        <p className="text-sm leading-snug">{tpc.topic}</p>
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
          <DialogTitle className="text-white text-lg">Top topics</DialogTitle>
        </DialogHeader>
        {query.isLoading || query.isFetching ? (
          <div className="p-6 text-center">
            <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-green-400 mx-auto" />
          </div>
        ) : query.isError ? (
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
              <p className="text-sm">Insight</p>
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

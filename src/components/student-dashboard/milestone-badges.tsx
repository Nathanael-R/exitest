import React from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import {
  Dialog,
  DialogContent,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { useTranslation } from "react-i18next";
import { useMilestones } from "@/data/hooks/student-dashboard/useMilestones";
import { useAuthStore } from "@/lib/authStore";
import { Button } from "../ui/button";
import GlowingBadge from "./glow-badge";

export default function MilestoneBadges() {
  const user = useAuthStore((s) => s.user);
  const userId = user?.uid || "";
  const { t } = useTranslation();
  const {
    data: milestones,
    isLoading,
    isFetching,
    isError,
  } = useMilestones(userId);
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
      ) : !Array.isArray(milestones) || milestones?.length === 0 ? (
        <div className="p-4 text-center text-gray-400">
          {t("student.noDataFound")}
        </div>
      ) : (
        <div className="space-y-3 flex flex-col items-center justify-center">
          <Button className="bg-white/5 border border-white/20">{t("student.moreInfo", "More info")}</Button>
          <GlowingBadge badge={milestones?.[0]?.badge}/>
        </div>
      )}
    </CardContent>
  );

  return (
    <Dialog>
      <DialogTrigger asChild>
        <Card className="border-white/10 bg-transparent backdrop-blur-xl cursor-pointer md:max-w-md h-full">
          <CardHeader>
            <CardTitle className="text-white text-center font-orbitron text-lg">
              {t("student.milestoneBadges")}
            </CardTitle>
          </CardHeader>
          <Body />
        </Card>
      </DialogTrigger>
      <DialogContent className="max-w-2xl bg-white/5 backdrop-blur-md border border-white/20">
        <DialogHeader>
          <DialogTitle className="text-white text-lg">
            {t("student.milestoneBadges")}
          </DialogTitle>
        </DialogHeader>
        <div className="space-y-3 flex flex-col items-center justify-center">
          <GlowingBadge badge={milestones?.[0]?.badge}/>
          <p className="text-white">{milestones?.[0]?.desc}</p>
        </div>
        <DialogFooter className="mt-3 text-sm text-white/80">
          {t("student.milestonesSummary")}
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}

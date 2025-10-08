import {
  Dialog,
  DialogContent,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { useTranslation } from "react-i18next";
import { Card } from "../ui/card";
import Challenges from "./challenges";



export default function StudentProgressEngagement() {

const { t } = useTranslation();
  return (
    <div className="mt-5 w-full">
      <Challenges />
      <div className="mt-5 grid grid-cols-1 gap-4 lg:grid-cols-3">
        <Dialog>
          <DialogTrigger asChild>
            <Card className="bg-transparent border-white/10 backdrop-blur-xl lg:col-span-2 cursor-pointer">
            </Card>
          </DialogTrigger>
          <DialogContent className="max-w-2xl bg-white/5 backdrop-blur-md border border-white/20">
            <DialogHeader>
              <DialogTitle className="text-white text-lg">
                {t("student.averageEmotionsTitle", "Top Emotions")}
              </DialogTitle>
            </DialogHeader>
            <DialogFooter className="mt-3 text-sm text-white/80">
              {t("student.averageEmotionsSummary")}
            </DialogFooter>
          </DialogContent>
        </Dialog>

        {/* <Dialog>
          <DialogTrigger asChild>
            <Card className="bg-transparent border-white/10 backdrop-blur-xl pb-0 gap-0 cursor-pointer">
              <CardHeader className="text-center">
                <CardTitle className="text-white text-2xl font-medium font-orbitron">
                  {t("admin.weeklyEngagement")}
                </CardTitle>
              </CardHeader>
              <CardContent className="">
              </CardContent>
            </Card>
          </DialogTrigger>
          <DialogContent className="max-w-2xl bg-white/5 backdrop-blur-md border border-white/20 text-white">
            <DialogHeader>
              <DialogTitle className="text-white text-lg">
                {t("admin.weeklyEngagement")}
              </DialogTitle>
            </DialogHeader>
            <StudentWeeklyEngagement />
            <DialogFooter className="mt-3 text-sm text-white/80">
              {avgEmotions?.[0]?.summary ??
                t("student.weeklyEngagementSummary")}
            </DialogFooter>
          </DialogContent>
        </Dialog> */}
      </div>
    </div>
  );
}

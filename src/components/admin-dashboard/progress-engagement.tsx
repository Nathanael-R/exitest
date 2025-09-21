import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "../ui/card";
import ProgressDistribution from "./progress-distribution";
import ProposalComp from "./proposal";
import { WeeklyEngagement } from "./weekly-engagement";
import { useTranslation } from "react-i18next";


export default function ProgressEngagement() {
  const { t } = useTranslation();
  return (
    <div className="mt-5 grid grid-cols-1 gap-4 lg:grid-cols-4">
      <ProgressDistribution />
      <ProposalComp />
      <Card className="bg-transparent border-white/10 backdrop-blur-xl">
        <CardHeader className="text-center">
          <CardTitle className="text-white text-2xl font-medium font-orbitron">
            {t("admin.weeklyEngagement")}
          </CardTitle>
          <CardDescription>{t("admin.studentActivityWeek")}</CardDescription>
        </CardHeader>
        <CardContent className="">
          <WeeklyEngagement />
        </CardContent>
      </Card>
    </div>
  );
}

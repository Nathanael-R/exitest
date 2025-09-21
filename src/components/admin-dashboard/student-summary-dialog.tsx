import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogTrigger } from "@/components/ui/dialog";
import { ArrowRight, BookOpenText } from "lucide-react";
import { Link } from "react-router-dom";
import { useTranslation } from "react-i18next";

type Props = {
  name: string;
  triggerClassName?: string;
};

export default function StudentSummaryDialog({
  name,
  triggerClassName,
}: Props) {
  const { t } = useTranslation();
  return (
    <Dialog>
      <DialogTrigger asChild>
        <button
          type="button"
          aria-label={`View ${name}`}
          className={triggerClassName ?? ""}
        >
          <ArrowRight className="w-5 h-5" />
        </button>
      </DialogTrigger>
      <DialogContent className="max-w-3xl bg-black/90 text-white border-white/20 rounded-3xl p-5 md:p-7">
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-xl md:text-2xl font-semibold font-orbitron">
            {name} - {t("admin.viewDetails")}
          </h2>
        </div>
        <div className="flex gap-3">
          <div className="space-y-3 flex flex-col items-center">
            <BookOpenText className="w-5 h-5 text-white" />
            <div className="bg-white/50 flex-grow w-[1px]" />
          </div>
          <div className="">
            <p className="font-semibold">Key Insights</p>
            <div className="mt-3 space-y-4">
              <div>
                <p className="font-semibold text-sm">Emotional Journey:</p>
                <p className="text-white/85 text-sm">
                  {name.split(" ")[0]}’s confidence shows fluctuations across
                  sessions — steady in the first two, dipping mid-way, then a
                  spike in session 4 before stabilizing again.
                </p>
              </div>
              <div>
                <p className="font-semibold text-sm">Skill Distributions:</p>
                <ul className="list-disc pl-5 space-y-1 text-white/85 text-sm">
                  <li>
                    Confidence: Mixed, with frequent mid-level confidence
                    ranges.
                  </li>
                  <li>
                    Focus: Tends to oscillate between high and medium, with
                    occasional lapses.
                  </li>
                  <li>
                    Negotiation: Moderate performance overall, trending upward.
                  </li>
                </ul>
              </div>
              <div>
                <p className="font-semibold text-sm">Core Metrics (Current Averages):</p>
                <ul className="list-disc pl-5 space-y-1 text-white/85 text-sm">
                  <li>Confidence: 65% (status: Uncertain)</li>
                  <li>Focus: 65% (status: Distracted)</li>
                  <li>Negotiation Skill: 65% (+3% improvement)</li>
                </ul>
              </div>
              <div>
                <p className="font-semibold text-sm">{t("admin.weeklyEngagement")}</p>
                <p className="text-white/85 text-sm">
                  {name.split(" ")[0]} completed 4 sessions this week,
                  maintaining consistent practice. Engagement is steady, showing
                  no drop-off trend.
                </p>
              </div>
            </div>
          </div>
        </div>
        <div className="flex gap-3 justify-end">
          <Button
            asChild
            className="rounded-full text-white hover:bg-white/90 bg-black border"
          >
            <Link to="/admin-dashboard/workflows">{t("admin.viewSessions")}</Link>
          </Button>
          <Button
            asChild
            variant="outline"
            className="rounded-full hover:bg-white/10 text-black"
          >
            <Link to="/admin-dashboard">{t("admin.viewStudents", "View Dashboard")}</Link>
          </Button>
        </div>
      </DialogContent>
    </Dialog>
  );
}

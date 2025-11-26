import {
    Breadcrumb,
    BreadcrumbItem,
    BreadcrumbLink,
    BreadcrumbList,
    BreadcrumbPage,
    BreadcrumbSeparator,
} from "@/components/ui/breadcrumb";
import { Button } from "@/components/ui/button";
import { ChevronLeft, Home } from "lucide-react";
import { useTranslation } from "react-i18next";
import { useNavigate } from "react-router-dom";
import WeeklyEngagementTable from "./weekly-engagement-table";

export default function WeeklyEngagementDetails() {
  const navigate = useNavigate();
  const { t } = useTranslation();
  return (
    <div className="w-full bg-black/70  bg-blend-overlay text-white bg-[url('/admin-dash-bg.png')] bg-cover bg-center bg-no-repeat ">
      <div className="mx-auto size-full border border-white/30 rounded-4xl p-5 md:py-10 space-y-5">
        <div className="flex items-center justify-between px-2">
          <p className="font-semibold tracking-wider font-zendot text-center text-xl">
            {t("app.brand")}
          </p>
        </div>
        <Breadcrumb className="px-2">
          <BreadcrumbList>
            <BreadcrumbItem>
              <BreadcrumbLink href="/admin-dashboard">
                <Home size={18} />
              </BreadcrumbLink>
            </BreadcrumbItem>
            <BreadcrumbSeparator />
            <BreadcrumbItem>
              <BreadcrumbLink href="/admin-dashboard/emotional-states">
                {t("admin.breadcrumbs.dashboard")}
              </BreadcrumbLink>
            </BreadcrumbItem>
            <BreadcrumbSeparator />
            <BreadcrumbItem>
              <BreadcrumbPage className="text-white">
                {t("admin.topTopicsDiscussed")}
              </BreadcrumbPage>
            </BreadcrumbItem>
          </BreadcrumbList>
        </Breadcrumb>
        <Button
          variant="outline"
          className="bg-transparent border-white/20"
          onClick={() => navigate("/student-dashboard")}
        >
          <ChevronLeft />
          {t("admin.backToDashboard", "Back to Dashboard")}
        </Button>
        <WeeklyEngagementTable />
      </div>
    </div>
  );
}

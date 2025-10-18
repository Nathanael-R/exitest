import AccountDialog from "@/components/account-dialog";
import WelcomeHeader from "@/components/admin-dashboard/welcome-comp";
import LanguageSwitcher from "@/components/language-switcher";
import MilestoneBadges from "@/components/student-dashboard/milestone-badges";
import CoreSkills from "@/components/student-dashboard/mismatches/mismatches";
import StudentCard from "@/components/student-dashboard/student-card";
import StudentEmotionalJourney from "@/components/student-dashboard/student-emotional-journey";
import StudentProgressEngagement from "@/components/student-dashboard/student-progress";
import { StudentWeeklyEngagement } from "@/components/student-dashboard/student-weekly-engagement";
import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Separator } from "@/components/ui/separator";
import { useEnforceDashboardRole } from "@/lib/authRole";
import { useAuthStore } from "@/lib/authStore";
import { ChevronDown, User } from "lucide-react";
import { useTranslation } from "react-i18next";
import { useNavigate } from "react-router-dom";

const progressPercentage = 1;

export default function StudentDashboard() {
  const navigate = useNavigate();
  const { t } = useTranslation();
  useEnforceDashboardRole("student");
  const signOut = useAuthStore((s) => s.signOut);
  const signUserOut = async () => {
    await signOut();
    navigate("/login");
  };

  const startAdriCall = () => (window.location.href = "/call/new?avatar=adri");
  const startSalesCall = () =>
    (window.location.href = "/call/new?avatar=sales");
  return (
    <div className="w-full bg-black/70  bg-blend-overlay text-white bg-[url('/admin-dash-bg.png')] bg-cover bg-center bg-no-repeat">
      <div className="mx-auto w-full max-w-8xl border border-white/30 rounded-4xl px-4 py-6 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row items-center justify-between">
          <div className="text-lg font-semibold tracking-wider font-orbitron">
            {t("app.brand")}
          </div>
          <div className="flex flex-wrap gap-3">
            <LanguageSwitcher />

            <DropdownMenu>
              <DropdownMenuTrigger className="flex text-sm items-center gap-1 px-4  bg-white/5 border border-white/20 text-white rounded-full hover:bg-white/10">
                {t("admin.seeAvatars")}
                <ChevronDown />
              </DropdownMenuTrigger>
              <DropdownMenuContent className="bg-black/80 space-y-2 border border-white/20 backdrop-blur-md">
                <p className="text-white/80 text-sm my-1">
                  {t("admin.selectAvatars")}
                </p>
                <Separator className="bg-white/50" />
                <DropdownMenuItem asChild>
                  <Button
                    variant="outline"
                    className="bg-white/5 border-white/20 text-white px-6 w-full"
                    onClick={startAdriCall}
                  >
                    {t("avatar.testAdriAvatar")}
                  </Button>
                </DropdownMenuItem>
                <DropdownMenuItem asChild>
                  <Button
                    variant="outline"
                    className="bg-white/10 border-white/20 text-white px-6 w-full"
                    onClick={startSalesCall}
                  >
                    {t("avatar.testSalesAvatar")}
                  </Button>
                </DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
            <Button
              variant="outline"
              className="bg-white text-black hover:bg-white/80 rounded-full px-6"
              onClick={() => navigate("/student-dashboard/workflows")}
            >
              {t("student.viewWhistleBlower")}
            </Button>

            <AccountDialog
              onLogout={signUserOut}
              trigger={
                <Button
                  variant="outline"
                  className="bg-white/5 border-white/20 text-white rounded-full p-2"
                >
                  <User />
                </Button>
              }
            />
          </div>
        </div>

        <WelcomeHeader progressPercentage={progressPercentage} />
        {/* <WelcomeScreen /> */}

        <div className="mt-5 grid grid-cols-1 gap-4 lg:grid-cols-8">
          <div className="col-span-1 lg:col-span-5">
            <StudentEmotionalJourney />
          </div>
          <div className="col-span-1 lg:col-span-3 grid grid-cols-2 gap-4 h-full items-stretch">
            <div className="h-full">
              <StudentCard />
            </div>
            <div className="h-full">
              <MilestoneBadges />
            </div>
          </div>
        </div>
        <div className="mt-5 grid grid-cols-1 lg:grid-cols-12 gap-4">
          <div className="lg:col-span-8 h-full md:min-h-[120px]">
            <CoreSkills />
          </div>
          <div className="lg:col-span-4 h-full md:min-h-[120px]">
            <StudentWeeklyEngagement />
          </div>
          {/* <div className="md:col-span-3 lg:col-span-3 h-full md:min-h-[120px]">
            <TruthFlag />
          </div> */}
        </div>
        <StudentProgressEngagement />
      </div>
    </div>
  );
}

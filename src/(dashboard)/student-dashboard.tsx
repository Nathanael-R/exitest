import AccountDialog from "@/components/account-dialog";
import WelcomeHeader from "@/components/admin-dashboard/welcome-comp";
import LanguageSwitcher from "@/components/language-switcher";
import CoreSkills from "@/components/student-dashboard/core-skills/core-skills";
import TruthFlag from "@/components/student-dashboard/etm/truth-flags";
import MilestoneBadges from "@/components/student-dashboard/milestone-badges";
import StudentCard from "@/components/student-dashboard/student-card";
import StudentEmotionalJourney from "@/components/student-dashboard/student-emotional-journey";
import StudentProgressEngagement from "@/components/student-dashboard/student-progress";
import { StudentWeeklyEngagement } from "@/components/student-dashboard/student-weekly-engagement";
import { Button } from "@/components/ui/button";
import { useEnforceDashboardRole } from "@/lib/authRole";
import { useAuthStore } from "@/lib/authStore";
import { User } from "lucide-react";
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

  const startCall = () => (window.location.href = "/call/new");

  return (
    <div className="w-full bg-black/70  bg-blend-overlay text-white bg-[url('/admin-dash-bg.png')] bg-cover bg-center bg-no-repeat">
      <div className="mx-auto w-full max-w-8xl border border-white/30 rounded-4xl px-4 py-6 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row items-center justify-between">
          <div className="text-lg font-semibold tracking-wider font-orbitron">
            {t("app.brand")}
          </div>
          <div className="flex flex-wrap gap-3">
            <LanguageSwitcher />
            <Button
              variant="outline"
              className="bg-white/5 border-white/20 text-white rounded-full px-6"
              onClick={startCall}
            >
              {t("student.testAvatar")}
            </Button>

            <Button
              variant="outline"
              className="bg-white text-black hover:bg-white/80 rounded-full px-6"
              onClick={() => navigate("/student-dashboard/workflows")}
            >
              View extended whistleblower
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
        <div className="mt-5 grid grid-cols-1 md:grid-cols-12 gap-4">
          <div className="md:col-span-6 lg:col-span-5 h-full md:min-h-[120px]">
            <CoreSkills />
          </div>
          <div className="md:col-span-3 lg:col-span-4 h-full md:min-h-[120px]">
            <StudentWeeklyEngagement />
          </div>
          <div className="md:col-span-3 lg:col-span-3 h-full md:min-h-[120px]">
            <TruthFlag />
          </div>
        </div>
        <div className="flex flex-wrap lg:flex-nowrap gap-5 items-center">
          <StudentProgressEngagement />
        </div>
      </div>
    </div>
  );
}

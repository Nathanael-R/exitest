import AccountDialog from "@/components/account-dialog";
import WelcomeHeader from "@/components/admin-dashboard/welcome-comp";
import LanguageSwitcher from "@/components/language-switcher";
import SilentObserverDialog from "@/components/silent-observer-dialog";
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
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";
import { useEnforceDashboardRole } from "@/lib/authRole";
import { useAuthStore } from "@/lib/authStore";
import { ChevronDown, Menu, User } from "lucide-react";
import { useCallback, useState } from "react";
import { useTranslation } from "react-i18next";
import { useNavigate } from "react-router-dom";

export default function StudentDashboard() {
  const navigate = useNavigate();
  const { t } = useTranslation();
  useEnforceDashboardRole("student");
  const signOut = useAuthStore((s) => s.signOut);
  const [showSilentDialog, setShowSilentDialog] = useState(false);
  const goToSilentCall = useCallback(() => {
    navigate("/call/new?use_silent_observer=true");
  }, [navigate]);
  const handleSilentConfirm = useCallback(() => {
    setShowSilentDialog(false);
    goToSilentCall();
  }, [goToSilentCall]);
  const signUserOut = async () => {
    await signOut();
    navigate("/login");
  };

  //const startAdriCall = () => (window.location.href = "/call/new?avatar=adri");
  const startSilentObserver = () => setShowSilentDialog(true);
  //const startSalesCall = () =>
  //(window.location.href = "/call/new?avatar=sales");
  return (
    <div className="w-full bg-black/70  bg-blend-overlay text-white bg-[url('/admin-dash-bg.png')] bg-cover bg-center bg-no-repeat">
      <div className="mx-auto w-full max-w-8xl border border-white/30 rounded-4xl px-4 py-6 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-1">
            <p className="text-lg font-semibold tracking-wider font-orbitron">
              {t("app.brand")}
            </p>
            <img src="/test-logo.png" alt="" className="h-8" />
          </div>
          <div className="hidden md:flex flex-wrap gap-3">
            <LanguageSwitcher />

            <DropdownMenu>
              <DropdownMenuTrigger className="flex items-center gap-1 h-10 px-3 rounded-full bg-white/10 border border-white/20 text-white text-xs hover:bg-white/20">
                {t("avatar.newHeading")}
                <ChevronDown className="size-4" />
              </DropdownMenuTrigger>
              <DropdownMenuContent className="bg-black/80 space-y-2 border border-white/20 backdrop-blur-md p-3">
                <DropdownMenuItem asChild>
                  <Button
                    variant="outline"
                    className="bg-white/5 border-white/20 text-white px-6 w-full"
                    onClick={startSilentObserver}
                  >
                    {t("avatar.oculus.testSilentObserver")}
                    <img
                      src="/test-logo.png"
                      alt=""
                      className="h-6 animate-pulse"
                    />
                  </Button>
                </DropdownMenuItem>
                <DropdownMenuItem asChild>
                  <Button
                    variant="outline"
                    className="bg-white/5 border-white/20 text-white px-6 w-full"
                    onClick={startSilentObserver}
                  >
                    {t("avatar.oculus.startPerformanceCoach")}
                  </Button>
                </DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
            <DropdownMenu>
              <DropdownMenuTrigger className="flex items-center gap-1 h-10 px-3 rounded-full bg-white text-black hover:bg-white/80 text-xs">
                {t("student.viewYourInsights", "View your insights")}
                <ChevronDown className="size-4" />
              </DropdownMenuTrigger>
              <DropdownMenuContent className="bg-black/80 space-y-2 border border-white/20 backdrop-blur-md p-3">
                <DropdownMenuItem asChild>
                  <Button
                    variant="outline"
                    className="bg-white/5 border-white/20 text-white px-6 w-full"
                    onClick={() =>
                      navigate("/student-dashboard/workflows", {
                        state: { fromStudentDashboard: true },
                      })
                    }
                  >
                    {t("student.viewWhistleBlower")}
                  </Button>
                </DropdownMenuItem>
                <DropdownMenuItem asChild>
                  <Button
                    variant="outline"
                    className="bg-white/10 border-white/20 text-white px-6 w-full"
                    onClick={() =>
                      navigate(
                        "/student-dashboard/workflows/extended-truth-matrix"
                      )
                    }
                  >
                    {t(
                      "student.viewExtendedTruthMatrix",
                      "View Extended Truth Matrix"
                    )}
                  </Button>
                </DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>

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

          <div className="md:hidden flex items-center gap-2">
            {/* <DropdownMenu>
              <DropdownMenuTrigger className="flex items-center gap-1 h-10 px-3 rounded-full bg-white/10 border border-white/20 text-white text-xs hover:bg-white/20">
                {t("admin.seeAvatars")}
                <ChevronDown className="size-4" />
              </DropdownMenuTrigger>
              <DropdownMenuContent className="bg-black/80 space-y-2 border border-white/20 backdrop-blur-md">
                {/* <p className="text-white/80 text-sm mt-2">
                  {t("admin.selectAvatars")}
                </p>
                <Separator className="bg-white/40 my-3" />
                <DropdownMenuItem asChild>
                  <Button
                    variant="outline"
                    className="bg-white/5 border-white/20 text-white px-6 w-full"
                    onClick={startSilentObserver}
                  >
                    {t("avatar.testSilentObserver")}
                  </Button>
                </DropdownMenuItem>
                {/* <div className="flex items-center gap-2">
                  <p className="text-white/70 text-sm my-1">Experimental</p>
                  <Separator className="bg-white/40" />
                </div>
                <DropdownMenuItem asChild>
                  <Button
                    variant="outline"
                    className="bg-white/10 border-white/20 text-white px-6 w-full"
                    onClick={startSalesCall}
                  >
                    {t("avatar.testSalesAvatar")}
                  </Button>
                </DropdownMenuItem>              </DropdownMenuContent>
            </DropdownMenu> */}
            <DropdownMenu>
              <DropdownMenuTrigger className="flex items-center gap-1 h-10 px-3 rounded-full bg-white/10 border border-white/20 text-white text-xs hover:bg-white/20">
                {t("avatar.newHeading")}
                <ChevronDown className="size-4" />
              </DropdownMenuTrigger>
              <DropdownMenuContent className="bg-black/80 space-y-2 border border-white/20 backdrop-blur-md p-3">
                {/* <p className="text-white/80 text-sm mt-2">
                  {t("avatar.heading")}
                </p>
                <Separator className="bg-white/40 my-3" /> */}
                <DropdownMenuItem asChild>
                  <Button
                    variant="outline"
                    className="bg-white/5 border-white/20 text-white px-6 w-full"
                    onClick={startSilentObserver}
                  >
                    {t("avatar.oculus.testSilentObserver")}
                    <img
                      src="/test-logo.png"
                      alt=""
                      className="h-6 animate-pulse"
                    />
                  </Button>
                </DropdownMenuItem>
                <DropdownMenuItem asChild>
                  <Button
                    variant="outline"
                    className="bg-white/5 border-white/20 text-white px-6 w-full"
                    onClick={startSilentObserver}
                  >
                    {t("avatar.oculus.startPerformanceCoach")}
                  </Button>
                </DropdownMenuItem>
                {/* <div className="flex items-center gap-2">
                  <p className="text-white/70 text-sm my-1 whitespace-nowrap">
                    {t("avatar.experimental")}
                  </p>
                  <Separator className="bg-white/40" />
                </div>
                <DropdownMenuItem asChild>
                  <Button
                    variant="outline"
                    className="bg-white/10 border-white/20 text-white px-6 w-full"
                    onClick={startSalesCall}
                  >
                    {t("avatar.testSalesAvatar")}
                  </Button>
                </DropdownMenuItem> */}
              </DropdownMenuContent>
            </DropdownMenu>
            <Sheet>
              <SheetTrigger asChild>
                <Button
                  variant="ghost"
                  className="size-10 rounded-full bg-white/10 border border-white/20 text-white hover:bg-white/20"
                >
                  <Menu />
                </Button>
              </SheetTrigger>
              <SheetContent
                side="right"
                className="bg-black/90 text-white border-white/20 backdrop-blur-md"
              >
                <SheetHeader>
                  <SheetTitle className="font-orbitron tracking-wider">
                    {t("app.brand")}
                  </SheetTitle>
                </SheetHeader>
                <div className="mt-4 grid gap-3 p-2">
                  <LanguageSwitcher />

                  {/* Mobile insights dropdown */}
                  <DropdownMenu>
                    <DropdownMenuTrigger className="flex items-center justify-between gap-1 h-10 px-3 rounded-md bg-white text-black hover:bg-white/80 text-xs w-full">
                      {t("student.viewYourInsights", "View your insights")}
                      <ChevronDown className="size-4" />
                    </DropdownMenuTrigger>
                    <DropdownMenuContent className="bg-black/80 space-y-2 border border-white/20 backdrop-blur-md p-3">
                      <DropdownMenuItem asChild>
                        <Button
                          variant="outline"
                          className="bg-white/5 border-white/20 text-white px-6 w-full"
                          onClick={() =>
                            navigate("/student-dashboard/workflows", {
                              state: { fromStudentDashboard: true },
                            })
                          }
                        >
                          {t("student.viewWhistleBlower")}
                        </Button>
                      </DropdownMenuItem>
                      <DropdownMenuItem asChild>
                        <Button
                          variant="outline"
                          className="bg-white/10 border-white/20 text-white px-6 w-full"
                          onClick={() =>
                            navigate(
                              "/student-dashboard/workflows/extended-truth-matrix"
                            )
                          }
                        >
                          {t(
                            "student.viewExtendedTruthMatrix",
                            "View Extended Truth Matrix"
                          )}
                        </Button>
                      </DropdownMenuItem>
                    </DropdownMenuContent>
                  </DropdownMenu>

                  <AccountDialog
                    onLogout={signUserOut}
                    trigger={
                      <Button
                        variant="outline"
                        className="bg-white/5 border-white/20 text-white w-full"
                      >
                        <span className="inline-flex items-center gap-2">
                          <User className="size-4" /> Account
                        </span>
                      </Button>
                    }
                  />
                </div>
              </SheetContent>
            </Sheet>
          </div>
        </div>

        <WelcomeHeader />
        <div className="mt-5 grid grid-cols-1 gap-4 lg:grid-cols-8">
          <div className="col-span-1 lg:col-span-5">
            <StudentEmotionalJourney />
          </div>
          <div className="col-span-1 lg:col-span-3 grid md:grid-cols-2 gap-4 h-full items-stretch">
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
        </div>
        <StudentProgressEngagement />
      </div>
      <SilentObserverDialog
        open={showSilentDialog}
        onOpenChange={(next) => setShowSilentDialog(next)}
        onConfirm={handleSilentConfirm}
      />
    </div>
  );
}

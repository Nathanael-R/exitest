import AccountDialog from "@/components/account-dialog";
import WelcomeHeader from "@/components/admin-dashboard/welcome-comp";
import FloatingWidgetMenu from "@/components/feedback-widget";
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
import { useWalkthrough } from "@/hooks/useWalkthrough";
import { useEnforceDashboardRole } from "@/lib/authRole";
import { useAuthStore } from "@/lib/authStore";
import "@/styles/walkthrough.css";
import { ChevronDown, Menu, User } from "lucide-react";
import { useCallback, useEffect, useRef, useState } from "react";
import { useTranslation } from "react-i18next";
import { useNavigate } from "react-router-dom";

export default function StudentDashboard() {
  const navigate = useNavigate();
  const { t } = useTranslation();
  useEnforceDashboardRole("student");
  const signOut = useAuthStore((s) => s.signOut);
  const [showSilentDialog, setShowSilentDialog] = useState(false);
  const goToSilentCall = useCallback(() => {
    navigate("/call/test?use_silent_observer=true");
  }, [navigate]);
  const goToTestCall = useCallback(() => {
    navigate("/call/test?use_silent_observer=true");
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

  // Walkthrough setup
  const walkthrough = useWalkthrough({
    steps: [
      {
        intro: `<div>
          <h2>${t(
            "account.walkthrough.dashboard.intro.title",
            "Welcome to Your Dashboard!"
          )} 🎉</h2>
          <p>${t(
            "account.walkthrough.dashboard.intro.description",
            "Let's take a quick tour to help you get started with all the amazing features available to you."
          )}</p>
        </div>`,
      },
      {
        element: '[data-tour="welcome-header"]',
        intro: `<div>
          <h3>${t(
            "account.walkthrough.dashboard.header.title",
            "Your Usage Statistics"
          )}</h3>
          <p>${t(
            "account.walkthrough.dashboard.header.description",
            "Here you can track your trial minutes, see how much time you've used, and monitor your progress. Keep an eye on your remaining minutes!"
          )}</p>
        </div>`,
        position: "bottom",
      },
      {
        element: '[data-tour="start-call"]',
        intro: `<div>
          <h3>${t(
            "account.walkthrough.dashboard.startCall.title",
            "Start a New Call 📞"
          )}</h3>
          <p>${t(
            "account.walkthrough.dashboard.startCall.description",
            "Tap to enter your Onioko environment. Your Silent Observer uncovers what you don't notice. Your Performance Coach challenges how you communicate. "
          )}</p>
          <p>${t(
            "account.walkthrough.dashboard.startCall.extra",
            "1 session = sharper perception, stronger presence"
          )}</p>
        </div>`,
        position: "bottom",
      },
      {
        element: '[data-tour="insights"]',
        intro: `<div>
          <h3>${t(
            "account.walkthrough.dashboard.insights.title",
            "View Your Insights 📊"
          )}</h3>
          <p>${t(
            "account.walkthrough.dashboard.insights.description",
            "View your deep insights, this is where the illusion ends."
          )}</p>
          <p>${t(
            "account.walkthrough.dashboard.insights.extra",
            "Your Whistle-blower and Extended Truth Matrix reveal the emotional breaks, strengths, and patterns behind your performance. All decoded through your Silent Oculus"
          )}</p>
          <p style="font-size: 12px; margin-top: 8px; opacity: 0.7;">(On mobile, find this in the menu)</p>
        </div>`,
        position: "bottom",
      },
      {
        element: '[data-tour="emotional-journey"]',
        intro: `<div>
          <h3>${t(
            "account.walkthrough.dashboard.emotionalJourney.title",
            "Emotional Journey 💭"
          )}</h3>
          <p>${t(
            "account.walkthrough.dashboard.emotionalJourney.description",
            "Track your emotional patterns during conversations. This chart shows how your emotions evolve over time, helping you understand your communication style better."
          )}</p>
        </div>`,
        position: "top",
      },
      {
        element: '[data-tour="student-card"]',
        intro: `<div>
          <h3>${t(
            "account.walkthrough.dashboard.studentCard.title",
            "Your Profile 👤"
          )}</h3>
          <p>${t(
            "account.walkthrough.dashboard.studentCard.description",
            "View your profile information and overall performance metrics at a glance."
          )}</p>
        </div>`,
        position: "left",
      },
      {
        element: '[data-tour="milestone-badges"]',
        intro: `<div>
          <h3>${t(
            "account.walkthrough.dashboard.milestoneBadges.title",
            "Achievement Badges 🏆"
          )}</h3>
          <p>${t(
            "account.walkthrough.dashboard.milestoneBadges.description",
            "Earn badges as you progress! Complete challenges and improve your skills to unlock new achievements."
          )}</p>
        </div>`,
        position: "left",
      },
      {
        element: '[data-tour="core-skills"]',
        intro: `<div>
          <h3>${t(
            "account.walkthrough.dashboard.coreSkills.title",
            "Core Skills Analysis 🎯"
          )}</h3>
          <p>${t(
            "account.walkthrough.dashboard.coreSkills.description",
            "See detailed breakdowns of your communication skills, including areas where you excel and opportunities for improvement."
          )}</p>
        </div>`,
        position: "top",
      },
      {
        element: '[data-tour="weekly-engagement"]',
        intro: `<div>
          <h3>${t(
            "account.walkthrough.dashboard.weeklyEngagement.title",
            "Weekly Engagement 📅"
          )}</h3>
          <p>${t(
            "account.walkthrough.dashboard.weeklyEngagement.description",
            "Track your activity over the week. Consistency is key to improvement!"
          )}</p>
        </div>`,
        position: "top",
      },
      {
        element: '[data-tour="progress-engagement"]',
        intro: `<div>
          <h3>${t(
            "account.walkthrough.dashboard.progressEngagement.title",
            "Overall Progress 📈"
          )}</h3>
          <p>${t(
            "account.walkthrough.dashboard.progressEngagement.description",
            "Monitor your long-term progress and engagement trends. Watch yourself grow over time!"
          )}</p>
        </div>`,
        position: "top",
      },
      {
        intro: `<div>
          <h2>${t(
            "account.walkthrough.dashboard.end.title",
            "You're All Set! ✨"
          )}</h2>
          <p>${t(
            "account.walkthrough.dashboard.end.description",
            "You can restart this tour anytime by clicking the help button in the top navigation. Happy learning!"
          )}</p>
        </div>`,
      },
    ],
    showProgress: true,
    showBullets: true,
    exitOnOverlayClick: false,
    exitOnEsc: true,
    nextLabel: t("account.walkthrough.next", "Next →"),
    prevLabel: t("account.walkthrough.previous", "← Back"),
    doneLabel: t("account.walkthrough.finish", "Get Started! ✓"),
    skipLabel: t("account.walkthrough.skip", "Skip Tour"),
    onComplete: () => {
      localStorage.setItem("dashboard-tour-completed", "true");
    },
    onExit: () => {
      localStorage.setItem("dashboard-tour-completed", "true");
    },
  });

  const hasAutoStartedRef = useRef(false);

  useEffect(() => {
    const tourCompleted = localStorage.getItem("dashboard-tour-completed");
    if (!tourCompleted && !hasAutoStartedRef.current) {
      hasAutoStartedRef.current = true;
      // Set flag before starting to prevent race conditions with other components
      localStorage.setItem("dashboard-tour-completed", "true");
      const timer = setTimeout(() => {
        walkthrough.start();
      }, 1000);
      return () => clearTimeout(timer);
    }
  }, []);

  const startTour = () => {
    walkthrough.start();
  };

  return (
    <div className="w-full bg-black/70  bg-blend-overlay text-white bg-[url('/admin-dash-bg.png')] bg-cover bg-center bg-no-repeat">
      <div className="mx-auto w-full max-w-8xl border border-white/30 rounded-4xl px-4 py-6 sm:px-6 lg:px-8">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 sm:gap-0">
          <div className="flex items-center justify-center sm:justify-start gap-1">
            <p className="text-lg font-semibold tracking-wider font-orbitron">
              {t("app.brand")}
            </p>
            <img src="/test-logo.png" alt="" className="h-8" />
          </div>
          <div className="hidden sm:flex flex-wrap gap-3">
            <LanguageSwitcher />

            <DropdownMenu>
              <DropdownMenuTrigger
                data-tour="start-call"
                className="flex items-center gap-1 h-10 px-3 rounded-full bg-white/10 border border-white/20 text-white text-xs hover:bg-white/20"
              >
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
                    onClick={goToTestCall}
                  >
                    {t("avatar.oculus.startPerformanceCoach")}
                  </Button>
                </DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
            <DropdownMenu>
              <DropdownMenuTrigger
                data-tour="insights"
                className="flex items-center gap-1 h-10 px-3 rounded-full bg-white text-black hover:bg-white/80 text-xs"
              >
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
              onStartTour={startTour}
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

          <div className="sm:hidden flex items-center justify-between gap-2">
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
                    <DropdownMenuTrigger
                      data-tour="insights"
                      className="flex items-center justify-between gap-1 h-10 px-3 rounded-md bg-white text-black hover:bg-white/80 text-xs w-full"
                    >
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
                    onStartTour={startTour}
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

        <div data-tour="welcome-header">
          <WelcomeHeader />
        </div>
        <div className="mt-5 grid grid-cols-1 gap-4 lg:grid-cols-8">
          <div
            className="col-span-1 lg:col-span-5"
            data-tour="emotional-journey"
          >
            <StudentEmotionalJourney />
          </div>
          <div className="col-span-1 lg:col-span-3 grid md:grid-cols-2 gap-4 h-full items-stretch">
            <div className="h-full" data-tour="student-card">
              <StudentCard />
            </div>
            <div className="h-full" data-tour="milestone-badges">
              <MilestoneBadges />
            </div>
          </div>
        </div>
        <div className="mt-5 grid grid-cols-1 lg:grid-cols-12 gap-4">
          <div
            className="lg:col-span-8 h-full md:min-h-[120px]"
            data-tour="core-skills"
          >
            <CoreSkills />
          </div>
          <div
            className="lg:col-span-4 h-full md:min-h-[120px]"
            data-tour="weekly-engagement"
          >
            <StudentWeeklyEngagement />
          </div>
        </div>
        <div data-tour="progress-engagement">
          <StudentProgressEngagement />
        </div>
      </div>
      <SilentObserverDialog
        open={showSilentDialog}
        onOpenChange={(next) => setShowSilentDialog(next)}
        onConfirm={handleSilentConfirm}
      />
      <FloatingWidgetMenu />
    </div>
  );
}

import AccountDialog from "@/components/account-dialog";
import HeaderNavWidget from "@/components/student-dashboard/HeaderNavWidget";
import FloatingWidgetMenu from "@/components/feedback-widget";
import LanguageSwitcher from "@/components/language-switcher";
import SilentObserverDialog from "@/components/silent-observer-dialog";
import MilestoneBadges from "@/components/student-dashboard/milestone-badges";
import CoreSkills from "@/components/student-dashboard/mismatches/mismatches";
import StudentCard from "@/components/student-dashboard/student-card";
import StudentEmotionalJourney from "@/components/student-dashboard/student-emotional-journey";
import StudentProgressEngagement from "@/components/student-dashboard/student-progress";
import StudentWeeklyEngagement from "@/components/student-dashboard/student-weekly-engagement";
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
import { Bell, ChevronDown, Menu, User } from "lucide-react";
import { useCallback, useEffect, useRef, useState } from "react";
import { useTranslation } from "react-i18next";
import { useNavigate } from "react-router-dom";

import { changelogData } from "@/data/changelog";

import { useOniokoUser } from "@/hooks/useOniokoUser";

export default function StudentDashboard() {
  const navigate = useNavigate();
  const { t, i18n } = useTranslation();
  useEnforceDashboardRole("student");
  const signOut = useAuthStore((s) => s.signOut);
  const { oniokoUser, updateUser, isLoading } = useOniokoUser();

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

  // Changelog/Updates notification system
  const LATEST_VERSION = changelogData[0]?.version || "1.0.0";
  const lastSeenVersion = oniokoUser?.lastSeenChangelogVersion || "";
  const hasNewUpdates = lastSeenVersion !== LATEST_VERSION;

  const markUpdatesAsSeen = async () => {
    if (updateUser) {
      await updateUser({ lastSeenChangelogVersion: LATEST_VERSION });
    }
  };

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
      if (updateUser) {
        updateUser({ hasCompletedDashboardTour: true });
      }
    },
    onExit: () => {
      if (updateUser) {
        updateUser({ hasCompletedDashboardTour: true });
      }
    },
  });

  const hasAutoStartedRef = useRef(false);

  useEffect(() => {
    if (isLoading) return;

    if (hasAutoStartedRef.current) return;

    if (oniokoUser && !oniokoUser.hasCompletedDashboardTour) {
      hasAutoStartedRef.current = true;
      if (updateUser) {
        updateUser({ hasCompletedDashboardTour: true });
      }
      const timer = setTimeout(() => {
        walkthrough.start();
      }, 1000);
      return () => clearTimeout(timer);
    }
  }, [isLoading, oniokoUser, updateUser, walkthrough]);

  const startTour = () => {
    walkthrough.start();
  };

  return (
    <div className="w-full bg-black/70 bg-blend-overlay text-white bg-[url('/admin-dash-bg.png')] bg-cover bg-center bg-no-repeat">
      <div className="mx-auto w-full max-w-8xl md:border border-white/30 rounded-4xl px-4 py-6 sm:px-6 lg:px-8">
        <div data-tour="welcome-header" className="-mx-4 -mt-6 mb-6 sm:-mx-6 lg:-mx-8 relative z-20">
          <HeaderNavWidget
            onStartSession={(type) => {
              if (type === "observer") startSilentObserver();
              if (type === "classes") goToTestCall();
            }}
            onOpenProfile={() => navigate("/profile")}
            onOpenSettings={() => navigate("/settings")}
            language={i18n.language as any}
            onLanguageChange={(lang) => i18n.changeLanguage(lang)}
            onOpenNotifications={() => markUpdatesAsSeen()}
          />
        </div>
        <div className="hidden">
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

              {/* Notification/Changelog Button */}
              {hasNewUpdates && (
                <DropdownMenu
                  onOpenChange={(open) => !open && markUpdatesAsSeen()}
                >
                  <DropdownMenuTrigger asChild>
                    <Button
                      variant="outline"
                      className="relative bg-white/5 border-white/20 text-white rounded-full p-2"
                    >
                      <Bell className="size-5" />
                      <span className="absolute -top-1 -right-1 flex h-3 w-3">
                        <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-red-400 opacity-75"></span>
                        <span className="relative inline-flex rounded-full h-3 w-3 bg-red-500"></span>
                      </span>
                    </Button>
                  </DropdownMenuTrigger>
                  <DropdownMenuContent
                    className="bg-black/95 border border-white/20 backdrop-blur-xl p-0 w-80"
                    align="end"
                  >
                    <div className="p-3 border-b border-white/10">
                      <h3 className="text-sm font-semibold text-white flex items-center gap-2">
                        <span>🚀</span>
                        {t("student.whatsNew", "What's New")}
                      </h3>
                    </div>
                    <div className="max-h-80 overflow-y-auto">
                      {changelogData.map((entry, idx) => (
                        <div
                          key={entry.version}
                          className={`p-3 border-b border-white/5 last:border-b-0 hover:bg-white/5 transition-colors ${idx === 0 ? "bg-blue-500/10" : ""
                            }`}
                        >
                          <div className="flex items-center justify-between mb-1">
                            <span className="text-xs font-medium text-white/60">
                              v{entry.version}
                            </span>
                            <span
                              className={`text-[10px] px-2 py-0.5 rounded-full ${entry.type === "major"
                                ? "bg-emerald-500/20 text-emerald-400"
                                : entry.type === "patch"
                                  ? "bg-amber-500/20 text-amber-400"
                                  : "bg-blue-500/20 text-blue-400"
                                }`}
                            >
                              {entry.type === "major"
                                ? "✨ Feature"
                                : entry.type === "patch"
                                  ? "🔧 Fix"
                                  : "⚡ Improvement"}
                            </span>
                          </div>
                          <h4 className="text-sm font-medium text-white mb-1">
                            {entry.title}
                          </h4>
                          <p className="text-xs text-white/60 leading-relaxed">
                            {entry.changes[0]}
                          </p>
                          <span className="text-[10px] text-white/40 mt-1 block">
                            {entry.date}
                          </span>
                        </div>
                      ))}
                    </div>
                  </DropdownMenuContent>
                </DropdownMenu>
              )}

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
                      onClick={goToTestCall}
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

                    {/* Mobile Notification/Changelog Button */}
                    {hasNewUpdates && (
                      <DropdownMenu
                        onOpenChange={(open) => !open && markUpdatesAsSeen()}
                      >
                        <DropdownMenuTrigger asChild>
                          <Button
                            variant="outline"
                            className="relative bg-white/5 border-white/20 text-white w-full justify-start gap-2"
                          >
                            <Bell className="size-4" />
                            {t("student.whatsNew", "What's New")}
                            <span className="ml-auto flex h-2 w-2">
                              <span className="animate-ping absolute inline-flex h-2 w-2 rounded-full bg-red-400 opacity-75"></span>
                              <span className="relative inline-flex rounded-full h-2 w-2 bg-red-500"></span>
                            </span>
                          </Button>
                        </DropdownMenuTrigger>
                        <DropdownMenuContent
                          className="bg-black/95 border border-white/20 backdrop-blur-xl p-0 w-72"
                          align="start"
                        >
                          <div className="max-h-60 overflow-y-auto">
                            {changelogData.map((entry, idx) => (
                              <div
                                key={entry.version}
                                className={`p-3 border-b border-white/5 last:border-b-0 ${idx === 0 ? "bg-blue-500/10" : ""
                                  }`}
                              >
                                <div className="flex items-center justify-between mb-1">
                                  <span className="text-xs font-medium text-white/60">
                                    v{entry.version}
                                  </span>
                                  <span
                                    className={`text-[10px] px-2 py-0.5 rounded-full ${entry.type === "major"
                                      ? "bg-emerald-500/20 text-emerald-400"
                                      : entry.type === "patch"
                                        ? "bg-amber-500/20 text-amber-400"
                                        : "bg-blue-500/20 text-blue-400"
                                      }`}
                                  >
                                    {entry.type === "major"
                                      ? "✨"
                                      : entry.type === "patch"
                                        ? "🔧"
                                        : "⚡"}
                                  </span>
                                </div>
                                <h4 className="text-sm font-medium text-white mb-1">
                                  {entry.title}
                                </h4>
                                <p className="text-xs text-white/60">
                                  {entry.changes[0]}
                                </p>
                              </div>
                            ))}
                          </div>
                        </DropdownMenuContent>
                      </DropdownMenu>
                    )}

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

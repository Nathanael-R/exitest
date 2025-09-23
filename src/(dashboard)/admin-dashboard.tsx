import { createConversation } from "@/api";
import ChallengesChart from "@/components/admin-dashboard/challenges-graph";
import EmotionalTrend from "@/components/admin-dashboard/emotional-trend";
import EmotionsPage from "@/components/admin-dashboard/emotions-comp";
import ProgressEngagement from "@/components/admin-dashboard/progress-engagement";
import StudentMetrics from "@/components/admin-dashboard/student-metrics";
import TopicsPage from "@/components/admin-dashboard/topics-comp";
import WelcomeHeader from "@/components/admin-dashboard/welcome-comp";
import { Button } from "@/components/ui/button";
import { portalsAgents } from "@/config";
import { useConversation } from "@/context/ConversationContext";
import { useAuthStore } from "@/lib/authStore";
import { flags } from "@/lib/flags";
import { useState } from "react";
import { useEnforceDashboardRole } from "@/lib/authRole";

import LanguageSwitcher from "@/components/language-switcher";
import { useTranslation } from "react-i18next";
import { Navigate, useNavigate } from "react-router-dom";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { User } from "lucide-react";

const progressPercentage = 62;

export default function AdminDashboard() {
  const navigate = useNavigate();
  const { t } = useTranslation();
  const user = useAuthStore((s) => s.user);
  const signOut = useAuthStore((s) => s.signOut);
  const getDisplayName = useAuthStore((s) => s.getDisplayName);
  const { setConversation, language, greenscreenEnabled } = useConversation();
  const [startingCall, setStartingCall] = useState(false);
  useEnforceDashboardRole("admin");
  const signUserOut = async () => {
    await signOut();
    navigate("/login");
  };
  //const signOut = useAuthStore((s) => s.signOut);
  {
    /* <WelcomeScreen /> 
    
        <div>
      <div className="flex justify-end p-4">
        <div className="text-white/80 mr-4">{user.email}</div>
        <Button onClick={() => signOut()} className="bg-white/5 text-white">
          Sign out
        </Button>
      </div>
      </div>
      {/* existing dashboard UI... 
      */
  }

  if (!user) return <Navigate to="/login" replace />;

  const startCall = () => window.location.href = "/call/new";

  const startSalesAvatarCall = async () => {
    if (startingCall) return;
    try {
      setStartingCall(true);
      const agent = portalsAgents["adri"];
      const displayName = getDisplayName();
      const context = `You are on voice call with: ${displayName}, never produce lists, bullet points, or special characters like ** or * - just read fluently, keep your responses very short not verbose`;

      const convo = await createConversation({
        context,
        agent,
        language,
        greenscreenEnabled,
      });

      setConversation({ ...convo, selected_agent: agent });
      navigate(
        `/call?portalType=adri&conversation_id=${convo.conversation_id}`
      );
    } catch (e) {
      console.error("Failed to start Sales avatar call:", e);
    } finally {
      setStartingCall(false);
    }
  };
  return (
    <div className="w-full bg-black/70  bg-blend-overlay text-white bg-[url('/admin-dash-bg.png')] bg-cover bg-center bg-no-repeat">
      <div className="mx-auto w-full max-w-8xl border border-white/30 rounded-4xl px-4 py-6 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row items-center justify-between">
          <div className="text-lg font-semibold tracking-wider font-orbitron">
            {t("app.brand")}
          </div>
          <div className="flex gap-3 flex-wrap">
            <LanguageSwitcher />
            {/**
             * Auth Controls (feature flagged)
             * Set VITE_SHOW_SIGN_OUT=true to show this in non-prod.
             */}
            {flags.showSignOut ? (
              <>
                <div className="hidden md:flex items-center mr-2 text-white/80">
                  {user?.email}
                </div>
                <Button
                  variant="outline"
                  className="bg-white/5 border-white/20 text-white rounded-full px-6"
                  onClick={() => signOut()}
                >
                  {t("app.signout")}
                </Button>
              </>
            ) : null}
            <Button
              variant="outline"
              className="bg-white/5 border-white/20 text-white rounded-full px-6"
              onClick={startCall}
              disabled={startingCall}
            >
              {startingCall ? t("auth.starting") : t("admin.testAvatar")}
            </Button>
            <Button
              variant="outline"
              className="bg-white/5 border-white/20 text-white rounded-full px-6"
              onClick={() => navigate("/admin-dashboard/workflows")}
            >
              {t("admin.viewSessions")}
            </Button>
            <Button
              className="bg-white text-black hover:bg-white/90 rounded-full font-semibold"
              onClick={() => navigate("/admin-dashboard/all-students")}
            >
              {t("admin.viewStudents")}
            </Button>
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button
                  variant="outline"
                  className="bg-white/5 border-white/20 text-white rounded-full p-2"
                >
                  <User />
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent
                align="end"
                className="bg-black/80 border border-white/20"
              >
                <DropdownMenuItem asChild className="w-full">
                  <Button variant="destructive" onClick={signUserOut}>
                    {t("app.signout")}
                  </Button>
                </DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
          </div>
        </div>

        <WelcomeHeader progressPercentage={progressPercentage} />
        <StudentMetrics />

        <div className="mt-5 grid grid-cols-1 gap-4 lg:grid-cols-3">
          <EmotionalTrend />
          <ChallengesChart />
        </div>
        <ProgressEngagement />
        <div className="w-full grid grid-cols-1 md:grid-cols-2 gap-6 mt-5">
          <TopicsPage />
          <EmotionsPage />
        </div>
      </div>
    </div>
  );
}

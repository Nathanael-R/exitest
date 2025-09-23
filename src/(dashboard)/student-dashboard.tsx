import { createConversation } from "@/api";
import WelcomeHeader from "@/components/admin-dashboard/welcome-comp";
import LanguageSwitcher from "@/components/language-switcher";
import MilestoneBadges from "@/components/student-dashboard/milestone-badges";
import StudentEmotionalJourney from "@/components/student-dashboard/student-emotional-journey";
import StudentProgressEngagement from "@/components/student-dashboard/student-progress";
import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { portalsAgents } from "@/config";
import { useConversation } from "@/context/ConversationContext";
import { useAuthStore } from "@/lib/authStore";
import { User } from "lucide-react";
import { useState } from "react";
import { useEnforceDashboardRole } from "@/lib/authRole";
import { useTranslation } from "react-i18next";
import { useNavigate } from "react-router-dom";

const progressPercentage = 62;

export default function StudentDashboard() {
  const navigate = useNavigate();
  const { t } = useTranslation();
  const getDisplayName = useAuthStore((s) => s.getDisplayName);
  const { setConversation, language, greenscreenEnabled } = useConversation();
  const [startingCall, setStartingCall] = useState(false);
  useEnforceDashboardRole("student");
  const signOut = useAuthStore((s) => s.signOut);
  const signUserOut = async () => {
    await signOut();
    navigate("/login");
  };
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

  // full page reload is needed to register post-message events
  const startCall = () => window.location.href = "/call/new";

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
              disabled={startingCall}
            >
              {startingCall ? t("auth.starting") : t("student.testAvatar")}
            </Button>
            {/* <Button
              variant="outline"
              className="bg-white/5 border-white/20 text-white rounded-full px-6"
              onClick={() => navigate("/student-dashboard/workflows")}
            >
              {t("admin.viewSessions")}
            </Button> */}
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
        {/* <WelcomeScreen /> */}

        <div className="mt-5 grid grid-cols-1 gap-4 lg:grid-cols-3">
          <div className="lg:col-span-2">
            <StudentEmotionalJourney />
          </div>

          <MilestoneBadges />
        </div>
        <div className="flex flex-wrap lg:flex-nowrap gap-5 items-center">
          <StudentProgressEngagement />
          <div className="border p-3 border-blue-500/50 rounded-3xl">
            <img src="/Card.png" />
          </div>
        </div>
      </div>
    </div>
  );
}

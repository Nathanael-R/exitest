import { createConversation } from "@/api";
import WelcomeHeader from "@/components/admin-dashboard/welcome-comp";
import StudentProgressEngagement from "@/components/student-dashboard/student-progress";
import MilestoneBadges from "@/components/student-dashboard/milestone-badges";
import StudentEmotionalJourney from "@/components/student-dashboard/student-emotional-journey";
import { Button } from "@/components/ui/button";
import { portalsAgents } from "@/config";
import { useConversation } from "@/context/ConversationContext";
import { useAuthStore } from "@/lib/authStore";
import { useState } from "react";
import { useNavigate } from "react-router-dom";

const progressPercentage = 62;

export default function StudentDashboard() {
  const navigate = useNavigate();
  const getDisplayName = useAuthStore((s) => s.getDisplayName);
  const { setConversation, language, greenscreenEnabled } = useConversation();
  const [startingCall, setStartingCall] = useState(false);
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
        <div className="flex items-center justify-between">
          <div className="text-lg font-semibold tracking-wider font-orbitron">
            EXIDEUS
          </div>
          <div className="flex gap-3">
            <Button
              variant="outline"
              className="bg-white/5 border-white/20 text-white rounded-full px-6"
              onClick={startSalesAvatarCall}
              disabled={startingCall}
            >
              {startingCall ? "Starting…" : "Test Avatar"}
            </Button>
            <Button
              className="bg-white text-black hover:bg-white/90 rounded-full font-semibold"
              onClick={() => navigate("/admin-dashboard/all-students")}
            >
              Export Data
            </Button>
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

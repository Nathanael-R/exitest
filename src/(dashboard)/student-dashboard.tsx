import { Area, AreaChart, CartesianGrid, XAxis, YAxis } from "recharts";

import { createConversation } from "@/api";
import WelcomeHeader from "@/components/admin-dashboard/welcome-comp";
import StudentProgressEngagement from "@/components/student-dashboard/student-progress";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import {
  ChartContainer,
  ChartTooltip,
  ChartTooltipContent,
} from "@/components/ui/chart";
import { portalsAgents } from "@/config";
import { useConversation } from "@/context/ConversationContext";
import { useAuthStore } from "@/lib/authStore";
import { useState } from "react";
import { useNavigate } from "react-router-dom";

const focusData = [
  { month: "Jan", focus: 40 },
  { month: "Feb", focus: 58 },
  { month: "Mar", focus: 66 },
  { month: "Apr", focus: 55 },
  { month: "May", focus: 63 },
  { month: "Jun", focus: 82 },
  { month: "Jul", focus: 40 },
  { month: "Aug", focus: 20 },
  { month: "Sep", focus: 10 },
  { month: "Oct", focus: 70 },
  { month: "Nov", focus: 32 },
  { month: "Dec", focus: 24 },
];
const progressPercentage = 62;
const chartConfig = {
  focus: {
    label: "Focus",
    color: "hsl(var(--chart-1))",
  },
  val: { label: "Value", color: "hsl(var(--chart-2))" },
};

export default function StudentDashboard() {
  const navigate = useNavigate();
  const getDisplayName = useAuthStore((s) => s.getDisplayName);
  const { setConversation, language, greenscreenEnabled } = useConversation();
  const [startingCall, setStartingCall] = useState(false);
  const startSalesAvatarCall = async () => {
    if (startingCall) return;
    try {
      setStartingCall(true);
      const agent = portalsAgents["sales"];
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
        `/call?portalType=sales&conversation_id=${convo.conversation_id}`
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
          <Card className="border-white/10 bg-transparent lg:col-span-2 backdrop-blur-xl">
            <CardHeader>
              <CardTitle className="text-white text-center text-xl font-orbitron">
                Emotional Journey Over Sessions
              </CardTitle>
            </CardHeader>
            <CardContent className="p-0 pr-10">
              <ChartContainer config={chartConfig} className="h-56 w-full">
                <AreaChart data={focusData}>
                  <defs>
                    <filter
                      id="glow"
                      x="-50%"
                      y="-50%"
                      width="200%"
                      height="200%"
                    >
                      <feGaussianBlur stdDeviation="10" result="coloredBlur" />
                      <feMerge>
                        <feMergeNode in="coloredBlur" />
                        <feMergeNode in="SourceGraphic" />
                      </feMerge>
                    </filter>
                  </defs>
                  <CartesianGrid
                    stroke="hsl(var(--border))"
                    opacity={0.2}
                    vertical={false}
                  />
                  <XAxis
                    dataKey="month"
                    tickLine={false}
                    axisLine={false}
                    tickMargin={5}
                  />
                  <YAxis dataKey="focus" axisLine={false} tickMargin={10} />
                  <ChartTooltip
                    cursor={{ stroke: "hsl(var(--border))" }}
                    content={<ChartTooltipContent />}
                  />
                  <Area
                    type="bump"
                    dataKey="focus"
                    stroke="white"
                    strokeWidth={3}
                    fill="transparent"
                    style={{ filter: "url(#glow)" }}
                  />
                </AreaChart>
              </ChartContainer>
            </CardContent>
          </Card>

          <Card className="border-white/10 bg-transparent backdrop-blur-xl">
            <CardHeader>
              <CardTitle className="text-white text-center font-orbitron text-lg">
                Milestone Badges
              </CardTitle>
            </CardHeader>
            <CardContent className="text-white/70 space-y-4 flex justify-between">
              <div className="space-y-3">
                <div className="relative size-36 flex items-center justify-center">
                  {([0, 3, 6, 9] as const).map((inset, i) => (
                    <div
                      key={inset}
                      className={
                        "absolute rounded-full bg-[conic-gradient(red,_orange,_yellow,_green,_cyan,_blue,_violet,_red,_red)]"
                      }
                      style={{
                        inset,
                        mask: "radial-gradient(closest-side, transparent calc(100% - 6px), black calc(100% - 5px))",
                        WebkitMask:
                          "radial-gradient(closest-side, transparent calc(100% - 2px), black calc(100% - 1px))",
                        opacity: 1 - i * 0.08,
                        filter: "drop-shadow(0 0 8px rgba(255,255,255,0.6))",
                      }}
                    />
                  ))}
                  <span className=" text-white font-orbitron text-center">
                    Strong <br /> Opener
                  </span>
                </div>
                <p>{`>70% Confidence`}</p>
              </div>
              <div className="space-y-3">
                <div className="relative size-36 flex items-center justify-center">
                  {([0, 3, 6, 9] as const).map((inset, i) => (
                    <div
                      key={inset}
                      className={
                        "absolute rounded-full bg-[conic-gradient(blue,_pink,_pink,_orange,_blue,_blue,_blue,_blue)]"
                      }
                      style={{
                        inset,
                        mask: "radial-gradient(closest-side, transparent calc(100% - 6px), black calc(100% - 5px))",
                        WebkitMask:
                          "radial-gradient(closest-side, transparent calc(100% - 2px), black calc(100% - 1px))",
                        opacity: 1 - i * 0.08,
                        filter: "drop-shadow(0 0 8px rgba(255,255,255,0.6))",
                      }}
                    />
                  ))}
                  <span className=" text-white font-orbitron text-center">
                    Effective <br /> Negotiator
                  </span>
                </div>
                <p>{`>70% Negotiation Skill`}</p>
              </div>
            </CardContent>
          </Card>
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

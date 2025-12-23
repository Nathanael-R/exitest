import DeceptionProbability from "@/components/extended-truth-matrix/components/deception-probability";
import HiddenEmotions from "@/components/extended-truth-matrix/components/hidden-emotions";
import ObjectionAuthenticity from "@/components/extended-truth-matrix/components/objection-authenticity";
import StressConfidenceDetection from "@/components/extended-truth-matrix/components/stress-dynamics";
import { Card, CardContent } from "@/components/ui/card";
import PageBreadcrumb from "@/components/ui/page-breadcrumb";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { VideoComp } from "@/components/video-comp";
import { Button } from "@/components/ui/button";
import { useEffect, useState } from "react";
import { useTranslation } from "react-i18next";
import { useParams } from "react-router-dom";
import { useWalkthrough } from "@/hooks/useWalkthrough";
import { HelpCircle } from "lucide-react";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

import { useOniokoUser } from "@/hooks/useOniokoUser";
import { useRef } from "react";

export default function ExtendedTruthMatrixDetails() {
  const { conversationId } = useParams<{ conversationId: string }>();
  const { t } = useTranslation();
  const [activeTab, setActiveTab] = useState("deception-probability");
  const { oniokoUser, updateUser, isLoading } = useOniokoUser();
  const hasAutoStartedRef = useRef(false);

  const { start } = useWalkthrough({
    steps: [
      {
        intro:
          "Welcome to the Extended Truth Matrix! This powerful tool analyzes deception, emotions, and authenticity.",
        element: '[data-tour="xtm-header"]',
      },
      {
        intro: "Switch between different analysis types using these tabs.",
        element: '[data-tour="xtm-tabs"]',
      },
      {
        intro: "Watch the session video here to see the conversation context.",
        element: '[data-tour="xtm-video"]',
      },
      {
        intro:
          "View detailed analysis results for the selected category below.",
        element: '[data-tour="xtm-content"]',
      },
    ],
    onComplete: () => {
      if (updateUser) {
        updateUser({ hasCompletedExtendedTruthMatrixTour: true });
      }
    },
    onExit: () => {
      if (updateUser) {
        updateUser({ hasCompletedExtendedTruthMatrixTour: true });
      }
    },
  });

  useEffect(() => {
    // Wait for user data to load before deciding to start tour
    if (isLoading) return;

    // Check if tour was already started this session (prevents re-trigger on re-renders)
    if (hasAutoStartedRef.current) return;

    // Only start if user exists and hasn't completed the tour
    if (oniokoUser && !oniokoUser.hasCompletedExtendedTruthMatrixTour) {
      hasAutoStartedRef.current = true;
      // Mark as completed immediately to prevent double start
      if (updateUser) {
        updateUser({ hasCompletedExtendedTruthMatrixTour: true });
      }
      // Small delay to ensure DOM is ready
      const timer = setTimeout(() => {
        start();
      }, 500);
      return () => clearTimeout(timer);
    }
  }, [isLoading, oniokoUser, updateUser, start]);

  return (
    <div className="p-2 md:py-12 space-y-6 w-full">
      <PageBreadcrumb
        conversationId={conversationId}
        pageName={t("admin.xtm.title")}
        pageHref="/extended-truth-matrix"
        sessionLabel={t("admin.xtm.sessionLabel")}
        data-tour="xtm-header"
      />
      <div className="flex items-center justify-between">
        <h1 className="text-2xl">{t("admin.xtm.title")}</h1>
        <Button
          variant="ghost"
          size="icon"
          className="h-8 w-8 text-white/50 hover:text-white hover:bg-white/10 rounded-full"
          onClick={start}
          title="Start Tour"
        >
          <HelpCircle className="h-5 w-5" />
        </Button>
      </div>

      <Tabs
        value={activeTab}
        onValueChange={setActiveTab}
        className="space-y-6"
      >
        <div className="md:hidden">
          <Select value={activeTab} onValueChange={setActiveTab}>
            <SelectTrigger className="w-full">
              <SelectValue
                placeholder={t(
                  "admin.xtm.sections.selectSection",
                  "Select section"
                )}
              />
            </SelectTrigger>
            <SelectContent className="bg-black text-white">
              <SelectItem value="deception-probability">
                {t(
                  "admin.xtm.sections.deceptionProbability",
                  "Deception Probability"
                )}
              </SelectItem>
              <SelectItem value="hidden-emotions">
                {t(
                  "admin.xtm.sections.hiddenEmotions.title",
                  "Hidden Emotions"
                )}
              </SelectItem>
              <SelectItem value="stress-confidence-dynamics">
                {t(
                  "admin.xtm.sections.stressConfidence",
                  "Stress/Confidence Dynamics"
                )}
              </SelectItem>
              <SelectItem value="objection-authenticity">
                {t(
                  "admin.xtm.sections.objectionAuthenticity",
                  "Objection Authenticity"
                )}
              </SelectItem>
            </SelectContent>
          </Select>
        </div>
        <TabsList
          className="hidden bg-transparent rounded-none border-b w-full justify-start px-0 pb-5 gap-5 md:flex"
          data-tour="xtm-tabs"
        >
          <TabsTrigger
            className="p-4 data-[state=active]:border-b-2 data-[state=active]:bg-transparent data-[state=active]:rounded-none data-[state=active]:text-amber-400 data-[state=active]:border-b-amber-400 text-sm px-0 font-semibold"
            value="deception-probability"
          >
            {t(
              "admin.xtm.sections.deceptionProbability",
              "Deception Probability"
            )}
          </TabsTrigger>
          <TabsTrigger
            className="p-4 data-[state=active]:border-b-2 data-[state=active]:bg-transparent data-[state=active]:rounded-none data-[state=active]:text-amber-400 data-[state=active]:border-b-amber-400 text-sm px-0 font-semibold"
            value="hidden-emotions"
          >
            {t("admin.xtm.sections.hiddenEmotions.title", "Hidden Emotions")}
          </TabsTrigger>
          <TabsTrigger
            className="p-4 data-[state=active]:border-b-2 data-[state=active]:bg-transparent data-[state=active]:rounded-none data-[state=active]:text-amber-400 data-[state=active]:border-b-amber-400 text-sm px-0 font-semibold"
            value="stress-confidence-dynamics"
          >
            {t(
              "admin.xtm.sections.stressConfidence",
              "Stress/Confidence Dynamics"
            )}
          </TabsTrigger>
          <TabsTrigger
            className="p-4 data-[state=active]:border-b-2 data-[state=active]:bg-transparent data-[state=active]:rounded-none data-[state=active]:text-amber-400 data-[state=active]:border-b-amber-400 text-sm px-0 font-semibold"
            value="objection-authenticity"
          >
            {t(
              "admin.xtm.sections.objectionAuthenticity",
              "Objection Authenticity"
            )}
          </TabsTrigger>
        </TabsList>
        <Card
          className="bg-transparent border border-gray-700/40 overflow-hidden"
          data-tour="xtm-video"
        >
          <CardContent className="p-0">
            {conversationId && <VideoComp conversationId={conversationId} />}
          </CardContent>
        </Card>
        <div data-tour="xtm-content">
          {conversationId && (
            <>
              <TabsContent value="deception-probability">
                <DeceptionProbability conversationId={conversationId} />
              </TabsContent>
              <TabsContent value="hidden-emotions">
                <HiddenEmotions conversationId={conversationId} />
              </TabsContent>
              <TabsContent value="stress-confidence-dynamics">
                <StressConfidenceDetection conversationId={conversationId} />
              </TabsContent>
              <TabsContent value="objection-authenticity">
                <ObjectionAuthenticity conversationId={conversationId} />
              </TabsContent>
            </>
          )}
        </div>
      </Tabs>
    </div>
  );
}

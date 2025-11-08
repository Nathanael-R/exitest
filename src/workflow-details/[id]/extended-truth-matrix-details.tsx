import DeceptionProbability from "@/components/extended-truth-matrix/components/deception-probability";
import HiddenEmotions from "@/components/extended-truth-matrix/components/hidden-emotions";
import ObjectionAuthenticity from "@/components/extended-truth-matrix/components/objection-authenticity";
import StressConfidenceDetection from "@/components/extended-truth-matrix/components/stress-dynamics";
import { Card, CardContent } from "@/components/ui/card";
import PageBreadcrumb from "@/components/ui/page-breadcrumb";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { VideoComp } from "@/components/video-comp";
import { useState } from "react";
import { useTranslation } from "react-i18next";
import { useParams } from "react-router-dom";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

export default function ExtendedTruthMatrixDetails() {
  const { conversationId } = useParams<{ conversationId: string }>();
  const { t } = useTranslation();
  const [activeTab, setActiveTab] = useState("deception-probability");

  return (
    <div className="p-2 md:py-12 space-y-6 w-full">
      <PageBreadcrumb
        conversationId={conversationId}
        pageName={t("admin.xtm.title")}
        pageHref="/extended-truth-matrix"
        sessionLabel={t("admin.xtm.sessionLabel")}
      />
      <h1 className="text-2xl">{t("admin.xtm.title")}</h1>
      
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
        <TabsList className="hidden bg-transparent rounded-none border-b w-full justify-start px-0 pb-5 gap-5 md:flex">
          <TabsTrigger
            className="p-4 data-[state=active]:border-b-2 data-[state=active]:bg-transparent data-[state=active]:rounded-none data-[state=active]:text-amber-400 data-[state=active]:border-b-amber-400 text-sm px-0 font-semibold"
            value="deception-probability"
          >
            {t("admin.xtm.sections.deceptionProbability", "Deception Probability")}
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
            {t("admin.xtm.sections.stressConfidence", "Stress/Confidence Dynamics")}
          </TabsTrigger>
          <TabsTrigger
            className="p-4 data-[state=active]:border-b-2 data-[state=active]:bg-transparent data-[state=active]:rounded-none data-[state=active]:text-amber-400 data-[state=active]:border-b-amber-400 text-sm px-0 font-semibold"
            value="objection-authenticity"
          >
            {t("admin.xtm.sections.objectionAuthenticity", "Objection Authenticity")}
          </TabsTrigger>
        </TabsList>
        <Card className="bg-transparent border border-gray-700/40 overflow-hidden">
          <CardContent className="p-0">
            {
              conversationId && <VideoComp conversationId={conversationId} />
            }
          </CardContent>
        </Card>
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
      </Tabs>
    </div>
  );
}

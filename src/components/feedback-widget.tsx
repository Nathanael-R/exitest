import { useState } from "react";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import {
  MessageSquarePlus,
  Sparkles,
  History,
  Star,
  Bot,
  X,
  Map,
} from "lucide-react";
import { ChangelogTab } from "./feedback/changelog-tab";
import { FeatureRequestTab } from "./feedback/feature-request-tab";
import { SurveyTab } from "./feedback/survey-tab";
import { useTranslation } from "react-i18next";

export default function FloatingWidgetMenu() {
  const [isFeedbackOpen, setIsFeedbackOpen] = useState(false);
  const [isAssistantOpen, setIsAssistantOpen] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [activeTab, setActiveTab] = useState("changelog");
  const { t } = useTranslation()
  return (
    <>
      <div className="fixed bottom-12 right-6 z-50 flex flex-col items-end gap-3">
        {isMenuOpen && (
          <>
            <div className="group flex items-center gap-3 animate-in slide-in-from-bottom-2 fade-in duration-200">
              <span className="bg-black/80 text-white text-xs px-2 py-1 rounded opacity-100 md:opacity-0 md:group-hover:opacity-100 transition-opacity whitespace-nowrap backdrop-blur-md border border-white/10">
                {t("exploreTab.assistant")}
              </span>
              <Button
                className="h-10 w-10 rounded-full bg-black/60 backdrop-blur-md border border-white/10 shadow-lg hover:bg-black/80 transition-all duration-300"
                size="icon"
                onClick={() => {
                  setIsAssistantOpen(true);
                  setIsMenuOpen(false);
                }}
              >
                <Bot className="h-4 w-4 text-white/80" />
              </Button>
            </div>

            <div className="group flex items-center gap-3 animate-in slide-in-from-bottom-1 fade-in duration-200">
              <span className="bg-black/80 text-white text-xs px-2 py-1 rounded opacity-100 md:opacity-0 md:group-hover:opacity-100 transition-opacity whitespace-nowrap backdrop-blur-md border border-white/10">
                {t("exploreTab.feedback.title")}
              </span>
              <Button
                className="h-10 w-10 rounded-full bg-black/60 backdrop-blur-md border border-white/10 shadow-lg hover:bg-black/80 transition-all duration-300"
                size="icon"
                onClick={() => {
                  setIsFeedbackOpen(true);
                  setIsMenuOpen(false);
                }}
              >
                <MessageSquarePlus className="h-4 w-4 text-white/80" />
              </Button>
            </div>
          </>
        )}

        <Button
          className={`h-12 rounded-full bg-transparent backdrop-blur-xl border border-white/50  hover:shadow-[0_0_25px_rgba(139,92,246,0.7)] transition-all duration-300 ${
            isMenuOpen ? "w-12 px-0 rotate-90" : "w-auto px-5"
          }`}
          onClick={() => setIsMenuOpen(!isMenuOpen)}
        >
          <Map
            className={`h-5 w-5 text-white transition-all duration-300 ${
              isMenuOpen
                ? "rotate-90 scale-0 opacity-0 absolute"
                : "scale-100 opacity-100"
            }`}
          />
          <span
            className={`text-white font-orbitron font-bold tracking-wider whitespace-nowrap overflow-hidden transition-all duration-300 ${
              isMenuOpen
                ? "max-w-0 opacity-0 ml-0"
                : "max-w-[150px] opacity-100 ml-2"
            }`}
          >
            {t("exploreTab.title")}
          </span>
          <X
            className={`h-5 w-5 text-white transition-all duration-300 absolute ${
              isMenuOpen
                ? "scale-100 opacity-100 rotate-0"
                : "scale-0 opacity-0 -rotate-90"
            }`}
          />
        </Button>
      </div>

      <Dialog open={isFeedbackOpen} onOpenChange={setIsFeedbackOpen}>
        <DialogContent className="sm:max-w-[500px] bg-black/80 border-white/10 text-white backdrop-blur-2xl shadow-[0_0_50px_rgba(0,0,0,0.5),inset_0_0_20px_rgba(255,255,255,0.02)]">
          <DialogHeader>
            <DialogTitle className="text-xl font-bold text-white drop-shadow-[0_0_10px_rgba(255,255,255,0.3)]">
              {t("exploreTab.feedback.title")}
            </DialogTitle>
          </DialogHeader>

          <Tabs
            value={activeTab}
            onValueChange={setActiveTab}
            className="w-full mt-4"
          >
            <TabsList className="w-full grid grid-cols-3 bg-black/40 border border-white/5 rounded-lg p-1 backdrop-blur-md">
              <TabsTrigger
                value="changelog"
                className="data-[state=active]:bg-white/10 data-[state=active]:text-white data-[state=active]:border-white/10 data-[state=active]:shadow-[0_0_15px_rgba(255,255,255,0.05)] transition-all duration-300 rounded-md border border-transparent"
              >
                <History className="w-4 h-4 mr-2" />
                {t("exploreTab.feedback.tabs.changelog.title")}
              </TabsTrigger>
              <TabsTrigger
                value="feature"
                className="data-[state=active]:bg-white/10 data-[state=active]:text-white data-[state=active]:border-white/10 data-[state=active]:shadow-[0_0_15px_rgba(255,255,255,0.05)] transition-all duration-300 rounded-md border border-transparent"
              >
                <Sparkles className="w-4 h-4 mr-2" />
                {t("exploreTab.feedback.tabs.featureRequest.title")}
              </TabsTrigger>
              <TabsTrigger
                value="feedback"
                className="data-[state=active]:bg-white/10 data-[state=active]:text-white data-[state=active]:border-white/10 data-[state=active]:shadow-[0_0_15px_rgba(255,255,255,0.05)] transition-all duration-300 rounded-md border border-transparent"
              >
                <Star className="w-4 h-4 mr-2" />
                {t("exploreTab.feedback.tabs.survey.title")}
              </TabsTrigger>
            </TabsList>

            <TabsContent value="changelog" className="mt-6">
              <ChangelogTab />
            </TabsContent>

            <TabsContent value="feature" className="mt-6">
              <FeatureRequestTab />
            </TabsContent>

            <TabsContent value="feedback" className="mt-6">
              <SurveyTab />
            </TabsContent>
          </Tabs>
        </DialogContent>
      </Dialog>

      <Dialog open={isAssistantOpen} onOpenChange={setIsAssistantOpen}>
        <DialogContent className="sm:max-w-[400px] h-[650px] bg-black/80 border-white/10 text-white backdrop-blur-2xl shadow-[0_0_50px_rgba(0,0,0,0.5),inset_0_0_20px_rgba(255,255,255,0.02)] p-0 overflow-hidden">
          <style>{`
            elevenlabs-convai::part(widget),
            elevenlabs-convai::part(window),
            elevenlabs-convai::part(chat),
            elevenlabs-convai::part(container) {
              height: 100%;
              width: 100%;
              border: none;
              background: transparent;
            }
          `}</style>
          {/* @ts-ignore */}
          <elevenlabs-convai agent-id="agent_6401kagvpg9jfjx80feczda8ntce"></elevenlabs-convai>
        </DialogContent>
      </Dialog>
    </>
  );
}

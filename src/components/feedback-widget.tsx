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
  Plus,
  Layout,
} from "lucide-react";
import { toast } from "sonner";
import { cn } from "@/lib/utils";
import { ChangelogTab } from "./feedback/changelog-tab";
import { FeatureRequestTab } from "./feedback/feature-request-tab";
import { SurveyTab } from "./feedback/survey-tab";

export default function FloatingWidgetMenu() {
  const [open, setOpen] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [activeTab, setActiveTab] = useState("changelog");

  return (
    <>
      <div className="fixed bottom-6 right-6 z-50 flex flex-col items-center gap-4">
        <div
          className={cn(
            "flex flex-col gap-3 transition-all duration-300 ease-out",
            isMenuOpen
              ? "opacity-100 translate-y-0"
              : "opacity-0 translate-y-10 pointer-events-none"
          )}
        >
          <div className="relative group flex items-center justify-end">
            <span className="absolute right-14 bg-black/80 text-white text-xs px-2 py-1 rounded opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap backdrop-blur-md border border-white/10">
              New Widget
            </span>
            <Button
              className="h-12 w-12 rounded-full bg-black/60 backdrop-blur-md border border-white/10 shadow-lg hover:bg-black/80 transition-all duration-300"
              size="icon"
              onClick={() =>
                toast.info("Coming soon!", {
                  description: "This widget is under construction.",
                })
              }
            >
              <Layout className="h-5 w-5 text-white/80" />
            </Button>
          </div>

          <div className="relative group flex items-center justify-end">
            <span className="absolute right-14 bg-black/80 text-white text-xs px-2 py-1 rounded opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap backdrop-blur-md border border-white/10">
              Feedback
            </span>
            <Button
              className="h-12 w-12 rounded-full bg-black/60 backdrop-blur-md border border-white/10 shadow-lg hover:bg-black/80 transition-all duration-300"
              size="icon"
              onClick={() => {
                setOpen(true);
                setIsMenuOpen(false);
              }}
            >
              <MessageSquarePlus className="h-5 w-5 text-white/80" />
            </Button>
          </div>
        </div>

        <Button
          className={cn(
            "h-14 w-14 rounded-full shadow-[0_0_20px_rgba(124,58,237,0.5)] hover:shadow-[0_0_35px_rgba(124,58,237,0.8)] border border-white/20 transition-all duration-300 z-50",
            isMenuOpen
              ? "bg-black/80 rotate-45"
              : "bg-gradient-to-br from-violet-600 to-indigo-600 hover:scale-110"
          )}
          size="icon"
          onClick={() => setIsMenuOpen(!isMenuOpen)}
        >
          <Plus className="h-7 w-7 text-white transition-transform duration-300" />
        </Button>
      </div>

      <Dialog open={open} onOpenChange={setOpen}>
        <DialogContent className="sm:max-w-[500px] bg-black/80 border-white/10 text-white backdrop-blur-2xl shadow-[0_0_50px_rgba(0,0,0,0.5),inset_0_0_20px_rgba(255,255,255,0.02)]">
          <DialogHeader>
            <DialogTitle className="text-xl font-bold text-white drop-shadow-[0_0_10px_rgba(255,255,255,0.3)]">
              Feedback & Updates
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
                Updates
              </TabsTrigger>
              <TabsTrigger
                value="feature"
                className="data-[state=active]:bg-white/10 data-[state=active]:text-white data-[state=active]:border-white/10 data-[state=active]:shadow-[0_0_15px_rgba(255,255,255,0.05)] transition-all duration-300 rounded-md border border-transparent"
              >
                <Sparkles className="w-4 h-4 mr-2" />
                Request
              </TabsTrigger>
              <TabsTrigger
                value="feedback"
                className="data-[state=active]:bg-white/10 data-[state=active]:text-white data-[state=active]:border-white/10 data-[state=active]:shadow-[0_0_15px_rgba(255,255,255,0.05)] transition-all duration-300 rounded-md border border-transparent"
              >
                <Star className="w-4 h-4 mr-2" />
                Survey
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
    </>
  );
}

import DeceptionProbability from "@/components/extended-truth-matrix/components/deception-probability";
import HiddenEmotions from "@/components/extended-truth-matrix/components/hidden-emotions";
import StressConfidenceDetection from "@/components/extended-truth-matrix/components/stress-dynamics";
import { Card, CardContent } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { useParams } from "react-router-dom";

export default function ExtendedTruthMatrixDetails() {
  const { conversationId } = useParams<{ conversationId: string }>();

  return (
    <div className="p-5 md:py-12 space-y-6">
      <h1>Extended Truth Matrix</h1>
      <Tabs defaultValue="deception-probability" className="space-y-6">
        <TabsList className="bg-transparent rounded-none border-b w-full flex justify-start px-0 pb-5 gap-5">
          <TabsTrigger
            className="p-4 data-[state=active]:border-b-2 data-[state=active]:bg-transparent data-[state=active]:rounded-none data-[state=active]:text-amber-400 data-[state=active]:border-b-amber-400 text-sm px-0 font-semibold"
            value="deception-probability"
          >
            Deception Probability
          </TabsTrigger>
          <TabsTrigger
            className="p-4 data-[state=active]:border-b-2 data-[state=active]:bg-transparent data-[state=active]:rounded-none data-[state=active]:text-amber-400 data-[state=active]:border-b-amber-400 text-sm px-0 font-semibold"
            value="hidden-emotions"
          >
            Hidden Emotions
          </TabsTrigger>
          <TabsTrigger
            className="p-4 data-[state=active]:border-b-2 data-[state=active]:bg-transparent data-[state=active]:rounded-none data-[state=active]:text-amber-400 data-[state=active]:border-b-amber-400 text-sm px-0 font-semibold"
            value="stress-confidence-dynamics"
          >
            Stress/Confidence Dynamics
          </TabsTrigger>
        </TabsList>
        <Card className="bg-transparent border border-gray-700/40 overflow-hidden">
          <CardContent className="p-0">
            <div className="w-full h-80 bg-black/60 flex items-center justify-center text-gray-400">
              Video Player Placeholder
            </div>
            <div className="p-4">
              <div className="w-full h-12 bg-gray-900/40 rounded flex items-center px-3">
                <div className="flex-1">
                  <div className="h-2 bg-gray-700 rounded w-full relative">
                    <div className="absolute inset-y-0 left-0 w-1 bg-white rounded-sm" />
                  </div>
                </div>
              </div>
            </div>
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
          </>
        )}
      </Tabs>
    </div>
  );
}

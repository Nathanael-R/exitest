import {
  useFollowUp,
  useObjectionAnalysis,
  useWaveform,
} from "@/data/hooks/useSalesObjection";
import { FollowUpFlows } from "./follow-up-flows";
import { ObjectionAnalysis } from "./objection-analysis";
import { WaveformSection } from "./WaveformSection";
import { Card, CardContent } from "../ui/card";
import { VideoComp } from "../video-comp";

export interface WaveformData {
  _id: string;
  conversationId: string;
  output: Array<{
    action: string;
    triggeredBy: string[];
    timestamp: string;
    contextNote: string;
  }>;
}

export interface WaveformItem {
  action: string;
  triggeredBy: string[];
  timestamp: string;
  contextNote: string;
}

interface SaleObjectionDetailContentProps {
  selectedSections: string[];
  conversationId?: string;
}

const LoadingIndicator = () => (
  <div className="flex items-center justify-center p-8">
    <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-500"></div>
  </div>
);

const ErrorMessage = ({ message }: { message: string }) => (
  <div className="p-4 bg-red-500/10 border border-red-500/20 rounded-lg text-red-400">
    {message}
  </div>
);

export default function SaleObjectionDetailsContent({
  selectedSections = [],
  conversationId,
}: SaleObjectionDetailContentProps) {
  const waveformQuery = useWaveform(
    conversationId,
    selectedSections.includes("4.1")
  );
  const followUpQuery = useFollowUp(
    conversationId,
    selectedSections.includes("4.4")
  );
  const objectionQuery = useObjectionAnalysis(
    conversationId,
    selectedSections.includes("4.3")
  );

  return (
    <div className="min-h-screen text-white p-0 md:p-0">
      <Card className="bg-transparent border border-gray-700/40 overflow-hidden">
        <CardContent className="p-0">
          {conversationId && <VideoComp conversationId={conversationId} />}
        </CardContent>
      </Card>
      <div className=" mx-auto space-y-6">
        {/* Waveform Section - 4.1 */}
        {selectedSections.includes("4.1") && (
          <div className="mb-8">
            {waveformQuery.isLoading && <LoadingIndicator />}
            {waveformQuery.isError && (
              <ErrorMessage message={(waveformQuery.error as Error).message} />
            )}
            {waveformQuery.isSuccess && (
              <WaveformSection data={waveformQuery.data || []} />
            )}
          </div>
        )}

        {/* Automation Configuration - 4.4 */}
        {selectedSections.includes("4.4") && (
          <div className="w-full backdrop-blur-md bg-white/5 border border-white/20 rounded-2xl p-6">
            <div className="flex items-center justify-between mb-4">
              {/* <h2 className="text-lg font-semibold">
                Automation Configuration
              </h2> */}
            </div>
            {followUpQuery.isLoading && <LoadingIndicator />}
            {followUpQuery.isError && (
              <ErrorMessage message={(followUpQuery.error as Error).message} />
            )}
            {followUpQuery.isSuccess && (
              <FollowUpFlows
                data={followUpQuery.data}
                loading={false}
                error={null}
              />
            )}
          </div>
        )}

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          {/* Objection Analysis - 4.3 - Takes 8 columns on desktop */}
          {selectedSections.includes("4.3") && (
            <div className="lg:col-span-12 w-full backdrop-blur-md bg-white/5 border border-white/20 rounded-2xl p-6">
              <ObjectionAnalysis
                data={objectionQuery.data || []}
                loading={objectionQuery.isLoading}
                error={
                  objectionQuery.isError
                    ? (objectionQuery.error as Error).message
                    : null
                }
              />
            </div>
          )}

          {/* Empty space to maintain grid structure */}
          {selectedSections.includes("4.3") && (
            <div className="lg:col-span-4"></div>
          )}
        </div>
      </div>
    </div>
  );
}

"use client";

import { BodyLanguageCoaching } from "./BodyLanguageCoaching";
import { DetectionUncertainty } from "./DetectionUncertainty";
import { PersonalizedLearningFlow } from "./PersonalizedLearningFlow";
import { SalesEmotionalChart } from "./sales-emotional-chart";

interface TrainingAndLearningDetailContentProps {
  selectedSections: string[];
  conversationId?: string;
}

export function TrainingAndLearningDetailsContent({
  selectedSections = [],
  conversationId,
}: TrainingAndLearningDetailContentProps) {
  return (
    <div className="min-h-screen text-white ">
      {/* Body Language Coaching - Section 8.1 */}
      {selectedSections.includes("8.1") && conversationId && (
        <BodyLanguageCoaching conversationId={conversationId} />
      )}
      {/* Real-Time Feedback Chart - Section 8.2
      {selectedSections.includes("8.2") && <RealTimeFeedbackChart />} */}
      {/* Detection of Uncertainty - Section 8.3 */}
      {selectedSections.includes("8.3") && conversationId && (
        <DetectionUncertainty conversationId={conversationId} />
      )}
      {/* Bottom Tables - Sections 8.4 & 8.5 */}
      {selectedSections.some((section) => ["8.4", "8.5"].includes(section)) && (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {selectedSections.includes("8.4") && conversationId && (
            <PersonalizedLearningFlow conversationId={conversationId} />
          )}

          {/* Sales Calibration - Section 8.5 */}
          {selectedSections.includes("8.5") && conversationId && (
            <SalesEmotionalChart conversationId={conversationId} />
          )}
        </div>
      )}
    </div>
  );
}

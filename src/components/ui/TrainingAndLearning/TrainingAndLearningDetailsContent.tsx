"use client";

import { useState, useEffect } from "react";
import { Settings } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { BodyLanguageCoaching } from "./BodyLanguageCoaching";
import { PersonalizedLearningFlow } from "./PersonalizedLearningFlow";
import { RealTimeFeedbackChart, SalesEmotionalChart } from "./FeedbackCharts";
import { DetectionUncertainty } from "./DetectionUncertainty";
import {
  RadarChart,
  PolarGrid,
  PolarAngleAxis,
  PolarRadiusAxis,
  Radar,
  ResponsiveContainer,
} from "recharts";

type LoadingState = "idle" | "loading" | "succeeded" | "failed";

interface TrainingAndLearningDetailContentProps {
  selectedSections: string[];
  conversationId?: string;
}

// Data for the real-time feedback chart
const feedbackData = [
  { time: "00:00", posture: 80, tone: 30, expression: 25 },
  { time: "01:00", posture: 85, tone: 45, expression: 30 },
  { time: "02:00", posture: 60, tone: 65, expression: 35 },
  { time: "03:00", posture: 75, tone: 55, expression: 40 },
  { time: "04:00", posture: 70, tone: 50, expression: 45 },
];

// Data for sales calibration bar chart
const salesData = [
  { name: "Tone adjustment", value: 45 },
  { name: "Eye contact fix", value: 65 },
  { name: "Expression change", value: 55 },
];

// Data for radar chart
const radarData = [
  { subject: "Low Confidence", A: 60, fullMark: 100 },
  { subject: "Medium Confidence", A: 40, fullMark: 100 },
  { subject: "High Confidence", A: 20, fullMark: 100 },
];

// Custom tooltip for the line chart
const CustomTooltip = ({ active, payload, label }: any) => {
  if (active && payload && payload.length) {
    return (
      <div className="bg-gray-800 border border-gray-600 rounded-lg p-3 shadow-lg">
        <p className="text-white text-sm">User is noticed to be slouching</p>
      </div>
    );
  }
  return null;
};

const LoadingIndicator = () => (
  <div className="flex items-center justify-center p-4">
    <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-gray-900"></div>
  </div>
);

const ErrorMessage = ({ message }: { message: string }) => (
  <div className="bg-red-50 border-l-4 border-red-400 p-4">
    <div className="flex">
      <div className="flex-shrink-0">
        <svg className="h-5 w-5 text-red-400" fill="currentColor" viewBox="0 0 20 20">
          <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zM8.707 7.293a1 1 0 00-1.414 1.414L8.586 10l-1.293 1.293a1 1 0 101.414 1.414L10 11.414l1.293 1.293a1 1 0 001.414-1.414L11.414 10l1.293-1.293a1 1 0 00-1.414-1.414L10 8.586 8.707 7.293z" clipRule="evenodd" />
        </svg>
      </div>
      <div className="ml-3">
        <p className="text-sm text-red-700">{message}</p>
      </div>
    </div>
  </div>
);

export function TrainingAndLearningDetailsContent({
  selectedSections = [],
  conversationId,
}: TrainingAndLearningDetailContentProps) {
  const [loading, setLoading] = useState<LoadingState>('loading');
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    // Simulate data loading
    const timer = setTimeout(() => {
      setLoading('succeeded');
    }, 1000);

    return () => clearTimeout(timer);
  }, [conversationId]);

  if (loading === 'loading') {
    return <LoadingIndicator />;
  }

  if (error) {
    return <ErrorMessage message={error} />;
  }

  return (
    <div className="min-h-screen text-white ">
      {/* Body Language Coaching - Section 8.1 */}
      {selectedSections.includes("8.1") && conversationId && (
        <BodyLanguageCoaching conversationId={conversationId} />
      )}

      {/* Real-Time Feedback Chart - Section 8.2 */}
      {/* {selectedSections.includes("8.2") && <RealTimeFeedbackChart />} */}

      {/* Detection of Uncertainty - Section 8.3 */}
      {selectedSections.includes("8.3") && conversationId && (
        <DetectionUncertainty conversationId={conversationId} />
      )}

      {/* Bottom Tables - Sections 8.4 & 8.5 */}
      {selectedSections.some(section => ["8.4", "8.5"].includes(section)) && (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Personalized Learning Flow - Section 8.4 */}
          {/* {selectedSections.includes("8.4") && conversationId && (
            <PersonalizedLearningFlow conversationId={conversationId} />
          )} */}

          {/* Sales Calibration - Section 8.5 */}
          {selectedSections.includes("8.5") && conversationId && <SalesEmotionalChart conversationId={conversationId} />}
        </div>
      )}
    </div>
  );
}

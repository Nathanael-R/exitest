"use client";

import { useState, useEffect } from "react";
import {
  PolarGrid,
  PolarAngleAxis,
  PolarRadiusAxis,
  Radar,
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  ResponsiveContainer,
} from "recharts";
import { EmotionalIntensityChart } from "./EmotionalIntensityChart";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { StressAnxietyChart } from "./StressAnxietyChart";
import { EmotionalPatternsChart } from "./EmotionalPatternsChart";
import { LongTermProgressChart } from "./LongTermProgressChart";
import { PromptSuggestions } from "./PromptSuggestions";

type LoadingState = "idle" | "loading" | "succeeded" | "failed";

interface ApiState<T> {
  data: T | null;
  status: LoadingState;
  error: string | null;
}

interface NeedsObjectionsIdeas {
  needs: string[];
  objections: string[];
  ideas: string[];
}

// This data is now handled by the StressAnxietyChart component

// Data for long-term progress tracking
const progressData = [
  { session: 1, bodyLanguage: 80, posture: 70, presence: 60, warning: 40 },
  { session: 2, bodyLanguage: 60, posture: 50, presence: 45, warning: 30 },
  { session: 3, bodyLanguage: 75, posture: 65, presence: 55, warning: 35 },
  { session: 4, bodyLanguage: 70, posture: 60, presence: 50, warning: 25 },
];

// Data for radar charts
const familyData = [
  { emotion: "sad", value: 30 },
  { emotion: "excited", value: 60 },
  { emotion: "scared", value: 20 },
  { emotion: "confused", value: 40 },
  { emotion: "disappointed", value: 25 },
];

const financeData = [
  { emotion: "sad", value: 40 },
  { emotion: "excited", value: 20 },
  { emotion: "scared", value: 70 },
  { emotion: "confused", value: 80 },
  { emotion: "disappointed", value: 60 },
];

const childrenData = [
  { emotion: "sad", value: 20 },
  { emotion: "excited", value: 85 },
  { emotion: "scared", value: 15 },
  { emotion: "confused", value: 30 },
  { emotion: "disappointed", value: 25 },
];

interface TherapyDashboardProps {
  conversationId?: string;
}

export default function TherapyDashboard({
  conversationId,
  
}: TherapyDashboardProps) {
  const [selectedSections, setSelectedSections] = useState<string[]>([
    "7.1",
    "7.2",
    "7.3",
    "7.4.2",
    "7.5",
    "7.6",
  ]);

  // State for needs, objections, ideas data
  const [needsData, setNeedsData] = useState<ApiState<NeedsObjectionsIdeas>>({
    data: null,
    status: "idle",
    error: null,
  });
  
  // Get sessionNumber from URL parameters
  const [sessionNumber, setSessionNumber] = useState(1);
  
  useEffect(() => {
    // This will only run on the client side
    if (typeof window !== 'undefined') {
      const params = new URLSearchParams(window.location.search);
      const sessionParam = params.get('session');
      if (sessionParam) {
        const sessionNum = parseInt(sessionParam, 10);
        if (!isNaN(sessionNum)) {
          setSessionNumber(sessionNum);
        }
      }
    }
  }, []);

  
  // Simulate data loading
  useEffect(() => {
    const fetchNeedsData = async () => {
      setNeedsData((prev) => ({ ...prev, status: "loading" }));
      try {
        // Simulate API call
        await new Promise((resolve) => setTimeout(resolve, 1000));

        // Mock data - replace with actual API call
        const mockData: NeedsObjectionsIdeas = {
          needs: [
            "Need for better communication with family members",
            "Need to address financial stress",
            "Need for personal time and space",
          ],
          objections: [
            "Resistance to discussing past trauma",
            "Discomfort with certain therapeutic exercises",
            "Skepticism about therapy effectiveness",
          ],
          ideas: [
            "Try family therapy sessions",
            "Explore stress management techniques",
            "Develop a personal wellness plan",
          ],
        };

        setNeedsData({
          data: mockData,
          status: "succeeded",
          error: null,
        });
      } catch (error) {
        setNeedsData({
          data: null,
          status: "failed",
          error: error instanceof Error ? error.message : "Failed to load data",
        });
      }
    };

    fetchNeedsData();
  }, []);

  return (
    <div className="min-h-screen text-white ">
      {/* Chart 7.1 - Detection of Stress, Anxiety, or Defensive Behavior */}
      {selectedSections.includes("7.1") && conversationId && (
        <StressAnxietyChart conversationId={conversationId} />
      )}
      {/* Chart 7.2 - Mapping Emotional Patterns */}
      {selectedSections.includes("7.2") && conversationId && (
        <EmotionalPatternsChart conversationId={conversationId} />
      )}
      {/* Chart 7.3 - Long-Term Emotional Progress Tracking */}
      {selectedSections.includes("7.3") && conversationId && (
        <LongTermProgressChart 
          conversationId={conversationId} 
          sessionNumber={4}
          // sessionNumber={sessionNumber}
        />
      )}
      {/* Tables Section */}
      <div className="grid grid-cols-1 lg:grid-cols-1 gap-6 mb-6">
        {/* Table 7.4.2 - Post-Session Prompt Suggestions */}
        {selectedSections.includes("7.4.2") && conversationId && (
          <PromptSuggestions conversationId={conversationId} />
        )}
      </div>

      {/* Section 7.4.1 - Extraction of needs, objections, ideas */}
      {selectedSections.includes("7.4.1") && (
        <div className="w-full border border-white/20 p-4 md:p-6 rounded-2xl backdrop-blur-md bg-white/10 mb-6">
          <h2 className="text-lg md:text-xl font-semibold mb-2 md:mb-4">
            7.4.1 – Extraction of Needs, Objections, and Ideas
          </h2>
          <p className="text-sm md:text-base text-gray-400 mb-4 md:mb-6">
            Categorizes and prioritizes key points from the therapy session.
          </p>

          {needsData.status === "loading" && (
            <div className="text-gray-400">Loading data...</div>
          )}

          {needsData.status === "failed" && (
            <div className="text-red-400">
              Error loading data: {needsData.error}
            </div>
          )}

          {needsData.status === "succeeded" && needsData.data && (
            <div className="border border-white/20 rounded-2xl overflow-hidden">
              {/* Desktop Table (hidden on mobile) */}
              <div className="hidden md:block overflow-x-auto">
                <table className="w-full">
                  <thead className="border-b border-white/20">
                    <tr>
                      <th className="px-6 py-4 text-left text-sm font-medium">
                        <div className="flex items-center">
                          <svg
                            className="w-5 h-5 mr-2"
                            fill="none"
                            stroke="currentColor"
                            viewBox="0 0 24 24"
                            xmlns="http://www.w3.org/2000/svg"
                          >
                            <path
                              strokeLinecap="round"
                              strokeLinejoin="round"
                              strokeWidth={2}
                              d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"
                            />
                          </svg>
                          Needs
                        </div>
                      </th>
                      <th className="px-6 py-4 text-left text-sm font-medium">
                        <div className="flex items-center">
                          <svg
                            className="w-5 h-5 mr-2"
                            fill="none"
                            stroke="currentColor"
                            viewBox="0 0 24 24"
                            xmlns="http://www.w3.org/2000/svg"
                          >
                            <path
                              strokeLinecap="round"
                              strokeLinejoin="round"
                              strokeWidth={2}
                              d="M6 18L18 6M6 6l12 12"
                            />
                          </svg>
                          Objections
                        </div>
                      </th>
                      <th className="px-6 py-4 text-left text-sm font-medium">
                        <div className="flex items-center">
                          <svg
                            className="w-5 h-5 mr-2"
                            fill="none"
                            stroke="currentColor"
                            viewBox="0 0 24 24"
                            xmlns="http://www.w3.org/2000/svg"
                          >
                            <path
                              strokeLinecap="round"
                              strokeLinejoin="round"
                              strokeWidth={2}
                              d="M13 10V3L4 14h7v7l9-11h-7z"
                            />
                          </svg>
                          Ideas
                        </div>
                      </th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-gray-700">
                    {Array.from({
                      length: Math.max(
                        needsData.data?.needs?.length || 0,
                        needsData.data?.objections?.length || 0,
                        needsData.data?.ideas?.length || 0
                      ),
                    }).map((_, i) => (
                      <tr key={`desktop-${i}`} className="hover:bg-gray-800/50">
                        <td className="px-6 py-3 text-sm text-gray-300">
                          {needsData.data?.needs?.[i] || ""}
                        </td>
                        <td className="px-6 py-3 text-sm text-gray-300">
                          {needsData.data?.objections?.[i] || ""}
                        </td>
                        <td className="px-6 py-3 text-sm text-gray-300">
                          {needsData.data?.ideas?.[i] || ""}
                        </td>
                      </tr>
                    ))}
                    {needsData.data?.needs?.length === 0 &&
                      needsData.data?.objections?.length === 0 &&
                      needsData.data?.ideas?.length === 0 && (
                        <tr>
                          <td
                            colSpan={3}
                            className="px-6 py-4 text-center text-gray-500"
                          >
                            No data available
                          </td>
                        </tr>
                      )}
                  </tbody>
                </table>
              </div>

              {/* Mobile View (shown only on mobile) */}
              <div className="md:hidden">
                {/* Needs Card */}
                <div className="border-b border-gray-700 p-4">
                  <div className="flex items-center mb-3">
                    <div className="bg-green-900/30 p-2 rounded-lg mr-3">
                      <svg
                        className="w-5 h-5 text-green-400"
                        fill="none"
                        stroke="currentColor"
                        viewBox="0 0 24 24"
                        xmlns="http://www.w3.org/2000/svg"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth={2}
                          d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"
                        />
                      </svg>
                    </div>
                    <h3 className="text-lg font-medium text-green-400">
                      Needs
                    </h3>
                  </div>
                  <div className="pl-11 space-y-2">
                    {needsData.data?.needs?.length > 0 ? (
                      needsData.data.needs.map((item, i) => (
                        <div
                          key={`mobile-need-${i}`}
                          className="text-gray-300 text-sm"
                        >
                          {item}
                        </div>
                      ))
                    ) : (
                      <p className="text-gray-500 text-sm">
                        No needs identified
                      </p>
                    )}
                  </div>
                </div>

                {/* Objections Card */}
                <div className="border-b border-gray-700 p-4">
                  <div className="flex items-center mb-3">
                    <div className="bg-red-900/30 p-2 rounded-lg mr-3">
                      <svg
                        className="w-5 h-5 text-red-400"
                        fill="none"
                        stroke="currentColor"
                        viewBox="0 0 24 24"
                        xmlns="http://www.w3.org/2000/svg"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth={2}
                          d="M6 18L18 6M6 6l12 12"
                        />
                      </svg>
                    </div>
                    <h3 className="text-lg font-medium text-red-400">
                      Objections
                    </h3>
                  </div>
                  <div className="pl-11 space-y-2">
                    {needsData.data?.objections?.length > 0 ? (
                      needsData.data.objections.map((item, i) => (
                        <div
                          key={`mobile-objection-${i}`}
                          className="text-gray-300 text-sm"
                        >
                          {item}
                        </div>
                      ))
                    ) : (
                      <p className="text-gray-500 text-sm">
                        No objections identified
                      </p>
                    )}
                  </div>
                </div>

                {/* Ideas Card */}
                <div className="p-4">
                  <div className="flex items-center mb-3">
                    <div className="bg-blue-900/30 p-2 rounded-lg mr-3">
                      <svg
                        className="w-5 h-5 text-blue-400"
                        fill="none"
                        stroke="currentColor"
                        viewBox="0 0 24 24"
                        xmlns="http://www.w3.org/2000/svg"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth={2}
                          d="M13 10V3L4 14h7v7l9-11h-7z"
                        />
                      </svg>
                    </div>
                    <h3 className="text-lg font-medium text-blue-400">Ideas</h3>
                  </div>
                  <div className="pl-11 space-y-2">
                    {needsData.data?.ideas?.length > 0 ? (
                      needsData.data.ideas.map((item, i) => (
                        <div
                          key={`mobile-idea-${i}`}
                          className="text-gray-300 text-sm"
                        >
                          {item}
                        </div>
                      ))
                    ) : (
                      <p className="text-gray-500 text-sm">
                        No ideas identified
                      </p>
                    )}
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>
      )}

      {/* Chart 7.5 - Emotional Intensity Clustering */}
      {selectedSections.includes("7.5") && conversationId && (
        <EmotionalIntensityChart conversationId={conversationId} />
      )}
    </div>
  );
}

"use client";

import { useState, useEffect } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";

type LoadingState = "idle" | "loading" | "succeeded" | "failed";

interface GestureFeedback {
  timestamp: string;
  gesture: string;
  tip: string;
  severity: string;
}

interface BodyLanguageData {
  _id: string;
  conversationId: string;
  result: GestureFeedback[];
}

export function BodyLanguageCoaching({ conversationId }: { conversationId: string }) {
  const [data, setData] = useState<BodyLanguageData | null>(null);
  const [status, setStatus] = useState<LoadingState>("idle");
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchData = async () => {
      if (!conversationId) return;
      
      setStatus("loading");
      setError(null);
      
      try {
        const response = await fetch(
          "https://n8n-nzgas-u27047.vm.elestio.app/webhook/cb815552-cacb-44fe-9a16-9b70b3ecd555",
          {
            method: "POST",
            headers: {
              "Content-Type": "application/json",
            },
            body: JSON.stringify({ conversationId }),
          }
        );

        if (!response.ok) {
          throw new Error(`HTTP error! status: ${response.status}`);
        }

        // Check if response has content
        const responseText = await response.text();
        if (!responseText.trim()) {
          throw new Error('Empty response received from server');
        }

        // Parse JSON manually to handle potential parsing errors
        let result;
        try {
          result = JSON.parse(responseText);
        } catch (parseError) {
          console.error('Failed to parse JSON response:', responseText);
          throw new Error('Invalid JSON response from server');
        }

        // Validate response structure
        if (!result || !Array.isArray(result.result)) {
          console.error('Invalid response structure:', result);
          throw new Error('Invalid response format from server');
        }

        setData(result);
        setStatus("succeeded");
      } catch (err) {
        console.error("Error fetching body language data:", err);
        const errorMessage = err instanceof Error ? err.message : "An unknown error occurred";
        setError(errorMessage);
        setStatus("failed");
      }
    };

    fetchData();
  }, [conversationId]);

  const formatTime = (timestamp: string) => {
    // Return the timestamp as-is since it's already in HH:MM:SS format
    return timestamp;
  };

  const formatSeverity = (severity: string) => {
    return severity?.charAt(0).toUpperCase() + severity?.slice(1);
  };

  if (status === "loading") {
    return (
      <Card className="w-full backdrop-blur-md bg-white/5 border border-white/20 rounded-2xl p-6 mb-6">
        <CardContent className="flex items-center justify-center h-32">
          <div className="animate-pulse text-gray-400">Loading body language data...</div>
        </CardContent>
      </Card>
    );
  }

  if (status === "failed") {
    return (
      <Card className="w-full backdrop-blur-md bg-white/5 border border-red-500/20 rounded-2xl p-6 mb-6">
        <CardContent className="text-red-400">
          Error loading body language data: {error}
        </CardContent>
      </Card>
    );
  }

  if (!data?.result?.length) {
    return (
      <Card className="w-full backdrop-blur-md bg-white/5 border border-white/20 rounded-2xl p-6 mb-6">
        <CardContent className="text-gray-400">
          No body language data available for this session.
        </CardContent>
      </Card>
    );
  }

  return (
    <Card className="w-full backdrop-blur-md bg-white/5 border border-white/20 rounded-2xl overflow-hidden mb-6">
      <CardHeader className="px-4 sm:px-6 pt-4 sm:pt-6 pb-2 sm:pb-4">
        <CardTitle className="text-white text-lg sm:text-xl">8.1 – Body Language Coaching for Public Speaking</CardTitle>
      </CardHeader>
      <CardContent className="p-0">
        {/* Desktop Table View */}
        <div className="hidden md:block">
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b border-white/20">
                  <th className="text-left py-3 px-4 text-gray-300 font-medium w-[15%]">Timestamp</th>
                  <th className="text-left py-3 px-4 text-gray-300 font-medium w-[20%]">Gesture</th>
                  <th className="text-left py-3 px-4 text-gray-300 font-medium w-[15%]">Severity</th>
                  <th className="text-left py-3 px-4 text-gray-300 font-medium w-[50%]">Tip</th>
                </tr>
              </thead>
              <tbody>
                {data.result.map((item, index) => (
                  <tr key={index} className="border-b border-white/10 hover:bg-white/5 transition-colors">
                    <td className="py-3 px-4 text-gray-300 text-sm">
                      {formatTime(item.timestamp)}
                    </td>
                    <td className="py-3 px-4 text-white font-medium capitalize">
                      {item.gesture.split('_').join(' ')}
                    </td>
                    <td className="py-3 px-4">
                      <span className="text-gray-300">{formatSeverity(item.severity)}</span>
                    </td>
                    <td className="py-3 px-4 text-gray-300 text-sm">
                      {item.tip}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Mobile Card View */}
        <div className="md:hidden">
          {data.result.map((item, index) => (
            <div key={index} className="border-b border-white/10 p-4 hover:bg-white/5 transition-colors">
              <div className="flex justify-between items-start mb-2">
                <span className="text-gray-400 text-sm">
                  {formatTime(item.timestamp)}
                </span>
                <div>
                  <span className="text-gray-300">{formatSeverity(item.severity)}</span>
                </div>
              </div>
              
              <div className="mb-2">
                <h4 className="text-white font-medium text-base mb-1 capitalize">
                  {item.gesture.split('_').join(' ')}
                </h4>
                <p className="text-gray-300 text-sm">
                  {item.tip}
                </p>
              </div>
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  );
}

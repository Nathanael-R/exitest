import React, { useEffect, useState } from 'react';
import { Skeleton } from "@/components/ui/skeleton";
import { EmotionalObservastion } from "./EmotionObservastion";

interface EmotionalDataItem {
  timestamp: string;
  emotional_state: string;
  confidence: number;
}

interface EmotionalHighlightsSectionProps {
  conversationId: string;
}

export function EmotionalHighlightsSection({ conversationId }: EmotionalHighlightsSectionProps) {
  const [emotionalData, setEmotionalData] = useState<{
    status: 'idle' | 'loading' | 'succeeded' | 'failed';
    data: EmotionalDataItem[];
    error: string | null;
  }>({
    status: 'idle',
    data: [],
    error: null,
  });

  useEffect(() => {
    const fetchEmotionalData = async () => {
      if (!conversationId) return;

      try {
        setEmotionalData(prev => ({
          ...prev,
          status: 'loading',
          error: null,
        }));

        const response = await fetch(
          "https://n8n-nzgas-u27047.vm.elestio.app/webhook/dec19df7-015d-4f0c-bfe0-325b5b5b9d7e",
          {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ conversationId }),
          }
        );

        if (!response.ok) {
          const errorText = await response.text();
          if (!errorText) {
            throw new Error(
              `Server returned empty response with status: ${response.status} ${response.statusText}`
            );
          }
          throw new Error(
            `Failed to fetch emotional data: ${response.status} ${response.statusText} - ${errorText}`
          );
        }

        const contentType = response.headers.get("content-type");
        if (!contentType || !contentType.includes("application/json")) {
          const responseText = await response.text();
          console.error("Non-JSON response received:", responseText);
          throw new Error("Server returned non-JSON response");
        }

        const responseClone = response.clone();
        let data;

        try {
          data = await response.json();
        } catch (error) {
          const responseText = await responseClone.text();
          console.error("Failed to parse JSON. Response text:", responseText);
          throw new Error(
            `Failed to parse JSON response: ${error instanceof Error ? error.message : "Unknown error"
            }`
          );
        }

        if (!data) {
          console.warn("Empty response data received from server");
          setEmotionalData({
            data: [],
            status: "succeeded",
            error: null,
          });
          return;
        }

        const emotionalOutput = Array.isArray(data?.output) ? data.output : [];
        const formattedData = emotionalOutput.map((item: any) => ({
          timestamp: item.timestamp || new Date().toISOString(),
          emotional_state: item.emotional_state || "unknown",
          confidence: item.confidence || 0,
        }));

        setEmotionalData({
          data: formattedData,
          status: "succeeded",
          error: null,
        });
      } catch (err) {
        const errorMessage =
          err instanceof Error
            ? err.message
            : "An unknown error occurred while fetching emotional data";

        console.error("Error in fetchEmotionalData:", errorMessage, err);
        setEmotionalData({
          data: [],
          status: "failed",
          error: errorMessage,
        });
      }
    };

    fetchEmotionalData();
  }, [conversationId]);

  return (
    <div className="col-span-12 lg:col-span-6 border backdrop-blur-md bg-white/10 border-white/20 p-6 rounded-2xl">
      <h2 className="text-xl font-semibold mb-4">
        1.2 Emotional highlights and shifts
      </h2>
      <p className="text-gray-400 mb-6">
        Tracks emotion changes to pinpoint key engagement moments.
      </p>
      
      {emotionalData.status === "loading" && (
        <div className="space-y-2">
          {[1, 2, 3].map((i) => (
            <Skeleton key={i} className="h-16 w-full bg-white/10" />
          ))}
        </div>
      )}
      
      {emotionalData.status === "failed" && (
        <div className="text-red-400 p-2 rounded bg-red-900/30">
          {emotionalData.error || "Failed to load emotional data"}
        </div>
      )}
      
      {emotionalData.status === "succeeded" && emotionalData.data.length > 0 ? (
        <EmotionalObservastion data={emotionalData.data} />
      ) : (
        <p className="text-gray-400 italic">
          No emotional data available
        </p>
      )}
    </div>
  );
}

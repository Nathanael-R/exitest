import React, { useEffect, useState } from 'react';
import { Skeleton } from "@/components/ui/skeleton";

interface VisualSummaryItem {
  timestamp: string;
  visual_summary: string;
  formattedTime?: string;
}

interface VisualSummariesSectionProps {
  conversationId: string;
}

export function VisualSummariesSection({ conversationId }: VisualSummariesSectionProps) {
  const [visualSummaries, setVisualSummaries] = useState<{
    status: 'idle' | 'loading' | 'succeeded' | 'failed';
    data: VisualSummaryItem[];
    error: string | null;
  }>({
    status: 'idle',
    data: [],
    error: null,
  });

  useEffect(() => {
    const fetchVisualSummaries = async () => {
      if (!conversationId) return;

      try {
        setVisualSummaries(prev => ({
          ...prev,
          status: 'loading',
          error: null,
        }));

        const response = await fetch(
          "https://n8n-nzgas-u27047.vm.elestio.app/webhook/0be17074-6561-4595-8e09-3c2d18a88203",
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
            `Failed to fetch visual summaries: ${response.status} ${response.statusText} - ${errorText}`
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
            `Failed to parse JSON response: ${
              error instanceof Error ? error.message : "Unknown error"
            }`
          );
        }

        if (!data) {
          console.warn("Empty response data received from server");
          setVisualSummaries({
            data: [],
            status: "succeeded",
            error: null,
          });
          return;
        }

        const formattedData = Array.isArray(data?.output)
          ? data.output.map((item: any) => ({
              ...item,
              timestamp: item.timestamp || "00:00:00",
              visual_summary: item.visual_summary || "No summary available",
              formattedTime: item.timestamp || "--:--:--"
            }))
          : [];

        setVisualSummaries({
          data: formattedData,
          status: "succeeded",
          error: null,
        });
      } catch (err) {
        const errorMessage =
          err instanceof Error
            ? err.message
            : "An unknown error occurred while fetching visual summaries";

        console.error("Error in fetchVisualSummaries:", errorMessage, err);
        setVisualSummaries({
          data: [],
          status: "failed",
          error: errorMessage,
        });
      }
    };

    fetchVisualSummaries();
  }, [conversationId]);

  return (
    <div className="col-span-12 md:col-span-6 lg:col-span-8 border border-white/20 p-6 rounded-2xl backdrop-blur-md bg-white/10">
      <h2 className="text-xl font-semibold mb-4">1.4 Visual Summaries</h2>
      <p className="text-gray-400 mb-6">
        Creates a short, human-readable summary from signals
      </p>
      <div className="space-y-4 text-sm text-gray-300 max-h-[250px] md:max-h-[300px] lg:max-h-[300px] overflow-y-auto overflow-scroll [scrollbar-width:none] [-ms-overflow-style:none] [&::-webkit-scrollbar]:hidden">
        {visualSummaries.status === "loading" && (
          <div className="space-y-2">
            {[1, 2, 3].map((i) => (
              <Skeleton key={i} className="h-16 w-full bg-white/10" />
            ))}
          </div>
        )}
        {visualSummaries.status === "failed" && (
          <div className="text-red-400 p-2 rounded bg-red-900/30">
            {visualSummaries.error || "Failed to load visual summaries"}
          </div>
        )}
        {visualSummaries.status === "succeeded" && visualSummaries.data.length > 0 ? (
          visualSummaries.data.map((summary, index) => (
            <div
              key={index}
              className="border-b border-white/10 pb-3 last:border-0 last:pb-0"
            >
              <div className="flex items-start gap-3">
                <span className="font-mono text-xs px-2 py-1 rounded text-white/90 whitespace-nowrap mt-0.5">
                  {summary.formattedTime || "--:--:--"}
                </span>
                <span className="text-white/90 whitespace-nowrap mt-0.5"> - </span>
                <p className="flex-1">{summary.visual_summary}</p>
              </div>
            </div>
          ))
        ) : (
          <p className="text-gray-400 italic py-2">
            No visual summary data available
          </p>
        )}
      </div>
    </div>
  );
}

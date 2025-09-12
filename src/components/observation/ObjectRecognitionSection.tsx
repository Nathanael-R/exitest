import React, { useEffect, useState } from 'react';

interface BehaviorDataItem {
  timestamp: string;
  Behavior_Tag: string[];
  items: string[];
  formattedTime?: string;
}

interface ObjectRecognitionSectionProps {
  conversationId: string;
}

// Helper function to format time string
const formatTimeString = (timeStr: string) => {
  if (!timeStr) return "N/A";
  try {
    // If the time is already in HH:mm:ss format, just return it
    if (/^\d{2}:\d{2}:\d{2}$/.test(timeStr)) {
      return timeStr;
    }
    // If it's a valid date string, format just the time part
    const date = new Date(timeStr);
    if (!isNaN(date.getTime())) {
      return date.toLocaleTimeString([], {
        hour: "2-digit",
        minute: "2-digit",
        second: "2-digit",
      });
    }
    return timeStr;
  } catch (e) {
    console.error("Error formatting time:", e);
    return timeStr;
  }
};

export function ObjectRecognitionSection({ 
  conversationId 
}: ObjectRecognitionSectionProps) {
  const [behaviorData, setBehaviorData] = useState<{
    status: 'idle' | 'loading' | 'succeeded' | 'failed';
    data: BehaviorDataItem[];
    error: string | null;
  }>({
    status: 'idle',
    data: [],
    error: null,
  });

  useEffect(() => {
    const fetchBehaviorData = async () => {
      if (!conversationId) return;

      try {
        setBehaviorData(prev => ({
          ...prev,
          status: 'loading',
          error: null,
        }));

        let response;
        try {
          response = await fetch(
            "https://n8n-nzgas-u27047.vm.elestio.app/webhook/57129afe-3e4b-4259-8ff7-93dd4ab1d20d",
            {
              method: "POST",
              headers: { "Content-Type": "application/json" },
              body: JSON.stringify({ conversationId }),
            }
          );
        } catch (error) {
          console.error("Network error:", error);
          throw new Error("Network error: Failed to connect to the server");
        }

        // Check for empty response first
        const responseText = await response.text();
        if (!responseText) {
          console.warn("Empty response received from server");
          setBehaviorData({
            data: [],
            status: "succeeded",
            error: null,
          });
          return;
        }

        // Check response status
        if (!response.ok) {
          console.error("Server error:", response.status, response.statusText, responseText);
          throw new Error(
            `Failed to fetch behavior data: ${response.status} ${response.statusText}`
          );
        }

        // Parse JSON
        let data;
        try {
          data = JSON.parse(responseText);
        } catch (error) {
          console.error("Failed to parse JSON. Response text:", responseText);
          throw new Error("Failed to parse server response. The data format is invalid.");
        }

        if (!data) {
          console.warn("Empty response data received from server");
          setBehaviorData({
            data: [],
            status: "succeeded",
            error: null,
          });
          return;
        }

        if (!Array.isArray(data?.output)) {
          console.warn("Unexpected data format received. Expected array in output field.");
          setBehaviorData({
            data: [],
            status: "succeeded",
            error: null,
          });
          return;
        }

        const formattedData = data.output
          .filter((item: any) => item)
          .map((item: any) => ({
            ...item,
            timestamp: item.timestamp || new Date().toISOString(),
            Behavior_Tag: Array.isArray(item.Behavior_Tag) ? item.Behavior_Tag : [],
            items: Array.isArray(item.items) ? item.items : [],
            formattedTime: item.timestamp
              ? new Date(item.timestamp).toLocaleTimeString("en-US", {
                  hour12: false,
                  hour: "2-digit",
                  minute: "2-digit",
                  second: "2-digit",
                })
              : "--:--:--",
          }));

        setBehaviorData({
          data: formattedData,
          status: "succeeded",
          error: null,
        });
      } catch (err) {
        const errorMessage =
          err instanceof Error
            ? err.message
            : "An unknown error occurred while fetching behavior data";

        console.error("Error in fetchBehaviorData:", errorMessage, err);
        setBehaviorData({
          data: [],
          status: "failed",
          error: errorMessage,
        });
      }
    };

    fetchBehaviorData();
  }, [conversationId]);
  return (
    <div className="col-span-12 lg:col-span-6 border backdrop-blur-md bg-white/10 border-white/20 rounded-2xl p-6">
      <h2 className="text-xl font-semibold mb-1">
        1.3 Object recognition to enrich context
      </h2>
      <p className="text-gray-400 mb-6 text-sm">
        Highlights moments where objects are detected.
      </p>

      <div className="max-h-[300px] border border-white/20 rounded-xl overflow-y-auto pr-2 [scrollbar-width:none] [-ms-overflow-style:none] [&::-webkit-scrollbar]:hidden">
        <table className="w-full text-sm text-left">
          <thead>
            <tr className="border-b border-white/10 text-white">
              <th className="py-2 px-3 font-medium">Timestamp</th>
              <th className="py-2 px-3 font-medium">Object Detected</th>
              <th className="py-2 px-3 font-medium">Behavior Tag</th>
            </tr>
          </thead>
          <tbody>
            {behaviorData.status === "loading" && (
              <tr>
                <td colSpan={3} className="py-3 px-3 text-gray-400 italic">
                  Loading...
                </td>
              </tr>
            )}

            {behaviorData.status === "failed" && (
              <tr>
                <td colSpan={3} className="py-3 px-3 text-red-400">
                  {behaviorData.error || "Failed to load behavior data"}
                </td>
              </tr>
            )}

            {behaviorData.status === "succeeded" && behaviorData.data.length === 0 && (
              <tr>
                <td colSpan={3} className="py-3 px-3 text-gray-400 italic">
                  No behavior data available
                </td>
              </tr>
            )}

            {behaviorData.status === "succeeded" &&
              behaviorData.data.map((item, idx) => (
                <tr
                  key={idx}
                  className="border-b border-white/5 hover:bg-white/5 transition-colors"
                >
                  <td className="py-2 px-3 text-gray-300">
                    {formatTimeString(item.timestamp)}
                  </td>
                  <td className="py-2 px-3 text-gray-300">
                    {item.items.join(", ")}
                  </td>
                  <td className="py-2 px-3 text-gray-300">
                    {item.Behavior_Tag.join(", ")}
                  </td>
                </tr>
              ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

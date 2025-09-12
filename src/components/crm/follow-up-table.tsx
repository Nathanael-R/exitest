// follow-up-table.tsx
import { Badge } from "@/components/ui/badge";
import { useState, useEffect } from "react";

type LoadingState = "idle" | "loading" | "succeeded" | "failed";

interface ApiState<T> {
  data: T | null;
  status: LoadingState;
  error: string | null;
}

interface FollowUpData {
  _id: string;
  conversationId: string;
  output: {
    contactStatus: string;
    pipelineStage: string;
    reason: string;
    triggeredAutomation: string;
  };
}

interface FollowUpTableProps {
  conversationId: string;
}

export function FollowUpTable({ conversationId }: FollowUpTableProps) {
  const [followUpData, setFollowUpData] = useState<ApiState<FollowUpData[]>>({
    data: [],
    status: "idle",
    error: null,
  });

  useEffect(() => {
    const fetchFollowUpData = async () => {
      if (!conversationId) return;

      setFollowUpData(prev => ({
        ...prev,
        status: "loading",
        error: null
      }));

      try {
        // Simulated data fetch - replace with actual API call
        // const response = await fetch("YOUR_API_ENDPOINT", {
        //   method: "POST",
        //   headers: { "Content-Type": "application/json" },
        //   body: JSON.stringify({ conversationId }),
        // });
        // const responseData = await response.json();
        
        // Simulated response
        const responseData = [
          {
            _id: "6891de9db0d581c28a38cee0",
            conversationId: conversationId,
            output: {
              contactStatus: "Needs Nurturing",
              pipelineStage: "Re-qualify",
              reason: "Engagement dropped from interested to disengaged with low engagement and timing objection",
              triggeredAutomation: "Send light-touch email series",
            },
          },
        ];

        setFollowUpData({
          data: responseData,
          status: "succeeded",
          error: null,
        });
      } catch (err) {
        const errorMessage = err instanceof Error 
          ? `Failed to load follow-up data: ${err.message}`
          : 'An unknown error occurred while loading follow-up data';
        
        console.error(errorMessage, err);
        setFollowUpData({
          data: null,
          status: "failed",
          error: errorMessage
        });
      }
    };

    const timer = setTimeout(() => {
      fetchFollowUpData();
    }, 1000);

    return () => clearTimeout(timer);
  }, [conversationId]);

  const { data, status, error } = followUpData;
  const loading = status === "loading";
  if (loading) {
    return (
      <div className="text-center py-4 text-gray-400">
        Loading follow-up data...
      </div>
    );
  }

  if (error) {
    return (
      <div className="text-red-400 p-4 bg-red-500/10 rounded-lg">{error}</div>
    );
  }

  if (!data || data.length === 0) {
    return (
      <div className="text-gray-400 italic py-4">
        No follow-up data available
      </div>
    );
  }

  return (
    <div className="overflow-x-auto">
      <table className="min-w-full border border-gray-700 rounded-lg overflow-hidden">
        <thead>
          <tr>
            <th className="px-4 py-2 text-left text-sm font-medium text-gray-400 border-b border-gray-700">
              Contact Status
            </th>
            <th className="px-4 py-2 text-left text-sm font-medium text-gray-400 border-b border-gray-700">
              Pipeline Stage
            </th>
            <th className="px-4 py-2 text-left text-sm font-medium text-gray-400 border-b border-gray-700">
              Automation
            </th>
          </tr>
        </thead>
        <tbody>
          {data.map((item) => (
            <tr
              key={item._id}
              className="hover:bg-transparent hover:bg-none focus:bg-transparent active:bg-transparent"
              style={{ backgroundColor: 'transparent !important' }}
            >
              <td className="px-4 py-2 border-b border-gray-700">
                <Badge
                  variant="secondary"
                  className="backdrop-blur-md p-2 bg-white/5 hover:bg-transparent hover:bg-none focus:bg-transparent active:bg-transparent rounded-2xl text-gray-300 text-xs"
                >
                  {item.output.contactStatus}
                </Badge>
              </td>
              <td className="px-4 py-2 border-b border-gray-700">
                <Badge
                  variant="secondary"
                  className="backdrop-blur-md p-2 bg-white/5 hover:bg-transparent hover:bg-none focus:bg-transparent active:bg-transparent rounded-2xl text-gray-300 text-xs"
                >
                  {item.output.pipelineStage}
                </Badge>
              </td>
              <td className="px-4 py-2 border-b border-gray-700">
                <Badge
                  variant="secondary"
                  className="backdrop-blur-md p-2 bg-white/5 hover:bg-transparent hover:bg-none focus:bg-transparent active:bg-transparent rounded-2xl text-white text-xs"
                >
                  {item.output.triggeredAutomation}
                </Badge>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

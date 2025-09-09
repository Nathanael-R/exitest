import { useEffect } from "react";

export interface ObjectionAnalysisData {
  _id: string;
  agreementType: string; // Accept any string value from server
  confidence: string;
  reason: string;
  followUpAction: string;
  conversationId: string;
}

interface ObjectionAnalysisProps {
  data: ObjectionAnalysisData[];
  loading: boolean;
  error: string | null;
}

export function ObjectionAnalysis({
  data,
  loading,
  error,
}: ObjectionAnalysisProps) {
  useEffect(() => {
    console.log("ObjectionAnalysis data:", data);
  }, []);
  if (loading) {
    return (
      <div className="rounded-lg p-6">
        <div className="flex items-center justify-center p-8">
          <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-500"></div>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="rounded-lg p-6">
        <div className="p-4 bg-red-500/10 border border-red-500/20 rounded-lg text-red-400">
          {error}
        </div>
      </div>
    );
  }

  if (!data || data.length === 0) {
    return (
      <div className="rounded-lg p-6">
        <div className="text-gray-400">
          No objection analysis data available
        </div>
      </div>
    );
  }

  // Format confidence as percentage helper function
  const getConfidencePercent = (confidence: string) =>
    Math.round(parseFloat(confidence || "0") * 100);

  return (
    <div className="rounded-lg w-full">
      <div className="mb-6">
        <h2 className="text-lg font-semibold text-white mb-2">
          4.3 - Post-Call Objection Analysis
        </h2>
        <p className="text-gray-400 text-sm">
          Highlights moments where verbal and nonverbal signals don't align.
        </p>
      </div>

      <div className="bg-white/5 md:block hidden rounded-lg border border-white/10 overflow-hidden  h-[300px] md:h-[300px] lg:h-[350px] xl:h-[400px]">
        <div className="h-full overflow-y-auto overflow-x-auto pr-2 [scrollbar-width:none] [-ms-overflow-style:none] [&::-webkit-scrollbar]:hidden">
          <table className="w-full">
            <thead>
              <tr className="border-b border-white/10">
                <th className="text-left py-3 px-4 text-sm font-medium text-gray-300">
                  Agreement
                </th>
                <th className="text-left py-3 px-4 text-sm font-medium text-gray-300">
                  Confidence
                </th>
                <th className="text-left py-3 px-4 text-sm font-medium text-gray-300">
                  Reason
                </th>
                <th className="text-left py-3 px-4 text-sm font-medium text-gray-300">
                  Follow Up
                </th>
                <th className="text-left py-3 px-4 text-sm font-medium text-gray-300">
                  Action
                </th>
              </tr>
            </thead>

            <tbody className="divide-y divide-white/5">
              {data.map((item) => (
                <tr key={item._id} className="hover:bg-white/5">
                  <td className="py-4 px-4 text-sm text-white">
                    {item.agreementType}
                  </td>
                  <td className="py-4 px-4 text-sm text-gray-300">
                    {getConfidencePercent(item.confidence)}%
                  </td>
                  <td className="py-4 px-4 text-sm text-gray-300">
                    {item.reason}
                  </td>
                  <td className="py-4 px-4">
                    <div className="flex items-center">
                      <span className="text-sm text-gray-300">
                        {item.followUpAction}
                      </span>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Mobile View - Simplified to match desktop */}
      <div className="mt-4 md:hidden space-y-4">
        {data.map((item) => (
          <div
            key={item._id}
            className="bg-white/5 rounded-lg p-4 border border-white/10"
          >
            <div className="grid grid-cols-2 gap-4">
              <div>
                <p className="text-xs text-gray-400">Agreement</p>
                <p className="text-sm text-white">{item.agreementType}</p>
              </div>
              <div>
                <p className="text-xs text-gray-400">Confidence</p>
                <p className="text-sm text-gray-300">{item.confidence}%</p>
              </div>
              <div className="col-span-2">
                <p className="text-xs text-gray-400">Reason</p>
                <p className="text-sm text-gray-300">{item.reason}</p>
              </div>
              <div className="col-span-2">
                <p className="text-xs text-gray-400">Follow Up</p>
                <p className="text-sm text-gray-300">{item.followUpAction}</p>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

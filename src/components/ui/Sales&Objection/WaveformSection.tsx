import { WaveformItem } from "./SaleObjectionDetailsContent";

// Helper function to get emoji based on action type
const getEmojiForAction = (action: string): string => {
  const actionLower = action?.toLowerCase();

  if (actionLower.includes("escalate")) return "😊";
  if (actionLower.includes("happy") || actionLower.includes("positive"))
    return "😊";
  if (actionLower.includes("confused") || actionLower.includes("unsure"))
    return "😕";
  if (actionLower.includes("angry") || actionLower.includes("frustrated"))
    return "😠";
  if (actionLower.includes("sad") || actionLower.includes("disappointed"))
    return "😔";
  if (actionLower.includes("surprised")) return "😮";

  return ""; // Default emoji
};

// Generate waveform data points
const generateWaveformData = (length: number, peaks: number[] = []) => {
  return Array.from({ length }, (_, i) => {
    // Base sine wave
    let height = 30 + Math.sin(i / 5) * 15;

    // Add some randomness
    height += (Math.random() - 0.5) * 10;

    // Ensure height is within bounds
    height = Math.max(10, Math.min(90, height));

    // Check if this point should be a peak
    const isPeak = peaks.some((peak) => Math.abs(peak - i) < 3);

    return {
      height,
      isPeak,
      value: isPeak ? Math.floor(Math.random() * 100) + 50 : 0,
    };
  });
};

interface WaveformSectionProps {
  data: WaveformItem[];
}

export function WaveformSection({ data }: WaveformSectionProps) {
  // Generate peaks based on data points
  const peaks = data.map((_, i) => {
    // Distribute peaks evenly across the waveform
    const position = Math.floor((i / (data.length || 1)) * 100);
    return position;
  });

  // Generate waveform points for 20-minute duration
  const waveformPoints = generateWaveformData(800, peaks);

  return (
    <div className="rounded-2xl p-5 md:p-6 border border-white/10 backdrop-blur-md bg-white/10">
      <div className="mb-6">
        <h2 className="text-lg font-semibold text-white mb-2">
          4.1 - Real-time detection of buying signals
        </h2>
        <p className="text-gray-400 text-sm">
          Monitors the user's live reactions during the session and detects
          positive buying signals
        </p>
      </div>

      {/* Waveform visualization */}
     

      {/* Data table */}
      <div className="w-full">
        {/* Desktop Table */}
        <div className="hidden md:block  h-[300px] md:h-[300px] lg:h-[350px] xl:h-[400px]">
          <div className="h-full overflow-y-auto overflow-x-auto pr-2 [scrollbar-width:none] [-ms-overflow-style:none] [&::-webkit-scrollbar]:hidden">

          <table className="w-full  rounded-lg border-separate border-spacing-0 overflow-hidden">
            <thead>
              <tr className="bg-transparent">
                <th className="text-left py-3 px-4 text-white font-medium border-b border-white/20 whitespace-nowrap">
                  Action
                </th>
                <th className="text-left py-3 px-4 text-white font-medium border-b border-white/20 whitespace-nowrap">
                  Triggered By
                </th>
                <th className="text-left py-3 px-4 text-white font-medium border-b border-white/20 whitespace-nowrap">
                  Timestamp
                </th>
                <th className="text-left py-3 px-4 text-white font-medium border-b border-white/20">
                  Context Note
                </th>
              </tr>
            </thead>
            <tbody>
              {data.length === 0 ? (
                <tr>
                  <td colSpan={4} className="py-4 px-4 text-center text-gray-400 border-b border-gray-700">
                    No waveform data available
                  </td>
                </tr>
              ) : (
                data.map((item: WaveformItem, index: number) => (
                  <tr key={index} className="hover:bg-white/5">
                    <td className="py-3 px-4 text-white border-b border-white/10 whitespace-nowrap">
                      <span className="capitalize">
                        {item.action.replace(/-/g, " ") || "N/A"}
                      </span>
                    </td>
                    <td className="py-3 px-4 border-b border-white/10">
                      <div className="flex flex-wrap gap-1">
                        {item.triggeredBy.map((trigger: string, i: number) => (
                          <span
                            key={i}
                            className="inline-flex items-center text-xs px-2 py-0.5 font-medium rounded-md  text-white"
                          >
                            {trigger}
                          </span>
                        ))}
                      </div>
                    </td>
                    <td className="py-3 px-4 text-xs text-gray-300 font-mono border-b border-white/10 whitespace-nowrap">
                      {item.timestamp || "N/A"}
                    </td>
                    <td className="py-3 px-4 text-sm text-gray-300 border-b border-white/10">
                      {item.contextNote || "N/A"}
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
          </div>
         
        </div>

        {/* Mobile Cards */}
        <div className="md:hidden space-y-3">
          {data.length === 0 ? (
            <div className="p-4 text-center text-gray-400 border border-white/10 rounded-lg">
              No waveform data available
            </div>
          ) : (
            data.map((item: WaveformItem, index: number) => (
              <div key={index} className="border border-white/10 rounded-lg p-4 hover:bg-white/5 transition-colors">
                <div className="flex justify-between items-start mb-2">
                  <div className="flex-1">
                    <h3 className="font-medium text-white capitalize">
                      {item.action.replace(/-/g, " ") || "N/A"}
                    </h3>
                    <div className="text-xs text-gray-400 mb-2">
                      {item.timestamp || "N/A"}
                    </div>
                  </div>
                  <div className="flex flex-wrap gap-1">
                    {item.triggeredBy.map((trigger: string, i: number) => (
                      <span
                        key={i}
                        className="inline-flex items-center text-xs px-2 py-0.5 font-medium rounded-md bg-white/5 text-white"
                      >
                        {trigger}
                      </span>
                    ))}
                  </div>
                </div>
                {item.contextNote && (
                  <div className="mt-2 pt-2 border-t border-white/10">
                    <p className="text-sm text-gray-300">{item.contextNote}</p>
                  </div>
                )}
              </div>
            ))
          )}
        </div>

        {/* Mobile Cards */}
        <div className="md:hidden space-y-3">
          {data.length === 0 ? (
            <div className="p-4 text-center text-gray-400 border border-gray-700 rounded-lg">
              No waveform data available
            </div>
          ) : (
            data.map((item: WaveformItem, index: number) => (
              <div key={index} className="border border-gray-700 rounded-lg p-4 space-y-3">
                <div>
                  <div className="text-xs text-gray-400 mb-1">Action</div>
                  <div className="text-white font-medium capitalize">
                    {item.action.replace(/-/g, " ") || "N/A"}
                  </div>
                </div>
                
                <div>
                  <div className="text-xs text-gray-400 mb-1">Triggered By</div>
                  <div className="flex flex-wrap gap-1">
                    {item.triggeredBy.map((trigger: string, i: number) => (
                      <span
                        key={i}
                        className="inline-flex items-center text-xs px-2 py-1 font-medium rounded-md text-white bg-gray-700/50"
                      >
                        {trigger}
                      </span>
                    ))}
                  </div>
                </div>
                
                <div>
                  <div className="text-xs text-gray-400 mb-1">Timestamp</div>
                  <div className="text-sm text-white font-mono">
                    {item.timestamp || "N/A"}
                  </div>
                </div>
                
                <div>
                  <div className="text-xs text-gray-400 mb-1">Context Note</div>
                  <div className="text-sm text-white">
                    {item.contextNote || "N/A"}
                  </div>
                </div>
              </div>
            ))
          )}
        </div>
      </div>
    </div>
  );
}

import { useState, useEffect } from "react";
import {
  Line,
  LineChart,
  XAxis,
  YAxis,
  CartesianGrid,
  ResponsiveContainer,
  Tooltip,
} from "recharts";

interface EmotionalMapItem {
  minute: string;
  emotion: string;
  intensity: number;
}

interface EmotionalPatternsData {
  _id: string;
  conversationId: string;
  summary: string;
  emotionalMap: EmotionalMapItem[];
}

interface EmotionalPatternsChartProps {
  conversationId: string;
}

// Map emotion → color
const getColorForEmotion = (emotion: string) => {
  const colorMap: Record<string, string> = {
    neutral: "#9CA3AF",
    engaged: "#8B5CF6",
    curious: "#EC4899",
    happy: "#10B981",
    sad: "#3B82F6",
    angry: "#EF4444",
    surprised: "#F59E0B",
    excited: "#F97316",
    confused: "#6B7280",
    bored: "#6B7280",
    frustrated: "#DC2626",
    anxious: "#7C3AED",
    fearful: "#7E22CE",
    disgusted: "#059669",
    contempt: "#1E40AF",
  };
  return colorMap[emotion.toLowerCase()] || "#6B7280";
};

// Process backend data → Recharts format
const processEmotionalData = (emotionalMap: EmotionalMapItem[]) => {
  if (!emotionalMap?.length) return [];

  const timeSlots: Record<string, any> = {};

  emotionalMap.forEach((item) => {
    const time = item.minute; // keep as string like "00:23"
    const emotion = item.emotion.toLowerCase();
    const intensity = Math.round(item.intensity * 100);

    if (!timeSlots[time]) {
      timeSlots[time] = { time };
    }
    timeSlots[time][emotion] = intensity;
  });

  // sort times like "00:23", "01:08"
  const timeToSeconds = (timeStr: string) => {
    const [m, s] = timeStr.split(":").map(Number);
    return m * 60 + (s || 0);
  };

  return Object.values(timeSlots).sort(
    (a: any, b: any) => timeToSeconds(a.time) - timeToSeconds(b.time)
  );
};

export function EmotionalPatternsChart({
  conversationId,
}: EmotionalPatternsChartProps) {
  const [chartData, setChartData] = useState<any[]>([]);
  const [emotions, setEmotions] = useState<string[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchData = async () => {
      try {
        setLoading(true);
        setError(null);

        const res = await fetch(
          "https://n8n-nzgas-u27047.vm.elestio.app/webhook/9364d713-8c1f-40c1-a4f6-b337b627044b",
          {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ conversationId }),
          }
        );

        if (!res.ok) throw new Error(`HTTP error ${res.status}`);

        const data: EmotionalPatternsData = await res.json();

        if (!data.emotionalMap?.length)
          throw new Error("No emotionalMap data");

        const processed = processEmotionalData(data.emotionalMap);
        setChartData(processed);

        const unique = [
          ...new Set(
            data.emotionalMap.map((item) => item.emotion.toLowerCase())
          ),
        ];
        setEmotions(unique);
      } catch (err) {
        setError(err instanceof Error ? err.message : "Failed to fetch data");
      } finally {
        setLoading(false);
      }
    };

    if (conversationId) fetchData();
  }, [conversationId]);

  if (loading) {
    return (
      <div className="w-full h-[400px] flex items-center justify-center text-gray-400">
        Loading emotional data...
      </div>
    );
  }

  if (error) {
    return (
      <div className="w-full h-[400px] flex items-center justify-center text-red-400">
        Error: {error}
      </div>
    );
  }

  if (!chartData.length) {
    return (
      <div className="w-full h-[400px] flex items-center justify-center text-gray-400">
        No emotional data available.
      </div>
    );
  }

  return (
    <div className="w-full h-[400px] bg-[#1A1C23] p-4 rounded-lg border border-[#2D3748] flex flex-col">
      <div className="flex justify-between items-center mb-4">
        <h3 className="text-white text-lg font-medium">
          7.2 – Mapping Emotional Patterns Throughout a Session
        </h3>
        <div className="flex flex-wrap gap-2">
          {emotions.map((emotion) => (
            <div key={emotion} className="flex items-center">
              <div
                className="w-3 h-3 rounded-full mr-1"
                style={{ backgroundColor: getColorForEmotion(emotion) }}
              />
              <span className="text-xs text-gray-400">
                {emotion.charAt(0).toUpperCase() + emotion.slice(1)}
              </span>
            </div>
          ))}
        </div>
      </div>

      <ResponsiveContainer width="100%" height="100%">
        <LineChart data={chartData}>
          <CartesianGrid strokeDasharray="3 3" stroke="#2D3748" vertical={false} />
          <XAxis
            dataKey="time"
            axisLine={{ stroke: "#2D3748" }}
            tick={{ fill: "#A0AEC0", fontSize: 12 }}
          />
          <YAxis
            domain={[0, 100]}
            tickFormatter={(v) => `${v}%`}
            axisLine={{ stroke: "#2D3748" }}
            tick={{ fill: "#A0AEC0", fontSize: 12 }}
          />
          {emotions.map((emotion) => (
            <Line
              key={emotion}
              type="monotone"
              dataKey={emotion}
              stroke={getColorForEmotion(emotion)}
              strokeWidth={2}
              dot={false}
              activeDot={{ r: 4 }}
            />
          ))}
          <Tooltip
            contentStyle={{
              backgroundColor: "#2D3748",
              border: "1px solid #4A5568",
              borderRadius: "6px",
            }}
            formatter={(value: any, name: string) => [`${value}%`, name]}
            labelFormatter={(label) => `Time: ${label}`}
          />
        </LineChart>
      </ResponsiveContainer>
    </div>
  );
}

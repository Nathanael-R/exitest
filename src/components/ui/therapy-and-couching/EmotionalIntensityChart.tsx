import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { withLang } from "@/lib/withLang";
import { Loader } from "lucide-react";
import { useEffect, useState } from "react";
import { useTranslation } from "react-i18next";
import {
  PolarAngleAxis,
  PolarGrid,
  PolarRadiusAxis,
  Radar,
  RadarChart,
  ResponsiveContainer,
  Tooltip,
} from "recharts";

interface TopicData {
  topic: string;
  sad: number;
  excited: string | number;
  confused: string | number;
  disappointed: string | number;
  scared: string | number;
}

interface ApiResponse {
  _id: string;
  conversationId: string;
  topicClusters: TopicData[];
  recommendation: string;
}

interface EmotionalIntensityChartProps {
  conversationId: string;
}

const COLORS = [
  { stroke: "#EF4444", fill: "#EF4444" }, // Red
  { stroke: "#3B82F6", fill: "#3B82F6" }, // Blue
  { stroke: "#10B981", fill: "#10B981" }, // Green
];

export function EmotionalIntensityChart({
  conversationId,
}: EmotionalIntensityChartProps) {
  const [data, setData] = useState<TopicData[]>([]);
  const [recommendation, setRecommendation] = useState("");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const { t } = useTranslation();
  useEffect(() => {
    const fetchData = async () => {
      try {
        setLoading(true);
        const response = await fetch(
          withLang(
            "https://n8n-nzgas-u27047.vm.elestio.app/webhook/d39a44c4-c79e-4ef2-980b-43017c9d23a8"
          ),
          {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ conversationId }),
          }
        );

        if (!response.ok) {
          throw new Error(`HTTP error! status: ${response.status}`);
        }

        const result: ApiResponse = await response.json();
        setData(result.topicClusters || []);
        setRecommendation(result.recommendation || "");
      } catch (err) {
        console.error("Error fetching emotional intensity data:", err);
        setError("Failed to load emotional intensity data");
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, [conversationId]);

  // Custom tick formatter to add percentage sign
  const renderPolarAngleAxisTick = ({
    x,
    y,
    payload,
    cx,
    cy,
    ...rest
  }: any) => {
    return (
      <text
        {...rest}
        x={x + (x - cx) / 10}
        y={y + (y - cy) / 10}
        fill="#9CA3AF"
        textAnchor="middle"
        fontSize={10}
        className="text-xs"
      >
        {payload.value}
      </text>
    );
  };

  // Custom radial axis tick with percentage
  const renderPolarRadiusAxisTick = (props: any) => {
    const { x, y, payload, cx, cy, ...rest } = props;

    return (
      <text
        {...rest}
        x={x + (x - cx) / 10}
        y={y + (y - cy) / 10}
        fill="#9CA3AF"
        textAnchor="middle"
        fontSize={10}
        className="text-xs"
      >
        {payload.value === 100 ? "100" : `${payload.value}`}
      </text>
    );
  };

  // Custom tooltip
  const CustomTooltip = ({ active, payload, label }: any) => {
    if (!active || !payload || !payload.length) return null;

    return (
      <div className="bg-gray-900/90 backdrop-blur-xs text-white text-xs p-2 rounded border border-white/10">
        <p className="font-medium">{payload[0].payload.emotion}</p>
        <p>{`${payload[0].value}%`}</p>
      </div>
    );
  };

  // Transform data for radar chart
  const getRadarData = (topic: TopicData) => {
    return [
      {
        emotion: t("workflows.therapy.sections.sixth.emotions.sad"),
        value: Number(topic.sad),
      },
      {
        emotion: t("workflows.therapy.sections.sixth.emotions.excited"),
        value: Number(topic.excited),
      },
      {
        emotion: t("workflows.therapy.sections.sixth.emotions.confused"),
        value: Number(topic.confused),
      },
      {
        emotion: t("workflows.therapy.sections.sixth.emotions.disappointed"),
        value: Number(topic.disappointed),
      },
      {
        emotion: t("workflows.therapy.sections.sixth.emotions.scared"),
        value: Number(topic.scared),
      },
    ];
  };

  if (loading) {
    return (
      <Card className="rounded-2xl backdrop-blur-md bg-white/10 border border-white/20">
        <CardHeader>
          <CardTitle className="text-white">
            7.5 – {t("workflows.therapy.sections.sixth.title")}
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="h-64 flex items-center justify-center text-gray-400">
            <Loader className="animate-spin" />
          </div>
        </CardContent>
      </Card>
    );
  }

  if (error) {
    return (
      <Card className="rounded-2xl backdrop-blur-md bg-white/10 border border-white/20">
        <CardHeader>
          <CardTitle className="text-white">
            7.5 – {t("workflows.therapy.sections.sixth.title")}
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="h-64 flex items-center justify-center text-red-400">
            {error}
          </div>
        </CardContent>
      </Card>
    );
  }

  if (data.length === 0) {
    return (
      <Card className="rounded-2xl backdrop-blur-md bg-white/10 border border-white/20">
        <CardHeader>
          <CardTitle className="text-white">
            7.5 – {t("workflows.therapy.sections.sixth.title")}
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="h-64 flex items-center justify-center text-gray-400">
            {t("workflows.therapy.sections.noData")}
          </div>
        </CardContent>
      </Card>
    );
  }

  return (
    <Card className="rounded-2xl backdrop-blur-md bg-white/10 border border-white/20">
      <CardHeader>
        <CardTitle className="text-white">
          7.5 – {t("workflows.therapy.sections.sixth.title")}
        </CardTitle>
      </CardHeader>
      <CardContent>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-6">
          {data.map((topic, index) => (
            <div key={index} className="text-center">
              <div className=" bg-white/10 border mb-3 border-white/10 rounded-xl p-3">
                <h3 className="text-lg font-medium text-white ">
                  {t("workflows.therapy.sections.sixth.topic")} {index + 1}:{" "}
                  {topic.topic}
                </h3>
              </div>
              <div className="h-64">
                <ResponsiveContainer width="100%" height="100%">
                  <RadarChart data={getRadarData(topic)}>
                    <PolarGrid stroke="#374151" gridType="circle" />
                    <PolarAngleAxis
                      dataKey="emotion"
                      tick={renderPolarAngleAxisTick}
                      tickLine={false}
                      axisLineType="circle"
                    />
                    <PolarRadiusAxis
                      angle={60}
                      domain={[0, 100]}
                      tickCount={6}
                      tick={renderPolarRadiusAxisTick}
                      axisLine={false}
                      tickFormatter={(value) => `${value}%`}
                      type="number"
                      tickLine={false}
                    />
                    <Tooltip content={<CustomTooltip />} />
                    <Radar
                      name={topic.topic}
                      dataKey="value"
                      stroke={COLORS[index % COLORS.length].stroke}
                      fill={COLORS[index % COLORS.length].fill}
                      fillOpacity={0.2}
                      strokeWidth={2}
                      dot={{
                        fill: COLORS[index % COLORS.length].stroke,
                        strokeWidth: 2,
                        r: 3,
                      }}
                      activeDot={{
                        fill: COLORS[index % COLORS.length].stroke,
                        stroke: "#fff",
                        strokeWidth: 2,
                        r: 4,
                      }}
                    />
                  </RadarChart>
                </ResponsiveContainer>
              </div>
            </div>
          ))}
        </div>

        {/* {recommendation && (
          <div className="mt-6 p-4 bg-white/5 rounded-lg">
            <h4 className="text-sm font-medium text-blue-400 mb-2">Recommendation</h4>
            <p className="text-sm text-gray-300">{recommendation}</p>
          </div>
        )} */}
      </CardContent>
    </Card>
  );
}

import SemiCircularGauge from "@/components/gauge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import InfoTable, { type InfoTableColumn } from "@/components/ui/info-table";
import { useHiddenEmotions } from "@/data/hooks/useExtendedTruthMatrix";
import { VisualFrames } from "./visual-frames";
import {
  ChartConfig,
  ChartContainer,
  ChartTooltip,
  ChartTooltipContent,
} from "@/components/ui/chart";
import { PolarAngleAxis, PolarGrid, Radar, RadarChart } from "recharts";
import NewFaceLandmarkerComponent from "@/components/face-detector";

type HiddenEmotionRow = {
  type: string;
  timestamp: string;
  speech: string;
  facial_expression: string;
  body_language: string;
  leakage: string;
};

export interface HiddenEmotionsProps {
  rows?: HiddenEmotionRow[];
  leakageValue?: number;
  radarSuppression?: {
    suppressedFear: number;
    suppressedAnger: number;
    suppressedJoy: number;
    suppressedFrustration?: number;
  };
  conversationId: string;
  className?: string;
}

export function HiddenEmotions({
  leakageValue = 50,
  conversationId,
  className,
}: HiddenEmotionsProps) {
  const { data, isLoading, isError } = useHiddenEmotions(conversationId);

  if (isLoading) {
    return <div>Loading...</div>;
  }
  if (isError) {
    return <div>Error loading deception probability data</div>;
  }

  const results = data?.analysis ?? [];
  const leakageValues = (results as HiddenEmotionRow[])
    .map((r) => {
      const m = String(r.leakage || "").match(/(\d+(?:\.\d+)?)%/);
      return m ? parseFloat(m[1]) : NaN;
    })
    .filter((n) => !Number.isNaN(n));
  const avgLeakage = leakageValues.length
    ? Math.round(
        leakageValues.reduce((s, v) => s + v, 0) / leakageValues.length
      )
    : leakageValue;
  const columns: InfoTableColumn<HiddenEmotionRow>[] = [
    {
      header: "Type",
      accessor: "type",
      render: (val) => {
        const v = String(val || "");
        const mismatch = v.toLowerCase() === "mismatch";
        const base = "font-semibold";
        return (
          <span
            className={
              mismatch ? `${base} text-red-400 ` : `${base}  text-green-400 `
            }
          >
            {v}
          </span>
        );
      },
      cellClassName: "align-middle",
    },
    {
      header: "Timestamp",
      accessor: "timestamp",
      cellClassName: "whitespace-nowrap",
    },
    { header: "Speech", accessor: { title: "speech" } },
    { header: "Facial Expression", accessor: { title: "facial_expression" } },
    { header: "Body Language", accessor: { title: "body_language" } },
    {
      header: "Leakage (%)",
      accessor: { title: "leakage" },
      render: (val) => {
        const text = String(val || "");
        return (
          <div className="flex flex-col">
            <span className="text-white font-medium">{text}</span>
          </div>
        );
      },
    },
  ];

  function processEmotionData() {
    const emotions: { [key: string]: number[] } = {
      joy: [],
      anger: [],
      fear: [],
    };

    if (!data?.analysis) return [];
    data?.analysis.forEach((item) => {
      const match = item.leakage.match(/(\d+)% suppressed (\w+)/);
      if (match) {
        const percentage = Number.parseInt(match[1]);
        const emotion = match[2].toLowerCase();
        if (emotions[emotion]) {
          emotions[emotion].push(percentage);
        }
      }
    });

    const averages = Object.entries(emotions).map(([emotion, values]) => ({
      emotion: `Suppressed ${
        emotion.charAt(0).toUpperCase() + emotion.slice(1)
      }`,
      value:
        values.length > 0
          ? Math.round(values.reduce((a, b) => a + b, 0) / values.length)
          : 0,
    }));

    return averages;
  }

  const chartData = processEmotionData();

  const chartConfig = {
    value: {
      label: "Suppressed Emotion %",
      color: "var(--chart-6)",
    },
  } satisfies ChartConfig;
  return (
    <div className={`space-y-6 ${className}`}>
      <Card className="bg-transparent border border-gray-700/40">
        <CardHeader className="pb-2">
          <CardTitle className="text-white text-base">
            Hidden Emotions & Intentions
          </CardTitle>
          <p className="text-xs text-gray-400 mt-1">
            Highlights moments for hidden emotions and intentions
          </p>
        </CardHeader>
        <CardContent className="pt-0">
          {isLoading ? (
            <div className="text-sm text-gray-400">Loading...</div>
          ) : isError ? (
            <div className="text-sm text-red-400">
              Failed to load hidden-emotions — showing sample rows
            </div>
          ) : null}
          <InfoTable<HiddenEmotionRow>
            columns={columns}
            data={results as HiddenEmotionRow[]}
          />
        </CardContent>
      </Card>

      <div className="flex flex-col md:flex-row gap-6">
        <Card className="bg-transparent max-w-4xl aspect-square border border-gray-700/40">
          <CardHeader className="pb-2">
            <CardTitle className="text-white text-base">
              Peak Mismatch Card
            </CardTitle>
            <p className="text-xs text-gray-400 mt-1">
              Highlights moments where verbal and nonverbal signals don't align.
            </p>
          </CardHeader>
          <CardContent>
            <VisualFrames conversationId={conversationId} />
          </CardContent>
        </Card>

        <Card className="bg-transparent border flex-grow border-gray-700/40">
          <CardHeader className="pb-2">
            <CardTitle className="text-white text-base">
              Leakage Score
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="flex flex-col items-center w-full gap-10">
              <div className="w-full flex flex-col items-center justify-center">
                <SemiCircularGauge value={avgLeakage} />
                <p className="text-gray-400 text-center mt-3 max-w-xs">
                  Below is the detailed leakage score depending on emotion
                  intensity.
                </p>
              </div>
              <ChartContainer
                config={chartConfig}
                className="mx-auto aspect-square max-h-[350px] w-full"
              >
                <RadarChart
                  data={chartData}
                  margin={{ top: 20, right: 80, bottom: 20, left: 80 }}
                >
                  <ChartTooltip
                    cursor={false}
                    content={<ChartTooltipContent hideLabel />}
                  />
                  <PolarGrid gridType="circle" />
                  <PolarAngleAxis dataKey="emotion" tick={{ fontSize: 12 }} />
                  <Radar
                    dataKey="value"
                    fill="#C47D3F"
                    fillOpacity={0.6}
                    stroke="#C47D3F"
                    strokeWidth={3}
                    dot={{
                      r: 3,
                      fillOpacity: 1,
                    }}
                  />
                </RadarChart>
              </ChartContainer>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}

export default HiddenEmotions;

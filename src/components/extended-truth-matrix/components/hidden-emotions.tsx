"use client";

import SemiCircularGauge from "@/components/gauge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import InfoTable, { type InfoTableColumn } from "@/components/ui/info-table";
import { useHiddenEmotions } from "@/data/hooks/useExtendedTruthMatrix";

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
  // compute average leakage percentage from strings like "57% suppressed joy"
  const leakageValues = (results as HiddenEmotionRow[])
    .map((r) => {
      const m = String(r.leakage || "").match(/(\d+(?:\.\d+)?)%/);
      return m ? parseFloat(m[1]) : NaN;
    })
    .filter((n) => !Number.isNaN(n));
  const avgLeakage = leakageValues.length
    ? Math.round(leakageValues.reduce((s, v) => s + v, 0) / leakageValues.length)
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

  // Radar suppression data.
//   const radarData = useMemo(() => {
//     const src = radarSuppression || {
//       suppressedFear: 71,
//       suppressedAnger: 65,
//       suppressedJoy: 5,
//       suppressedFrustration: 50,
//     };
//     return [
//       { metric: "Suppressed Fear", value: src.suppressedFear },
//       { metric: "Suppressed Anger", value: src.suppressedAnger },
//       { metric: "Suppressed Joy", value: src.suppressedJoy },
//       {
//         metric: "Suppressed Frustration",
//         value: src.suppressedFrustration ?? 0,
//       },
//     ];
//   }, [radarSuppression]);

//   type RadarTooltipPayload = Array<{
//     payload: { metric: string };
//     value: number;
//   }>;
//   const RadarTooltip = ({
//     active,
//     payload,
//   }: {
//     active?: boolean;
//     payload?: RadarTooltipPayload;
//   }) => {
//     if (!active || !payload || !payload.length) return null;
//     return (
//       <div className="bg-gray-900/90 backdrop-blur-xs text-white text-xs p-2 rounded border border-white/10">
//         <p className="font-medium">{payload[0].payload.metric}</p>
//         <p>{payload[0].value}%</p>
//       </div>
//     );
//   };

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
          <InfoTable<HiddenEmotionRow> columns={columns} data={results as HiddenEmotionRow[]} />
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
            <div className=" bg-black/40 rounded-lg mb-3 flex items-center justify-center text-gray-500 text-sm">
              Visual Frame Placeholder
            </div>
            <div className="flex gap-2 overflow-x-auto pb-1">
              {/* {rows.slice(0, 6).map((r, i) => (
                <div
                  key={i}
                  className="bg-black/50 rounded-md border border-white/10 flex items-center justify-center text-[10px] text-gray-400"
                >
                  {r.timestamp}
                </div>
              ))} */}
            </div>
            <p className="text-xs text-gray-300 mt-3 leading-relaxed">
              The subject says they understand, but their body language—looking
              down, frowning, and touching jaw shows confusion.
            </p>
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
              {/* <div className="w-full h-72">
                <ResponsiveContainer width="100%" height="100%">
                  <RadarChart data={radarData} outerRadius="80%">
                    <PolarGrid stroke="#374151" gridType="circle" />
                    <PolarAngleAxis
                      dataKey="metric"
                      tick={{ fill: "#9CA3AF", fontSize: 11 }}
                    />
                    <PolarRadiusAxis
                      domain={[0, 100]}
                      tick={false}
                      axisLine={{ stroke: "#374151" }}
                    />
                    <Radar
                      dataKey="value"
                      name="Suppression"
                      stroke="#f59e0b"
                      fill="#f59e0b"
                      fillOpacity={0.25}
                      strokeWidth={2}
                      dot={{
                        fill: "#f59e0b",
                        r: 4,
                        stroke: "#fff",
                        strokeWidth: 1,
                      }}
                    />
                    <Tooltip content={<RadarTooltip />} />
                  </RadarChart>
                </ResponsiveContainer>
              </div> */}
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}

export default HiddenEmotions;

import { useSalesEmotional } from "@/data/hooks/useTraining";
import { useEffect, useMemo, useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "../card";
import { Bar, BarChart, CartesianGrid, Cell, ResponsiveContainer, Tooltip, XAxis, YAxis } from "recharts";

export const SalesEmotionalChart = ({
  conversationId,
}: {
  conversationId: string;
}) => {
  const [isMobile, setIsMobile] = useState(false);
  const { data, isLoading, isError, error } = useSalesEmotional(conversationId);

  useEffect(() => {
    const handleResize = () => {
      setIsMobile(window.innerWidth < 640);
    };

    handleResize();
    window.addEventListener("resize", handleResize);
    
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  // only internal for resize responsiveness retained

  // Transform the API data into the format expected by the chart
  const salesData = useMemo(
    () =>
      data?.output
        ? Object.entries(data.output).map(([key, value]) => ({
            name: key
              .split("_")
              .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
              .join(" "),
            "Feedback Given": value.Feedback_given,
            "Correction Taken": value.Correction_taken,
            total: value.Feedback_given + value.Correction_taken,
          }))
        : [],
    [data]
  );

  if (isLoading) {
    return (
      <Card className="w-full backdrop-blur-md bg-white/5 border border-white/20 rounded-2xl p-6">
        <CardContent className="flex items-center justify-center h-56">
          <div className="animate-pulse text-gray-400">
            Loading sales emotional data...
          </div>
        </CardContent>
      </Card>
    );
  }

  if (isError) {
    return (
      <Card className="w-full backdrop-blur-md bg-white/5 border border-red-500/20 rounded-2xl p-6">
        <CardContent className="text-red-400">
          Error loading sales emotional data: {String((error as Error)?.message || error)}
        </CardContent>
      </Card>
    );
  }

  if (!data?.output) {
    return (
      <Card className="w-full backdrop-blur-md bg-white/5 border border-white/20 rounded-2xl p-6">
        <CardContent className="text-gray-400">
          No sales emotional data available for this session.
        </CardContent>
      </Card>
    );
  }

  return (
    <Card className="w-full backdrop-blur-md bg-white/5 border border-white/20 rounded-2xl overflow-hidden">
      <CardHeader className="px-4 sm:px-6 pt-4 sm:pt-6 pb-2 sm:pb-4">
        <CardTitle className="text-white text-lg sm:text-xl">
          8.5 – Sales Emotional Calibratio
        </CardTitle>
        <div className="flex flex-wrap gap-4 mt-2">
          <div className="flex items-center gap-2">
            <div className="w-3 h-3 bg-yellow-500 rounded-full shrink-0"></div>
            <span className="text-sm text-gray-300 whitespace-nowrap">
              Feedback Given
            </span>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-3 h-3 bg-gray-500 rounded-full shrink-0"></div>
            <span className="text-sm text-gray-300 whitespace-nowrap">
              Correction taken
            </span>
          </div>
        </div>
      </CardHeader>
      <CardContent className="px-4 sm:px-6 pb-6 pt-0">
        <div className="h-56 sm:h-64 w-full mb-2">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart
              data={salesData}
              margin={{
                top: 20,
                right: isMobile ? 5 : 20,
                left: isMobile ? 5 : 20,
                bottom: 5,
              }}
              barGap={isMobile ? 15 : 25}
              barCategoryGap={isMobile ? "15%" : "25%"}
            >
              <defs>
                <linearGradient id="colorBar" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#F59E0B" stopOpacity={1} />
                  <stop offset="100%" stopColor="#D97706" stopOpacity={1} />
                </linearGradient>
              </defs>
              <CartesianGrid
                strokeDasharray="3 3"
                stroke="#374151"
                vertical={false}
                horizontal={true}
              />
              <XAxis
                dataKey="name"
                stroke="#9CA3AF"
                fontSize={isMobile ? 10 : 12}
                tickLine={false}
                axisLine={false}
                tick={{ dy: 5 }}
              />
              <YAxis
                stroke="#9CA3AF"
                fontSize={isMobile ? 10 : 12}
                domain={[0, 100]}
                width={isMobile ? 30 : 40}
                tickLine={false}
                axisLine={false}
                label={{
                  value: "Severity (%)",
                  angle: -90,
                  position: "insideLeft",
                  offset: -15,
                  style: {
                    textAnchor: "middle",
                    fill: "#9CA3AF",
                    fontSize: isMobile ? 10 : 12,
                  },
                }}
              />
              <Bar
                dataKey="Feedback Given"
                stackId="a"
                fill="#F59E0B"
                radius={[4, 0, 0, 4]}
                name="Feedback Given"
                onMouseEnter={() => {}}
                onMouseLeave={() => {}}
              >
                {salesData.map((entry, index) => (
                  <Cell
                    key={`cell-feedback-${index}`}
                    fill="#F59E0B"
                    style={{
                      cursor: "default",
                      opacity: 1,
                    }}
                  />
                ))}
              </Bar>
              <Bar
                dataKey="Correction Taken"
                stackId="a"
                fill="#6B7280"
                radius={[0, 4, 4, 0]}
                name="Correction Taken"
                onMouseEnter={() => {}}
                onMouseLeave={() => {}}
              >
                {salesData.map((entry, index) => (
                  <Cell
                    key={`cell-correction-${index}`}
                    fill="#6B7280"
                    style={{
                      cursor: "default",
                      opacity: 1,
                    }}
                  />
                ))}
              </Bar>
              <Tooltip
                formatter={(value, name) => [`${value}`, name]}
                labelFormatter={(label) => label}
                contentStyle={{
                  backgroundColor: "rgba(31, 41, 55, 0.9)",
                  border: "1px solid #4B5563",
                  borderRadius: "0.5rem",
                  color: "#F3F4F6",
                  fontSize: "0.875rem",
                  padding: "0.5rem 1rem",
                }}
                itemStyle={{
                  color: "#F3F4F6",
                  padding: "0.25rem 0",
                  display: "flex",
                  alignItems: "center",
                  gap: "0.5rem",
                }}
                labelStyle={{
                  color: "#9CA3AF",
                  fontWeight: 500,
                  marginBottom: "0.5rem",
                  borderBottom: "1px solid #4B5563",
                  paddingBottom: "0.5rem",
                }}
              />
              {/* <Legend 
              verticalAlign="top"
              height={36}
              content={({ payload }) => (
                <div className="flex justify-center gap-4 mt-2">
                  {payload?.map((entry, index) => (
                    <div key={`legend-${index}`} className="flex items-center gap-2">
                      <div 
                        className="w-3 h-3 rounded-full" 
                        style={{ backgroundColor: entry.color }}
                      />
                      <span className="text-xs text-gray-300">{entry.value}</span>
                    </div>
                  ))}
                </div>
              )}
            /> */}
            </BarChart>
          </ResponsiveContainer>
        </div>
        {/* <p className="text-xs text-gray-400 mt-4">
        The trainee responded well to tone and expression feedback but struggled more with maintaining eye
        contact. Overall, the session shows progress with room for improvement in confidence.
      </p> */}
      </CardContent>
    </Card>
  );
};
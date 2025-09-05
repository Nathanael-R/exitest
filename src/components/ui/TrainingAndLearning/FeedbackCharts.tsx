"use client";

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { useState, useEffect } from 'react';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, BarChart, Bar, Cell, Legend } from "recharts";

const CustomTooltip = ({ active, payload, label }: any) => {
  if (active && payload && payload.length) {
    return (
      <div className="bg-gray-800/95 backdrop-blur-md p-3 rounded-lg border border-white/10 text-sm">
        <p className="text-gray-300 mb-1">Time: {label}</p>
        {payload.map((entry: any, index: number) => (
          <p key={`tooltip-${index}`} style={{ color: entry.color }}>
            {entry.name}: {entry.value}
          </p>
        ))}
      </div>
    );
  }
  return null;
};

const feedbackData = [
  { time: "00:00", posture: 80, tone: 30, expression: 25 },
  { time: "01:00", posture: 85, tone: 45, expression: 30 },
  { time: "02:00", posture: 60, tone: 65, expression: 35 },
  { time: "03:00", posture: 75, tone: 55, expression: 40 },
  { time: "04:00", posture: 70, tone: 50, expression: 45 },
];

const salesData = [
  { name: "Tone adjustment", value: 45 },
  { name: "Eye contact fix", value: 65 },
  { name: "Expression change", value: 55 },
];

export const RealTimeFeedbackChart = () => (
  <Card className="w-full backdrop-blur-md bg-white/5 border border-white/20 rounded-2xl overflow-hidden mb-6">
    <CardHeader className="px-4 sm:px-6 pt-4 sm:pt-6 pb-2 sm:pb-4">
      <CardTitle className="text-white text-lg sm:text-xl">8.2 – Real-Time Feedback</CardTitle>
      <div className="flex flex-wrap gap-4 mt-2">
        <div className="flex items-center gap-2">
          <div className="w-3 h-3 bg-green-500 rounded-full flex-shrink-0"></div>
          <span className="text-sm text-gray-300 whitespace-nowrap">Posture</span>
        </div>
        <div className="flex items-center gap-2">
          <div className="w-3 h-3 bg-orange-500 rounded-full flex-shrink-0"></div>
          <span className="text-sm text-gray-300 whitespace-nowrap">Tone</span>
        </div>
        <div className="flex items-center gap-2">
          <div className="w-3 h-3 bg-blue-500 rounded-full flex-shrink-0"></div>
          <span className="text-sm text-gray-300 whitespace-nowrap">Expression</span>
        </div>
      </div>
    </CardHeader>
    <CardContent className="px-4 sm:px-6 pb-6 pt-0">
      <div className="h-64 sm:h-80 w-full">
        <ResponsiveContainer width="100%" height="100%">
          <LineChart data={feedbackData} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
            <CartesianGrid strokeDasharray="3 3" stroke="#374151" />
            <XAxis 
              dataKey="time" 
              stroke="#9CA3AF" 
              fontSize={10} 
              tickMargin={8}
              tickLine={false}
            />
            <YAxis 
              stroke="#9CA3AF" 
              fontSize={10} 
              domain={[0, 100]} 
              width={30}
              tickLine={false}
              axisLine={false}
            />
            <Tooltip 
  content={<CustomTooltip />} 
  cursor={{ fill: 'transparent' }} 
  wrapperStyle={{ background: 'transparent', border: 'none', boxShadow: 'none' }}
/>
            <Line
              type="monotone"
              dataKey="posture"
              stroke="#10B981"
              strokeWidth={2}
              dot={false}
              activeDot={{ r: 4 }}
            />
            <Line
              type="monotone"
              dataKey="tone"
              stroke="#F59E0B"
              strokeWidth={2}
              dot={false}
              activeDot={{ r: 4 }}
            />
            <Line
              type="monotone"
              dataKey="expression"
              stroke="#3B82F6"
              strokeWidth={2}
              dot={false}
              activeDot={{ r: 4 }}
            />
          </LineChart>
        </ResponsiveContainer>
      </div>
    </CardContent>
  </Card>
);

interface FeedbackData {
  [key: string]: {
    Feedback_given: number;
    Correction_taken: number;
  };
}

interface ApiResponse {
  conversationId: string;
  output: FeedbackData;
  _id: string;
  id: string;
}

export const SalesEmotionalChart = ({ conversationId }: { conversationId: string }) => {
  const [isMobile, setIsMobile] = useState(false);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [data, setData] = useState<ApiResponse | null>(null);

  useEffect(() => {
    const handleResize = () => {
      setIsMobile(window.innerWidth < 640);
    };
    
    handleResize();
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  useEffect(() => {
    const fetchData = async () => {
      if (!conversationId) return;
      
      setLoading(true);
      setError(null);
      
      try {
        const response = await fetch(
          "https://n8n-nzgas-u27047.vm.elestio.app/webhook/6eb7a33e-26c6-4e42-ba50-96cc32448188",
          {
            method: "POST",
            headers: {
              "Content-Type": "application/json",
            },
            body: JSON.stringify({ conversationId }),
          }
        );

        if (!response.ok) {
          throw new Error(`HTTP error! status: ${response.status}`);
        }

        const responseText = await response.text();
        if (!responseText.trim()) {
          throw new Error('Empty response received from server');
        }

        const result = JSON.parse(responseText);
        setData(result);
      } catch (err) {
        console.error("Error fetching sales emotional data:", err);
        setError(err instanceof Error ? err.message : "An unknown error occurred");
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, [conversationId]);

  // Transform the API data into the format expected by the chart
  const salesData = data?.output ? Object.entries(data.output).map(([key, value]) => ({
    name: key.split('_').map(word => word.charAt(0).toUpperCase() + word.slice(1)).join(' '),
    'Feedback Given': value.Feedback_given,
    'Correction Taken': value.Correction_taken,
    total: value.Feedback_given + value.Correction_taken
  })) : [];

  if (loading) {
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

  if (error) {
    return (
      <Card className="w-full backdrop-blur-md bg-white/5 border border-red-500/20 rounded-2xl p-6">
        <CardContent className="text-red-400">
          Error loading sales emotional data: {error}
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
        <CardTitle className="text-white text-lg sm:text-xl">8.5 – Sales Emotional Calibration</CardTitle>
        <div className="flex flex-wrap gap-4 mt-2">
          <div className="flex items-center gap-2">
            <div className="w-3 h-3 bg-yellow-500 rounded-full flex-shrink-0"></div>
            <span className="text-sm text-gray-300 whitespace-nowrap">Feedback Given</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-3 h-3 bg-gray-500 rounded-full flex-shrink-0"></div>
            <span className="text-sm text-gray-300 whitespace-nowrap">Correction taken</span>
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
              bottom: 5 
            }}
            barGap={isMobile ? 15 : 25}
            barCategoryGap={isMobile ? '15%' : '25%'}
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
                value: 'Severity (%)',
                angle: -90,
                position: 'insideLeft',
                offset: -15,
                style: { 
                  textAnchor: 'middle',
                  fill: '#9CA3AF',
                  fontSize: isMobile ? 10 : 12
                }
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
                    cursor: 'default',
                    opacity: 1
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
                    cursor: 'default',
                    opacity: 1
                  }}
                />
              ))}
            </Bar>
            <Tooltip 
              formatter={(value, name) => [`${value}`, name]}
              labelFormatter={(label) => label}
              contentStyle={{
                backgroundColor: 'rgba(31, 41, 55, 0.9)',
                border: '1px solid #4B5563',
                borderRadius: '0.5rem',
                color: '#F3F4F6',
                fontSize: '0.875rem',
                padding: '0.5rem 1rem'
              }}
              itemStyle={{
                color: '#F3F4F6',
                padding: '0.25rem 0',
                display: 'flex',
                alignItems: 'center',
                gap: '0.5rem'
              }}
              labelStyle={{
                color: '#9CA3AF',
                fontWeight: 500,
                marginBottom: '0.5rem',
                borderBottom: '1px solid #4B5563',
                paddingBottom: '0.5rem'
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

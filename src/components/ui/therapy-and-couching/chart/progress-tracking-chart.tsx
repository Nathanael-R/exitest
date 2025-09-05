"use client"

import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts'

export interface ProgressDataPoint {
  session: number;
  emotionalScore: number;
}

interface ProgressTrackingChartProps {
  progressData: ProgressDataPoint[];
}

// Default data in case none is provided
const defaultData: ProgressDataPoint[] = [
  { session: 1, emotionalScore: 0 },
  { session: 2, emotionalScore: 0 },
  { session: 3, emotionalScore: 0 },
]

export function ProgressTrackingChart({ progressData = defaultData }: ProgressTrackingChartProps) {
  // Transform data to include both emotionalScore and value for compatibility
  const chartData = progressData.map(item => ({
    ...item,
    value: item.emotionalScore,
    name: `Session ${item.session}`
  }));

  return (
    <div className="space-y-4">
      <h3 className="text-lg font-medium text-gray-100">Emotional Progress Over Sessions</h3>
      <div className="h-64">
        <ResponsiveContainer width="100%" height="100%">
          <LineChart data={chartData}>
            <CartesianGrid strokeDasharray="3 3" stroke="#374151" />
            <XAxis
              dataKey="session"
              tick={{ fill: '#9ca3af', fontSize: 12 }}
              tickFormatter={(value) => `Session ${value}`}
              tickLine={false}
              axisLine={{ stroke: '#374151' }}
            />
            <YAxis
              domain={[0, 10]}
              tick={{ fill: '#9ca3af', fontSize: 12 }}
              tickLine={false}
              axisLine={{ stroke: '#374151' }}
              tickFormatter={(value) => value.toFixed(1)}
            />
            <Tooltip 
              content={({ active, payload }) => {
                if (!active || !payload || !payload.length) return null;
                const data = payload[0].payload;
                return (
                  <div className="bg-white p-2 border border-gray-200 rounded shadow-sm">
                    <p className="font-medium">Session {data.session}</p>
                    <p>Emotional Score: {data.emotionalScore.toFixed(1)}</p>
                  </div>
                );
              }}
            />
            <Line
              type="monotone"
              dataKey="emotionalScore"
              name="Emotional Score"
              stroke="#3b82f6"
              strokeWidth={2}
              dot={{ r: 4, fill: '#3b82f6' }}
              activeDot={{ r: 6, fill: '#2563eb' }}
            />
          </LineChart>
        </ResponsiveContainer>
      </div>

      <div className="text-xs text-gray-400 space-y-1">
        <p>Significant reduction in avoidance during conflict topics.</p>
        <p>"Improved body openness (more forward posture, longer eye contact)"</p>
        <div className="flex justify-end space-x-4">
          <span>(X) Sessions, (Y) Severity</span>
        </div>
      </div>
    </div>
  )
}

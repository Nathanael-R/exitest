"use client"

import { Area, AreaChart, ResponsiveContainer, XAxis, YAxis, Tooltip } from "recharts"

export interface StressSignal {
  timestamp: string
  severity: number
  notes: string
}

interface StressDetectionChartProps {
  stressSignals: StressSignal[]
}

export function StressDetectionChart({ stressSignals }: StressDetectionChartProps) {
  // Format the data for the chart
  const chartData = stressSignals.map(signal => ({
    time: new Date(signal.timestamp).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
    value: signal.severity,
    notes: signal.notes
  }))

  return (
    <div className="h-64">
      <ResponsiveContainer width="100%" height="100%">
        <AreaChart data={chartData}>
          <defs>
            <linearGradient id="stressGradient" x1="0" y1="0" x2="0" y2="1">
              <stop offset="5%" stopColor="#dc2626" stopOpacity={0.9} />
              <stop offset="50%" stopColor="#b91c1c" stopOpacity={0.6} />
              <stop offset="95%" stopColor="#7f1d1d" stopOpacity={0.3} />
            </linearGradient>
          </defs>
          <XAxis 
            dataKey="time" 
            axisLine={false} 
            tickLine={false} 
            tick={{ fill: "#9ca3af", fontSize: 12 }} 
          />
          <YAxis 
            axisLine={false} 
            tickLine={false} 
            tick={{ fill: "#9ca3af", fontSize: 12 }} 
            domain={[0, 10]}
            label={{ value: 'Severity', angle: -90, position: 'insideLeft', fill: '#9ca3af' }}
          />
          <Tooltip 
            content={({ active, payload }) => {
              if (active && payload && payload.length) {
                return (
                  <div className="bg-gray-800 p-3 border border-gray-700 rounded-lg">
                    <p className="text-sm text-gray-300">{payload[0].payload.time}</p>
                    <p className="font-medium">Severity: {payload[0].value}/10</p>
                    <p className="text-xs text-gray-400 mt-1">{payload[0].payload.notes}</p>
                  </div>
                )
              }
              return null
            }}
          />
          <Area
            type="monotone"
            dataKey="value"
            stroke="#dc2626"
            strokeWidth={2}
            fillOpacity={1}
            fill="url(#stressGradient)"
          />
        </AreaChart>
      </ResponsiveContainer>
    </div>
  )
}

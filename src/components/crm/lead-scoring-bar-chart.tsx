"use client"

import { BarChart, Bar, XAxis, YAxis, ResponsiveContainer, Cell } from "recharts"

const data = [
  { name: "Emotional\nScore", value: 50, color: "#10b981" },
  { name: "Body\nLanguage", value: 70, color: "#10b981" },
  { name: "Verbal\nIntent", value: 90, color: "#10b981" },
  { name: "Objection\nPenalty", value: -20, color: "#ef4444" },
]

export function LeadScoringBarChart() {
  return (
    <div className="h-80">
      <ResponsiveContainer width="100%" height="100%">
        <BarChart data={data} margin={{ top: 20, right: 30, left: 20, bottom: 60 }}>
          <XAxis
            dataKey="name"
            axisLine={false}
            tickLine={false}
            tick={{ fill: "#9ca3af", fontSize: 12 }}
            interval={0}
          />
          <YAxis
            domain={[-100, 100]}
            axisLine={false}
            tickLine={false}
            tick={{ fill: "#9ca3af", fontSize: 12 }}
            ticks={[-100, -80, -60, -40, -20, 0, 20, 40, 60, 80, 100]}
          />
          <Bar dataKey="value" radius={[4, 4, 0, 0]}>
            {data.map((entry, index) => (
              <Cell key={`cell-${index}`} fill={entry.color} />
            ))}
          </Bar>
        </BarChart>
      </ResponsiveContainer>
    </div>
  )
}

import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import React from 'react'

function MoodAnalysis() {
  return (
        <Card className="border-white/20 rounded-2xl backdrop-blur-md bg-white/5">
          <CardHeader>
            <CardTitle className="text-lg font-medium text-white">
              5.1 - Mood Analysis of Participants
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {[
                {
                  name: "Brian",
                  segments: [
                    { color: "bg-yellow-400", width: "15%" },
                    { color: "bg-orange-500", width: "20%" },
                    { color: "bg-red-500", width: "25%" },
                    { color: "bg-orange-600", width: "40%" },
                  ],
                },
                {
                  name: "Alex",
                  segments: [
                    { color: "bg-yellow-400", width: "10%" },
                    { color: "bg-red-600", width: "30%" },
                    { color: "bg-yellow-300", width: "35%" },
                    { color: "bg-orange-500", width: "25%" },
                  ],
                },
                {
                  name: "Kelly",
                  segments: [
                    { color: "bg-yellow-200", width: "20%" },
                    { color: "bg-orange-400", width: "25%" },
                    { color: "bg-orange-600", width: "30%" },
                    { color: "bg-red-500", width: "25%" },
                  ],
                },
                {
                  name: "Chen",
                  segments: [
                    { color: "bg-yellow-300", width: "25%" },
                    { color: "bg-orange-500", width: "35%" },
                    { color: "bg-red-500", width: "20%" },
                    { color: "bg-orange-600", width: "20%" },
                  ],
                },
              ].map((participant, index) => (
                <div key={index} className="flex items-center gap-4">
                  <div className="w-12 text-sm text-gray-300">
                    {participant.name}
                  </div>
                  <div className="flex-1 h-8 bg-gray-800 rounded flex overflow-hidden">
                    {participant.segments.map((segment, segIndex) => (
                      <div
                        key={segIndex}
                        className={`${segment.color} h-full`}
                        style={{ width: segment.width }}
                      ></div>
                    ))}
                  </div>
                </div>
              ))}

              {/* Time labels */}
              <div className="flex justify-between text-xs text-gray-400 mt-2 ml-16">
                <span>00:00</span>
                <span>01:00</span>
                <span>02:00</span>
                <span>03:00</span>
                <span>04:00</span>
                <span>05:00</span>
                <span>06:00</span>
              </div>

              <div className="flex items-center justify-end mt-4">
                <div className="text-xs text-gray-400 writing-mode-vertical transform rotate-180">
                  Mood Intensity
                </div>
              </div>
            </div>
          </CardContent>
        </Card>
  )
}

export default MoodAnalysis
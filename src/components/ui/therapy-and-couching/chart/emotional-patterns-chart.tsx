"use client"

// Define the emotion data structure for the timeline
export interface EmotionSegment {
  startTime: number // in minutes
  endTime: number // in minutes
  emotion: string
  intensity: number // 0-1 scale
}

interface EmotionalPatternsTimelineProps {
  emotionSegments?: EmotionSegment[]
  totalDuration?: number // in minutes, default 360 (6 hours)
}

// Color mapping based on intensity levels (matching the image gradient)
const getEmotionColor = (intensity: number): string => {
  // Create a gradient from light cream to red to orange based on intensity
  if (intensity <= 0.2) return "#f5f5dc" // Light cream
  if (intensity <= 0.4) return "#daa520" // Gold
  if (intensity <= 0.6) return "#ff8c00" // Dark orange
  if (intensity <= 0.8) return "#ff4500" // Red orange
  return "#ff6347" // Tomato red
}

export function EmotionalPatternsTimeline({
  emotionSegments = [
    { startTime: 0, endTime: 60, emotion: "calm", intensity: 0.2 },
    { startTime: 60, endTime: 120, emotion: "engaged", intensity: 0.4 },
    { startTime: 120, endTime: 180, emotion: "focused", intensity: 0.6 },
    { startTime: 180, endTime: 240, emotion: "stressed", intensity: 0.8 },
    { startTime: 240, endTime: 300, emotion: "intense", intensity: 0.9 },
    { startTime: 300, endTime: 360, emotion: "relieved", intensity: 0.5 },
  ],
  totalDuration = 360,
}: EmotionalPatternsTimelineProps) {
  // Generate time markers (every hour)
  const timeMarkers = []
  for (let i = 0; i <= totalDuration; i += 60) {
    const hours = Math.floor(i / 60)
    const minutes = i % 60
    const timeString = `${hours.toString().padStart(2, "0")}:${minutes.toString().padStart(2, "0")}`
    timeMarkers.push({ time: i, label: timeString })
  }

  // Generate intensity legend colors
  const intensityLevels = [0.1, 0.3, 0.5, 0.7, 0.9]

  return (
    <div className="p-2 sm:p-4 md:p-6 rounded-lg">
      <div className="relative">
        {/* Timeline bar container */}
        <div className="flex flex-col sm:flex-row items-start sm:items-center mb-2 sm:mb-4 space-y-2 sm:space-y-0">
          <div className="w-full sm:flex-1 relative">
            <div className="h-6 sm:h-8 rounded flex overflow-hidden">
              {emotionSegments.map((segment, index) => {
                const widthPercentage = ((segment.endTime - segment.startTime) / totalDuration) * 100
                return (
                  <div
                    key={index}
                    className="h-full transition-all duration-300"
                    style={{
                      width: `${widthPercentage}%`,
                      backgroundColor: getEmotionColor(segment.intensity),
                    }}
                    title={`${segment.emotion} (${segment.intensity})`}
                  />
                )
              })}
            </div>
          </div>
        </div>

        {/* Time markers */}
        <div className="mt-2 sm:mt-4 overflow-x-auto">
          <div className="min-w-max">
            <div className="flex justify-between px-2 sm:px-4">
              {timeMarkers.map((marker, index) => (
                <div key={index} className="flex flex-col items-center">
                  {/* Vertical dotted line */}
                  <div
                    className="w-px mb-1 sm:mb-2"
                    style={{
                      height: "20px",
                      borderLeft: "1px dotted #6b7280",
                    }}
                  />
                  {/* Time label */}
                  <span className="text-gray-400 text-[10px] sm:text-xs whitespace-nowrap">
                    {marker.label}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Intensity legend */}
      <div className="mt-4 sm:mt-6 flex flex-col items-center">
        <div className="text-gray-400 text-xs sm:text-sm mb-1">Intensity</div>
        <div className="w-full max-w-xs">
          <div className="flex items-center justify-between px-2">
            <span className="text-[10px] sm:text-xs text-gray-400">Low</span>
            <div className="flex-1 mx-2 h-4 rounded-full overflow-hidden">
              <div className="h-full flex">
                {intensityLevels.map((intensity, index) => (
                  <div 
                    key={index} 
                    className="h-full flex-1" 
                    style={{ backgroundColor: getEmotionColor(intensity) }}
                  />
                ))}
              </div>
            </div>
            <span className="text-[10px] sm:text-xs text-gray-400">High</span>
          </div>
        </div>
      </div>
    </div>
  )
}

export default EmotionalPatternsTimeline

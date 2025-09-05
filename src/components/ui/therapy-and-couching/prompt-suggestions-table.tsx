"use client"

import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"

const suggestions = [
  {
    timestamp: new Date().toISOString(),
    emotion: "fear",
    suggestedPrompt: "Normalize uncertainty - 'It's okay not to have all the answers right now.'",
  },
  {
    timestamp: new Date(Date.now() - 1000 * 60 * 5).toISOString(),
    emotion: "frustration",
    suggestedPrompt: "Ask: 'What do you feel stuck with the most right now?'",
  },
  {
    timestamp: new Date(Date.now() - 1000 * 60 * 10).toISOString(),
    emotion: "anger",
    suggestedPrompt: "Ask: 'Can you tell me what that brought up for you?'",
  },
  {
    timestamp: new Date(Date.now() - 1000 * 60 * 15).toISOString(),
    emotion: "sadness",
    suggestedPrompt: "Ask: 'What were you feeling in that silence?'",
  },
]

export interface PromptSuggestion {
  timestamp: string
  emotion: string
  suggestedPrompt: string
}

interface PromptSuggestionsTableProps {
  data?: PromptSuggestion[]
}

// Emotion color mapping
const emotionColors: Record<string, string> = {
  happy: 'bg-green-500/20 text-green-400',
  sad: 'bg-blue-500/20 text-blue-400',
  angry: 'bg-red-500/20 text-red-400',
  fearful: 'bg-purple-500/20 text-purple-400',
  surprised: 'bg-yellow-500/20 text-yellow-400',
  disgusted: 'bg-indigo-500/20 text-indigo-400',
  neutral: 'bg-gray-500/20 text-gray-400',
}

export function PromptSuggestionsTable({ data = suggestions }: PromptSuggestionsTableProps) {
  // Format timestamp to a more readable format
  const formatTime = (timestamp: string) => {
    return new Date(timestamp).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
  };

  // Format date to a more readable format
  const formatDate = (timestamp: string) => {
    return new Date(timestamp).toLocaleDateString();
  };

  // Group suggestions by date
  const groupedByDate = data.reduce<Record<string, PromptSuggestion[]>>((acc, suggestion) => {
    const date = formatDate(suggestion.timestamp);
    if (!acc[date]) {
      acc[date] = [];
    }
    acc[date].push(suggestion);
    return acc;
  }, {});

  return (
    <div className="space-y-4">
      {Object.entries(groupedByDate).map(([date, suggestions]) => (
        <div key={date} className="space-y-2">
          <h3 className="text-sm font-medium text-gray-300 px-2">{date}</h3>
          <div className="rounded-lg border border-gray-700 overflow-hidden">
            {/* Desktop Table */}
            <div className="hidden sm:block">
              <Table>
                <TableHeader>
                  <TableRow className="hover:bg-transparent bg-gray-800">
                    <TableHead className="w-[100px] px-3 py-2 text-xs sm:px-4 sm:py-3 sm:text-sm">Time</TableHead>
                    <TableHead className="w-[120px] px-3 py-2 text-xs sm:px-4 sm:py-3 sm:text-sm">Emotion</TableHead>
                    <TableHead className="px-3 py-2 text-xs sm:px-4 sm:py-3 sm:text-sm">Suggested Prompt</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody className="divide-y divide-gray-700">
                  {suggestions.map((suggestion, index) => (
                    <TableRow key={`desktop-${date}-${index}`} className="hover:bg-gray-800/50">
                      <TableCell className="font-mono text-xs px-3 py-2 sm:px-4 sm:py-3 sm:text-sm">
                        {formatTime(suggestion.timestamp)}
                      </TableCell>
                      <TableCell className="px-3 py-2 sm:px-4 sm:py-3">
                        <span 
                          className={`inline-flex items-center px-2 py-0.5 rounded-full text-[10px] sm:text-xs font-medium ${
                            emotionColors[suggestion.emotion.toLowerCase()] || 'bg-gray-500/20 text-gray-300'
                          }`}
                        >
                          {suggestion.emotion.charAt(0).toUpperCase() + suggestion.emotion.slice(1)}
                        </span>
                      </TableCell>
                      <TableCell className="text-gray-300 text-xs px-3 py-2 sm:px-4 sm:py-3 sm:text-sm">
                        {suggestion.suggestedPrompt}
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </div>

            {/* Mobile Cards */}
            <div className="sm:hidden">
              {suggestions.map((suggestion, index) => (
                <div key={`mobile-${date}-${index}`} className="border-b border-gray-700 p-3 hover:bg-gray-800/50 last:border-b-0">
                  <div className="flex justify-between items-start">
                    <span className="font-mono text-xs text-gray-400">
                      {formatTime(suggestion.timestamp)}
                    </span>
                    <span 
                      className={`inline-flex items-center px-2 py-0.5 rounded-full text-[10px] font-medium ${
                        emotionColors[suggestion.emotion.toLowerCase()] || 'bg-gray-500/20 text-gray-300'
                      }`}
                    >
                      {suggestion.emotion.charAt(0).toUpperCase() + suggestion.emotion.slice(1)}
                    </span>
                  </div>
                  <div className="mt-2 text-sm text-gray-200">
                    {suggestion.suggestedPrompt}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      ))}
    </div>
  )
}

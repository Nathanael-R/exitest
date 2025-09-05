"use client"

const reactions = [
  {
    timestamp: "00:00:15",
    trigger: "Guided-breathing",
    response: "Let's take a moment. Inhale deeply... and exhale slowly with me.",
  },
  {
    timestamp: "00:00:35",
    trigger: "Dance moves",
    response: "You're doing great.",
  },
  {
    timestamp: "00:01:05",
    trigger: "Guided-breathing",
    response: "Let's take a moment. Inhale deeply... and exhale slowly with me.",
  },
]

export function AvatarReactionsTable() {
  return (
    <div className="overflow-x-auto">
      <table className="w-full text-sm">
        <thead>
          <tr className="border-b border-gray-700">
            <th className="text-left py-3 px-4 text-gray-400 font-medium">Timestamp</th>
            <th className="text-left py-3 px-4 text-gray-400 font-medium">Trigger</th>
            <th className="text-left py-3 px-4 text-gray-400 font-medium">Response</th>
          </tr>
        </thead>
        <tbody>
          {reactions.map((reaction, index) => (
            <tr key={index} className="border-b border-gray-700/50">
              <td className="py-3 px-4 text-gray-300">{reaction.timestamp}</td>
              <td className="py-3 px-4 text-gray-300">{reaction.trigger}</td>
              <td className="py-3 px-4 text-gray-300">{reaction.response}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}

// src/components/EmotionAnalysis.tsx
import { useQuery } from "@tanstack/react-query";
import { fetchEmotionDetection } from "../api/conversation";

type Props = {
  conversationId: string;
};

export default function EmotionAnalysis({ conversationId }: Props) {
  const { data, isLoading } = useQuery({
    queryKey: ["emotion", conversationId],
    queryFn: () => fetchEmotionDetection(conversationId),
    enabled: !!conversationId,
  });

  if (isLoading) return <p>Loading emotion data...</p>;
  if (!data) return <p>No emotion data found.</p>;

  return (
    <div className="space-y-2 bg-white p-4 shadow-sm rounded">
      <h2 className="text-xl font-semibold mb-2 text-purple-700">🧠 Emotion Detection</h2>

      <p>
        <strong>Score:</strong> {data.output.score}
      </p>
      <p>
        <strong>Label:</strong> {data.output.scoreLabel}
      </p>

      <div>
        <h3 className="font-semibold mt-3">Components:</h3>
        <ul className="list-disc pl-5 text-sm">
          {Object.entries(data.output.components).map(([key, value]) => (
            <li key={key}>
              <strong>{key}:</strong> {value as number}
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}

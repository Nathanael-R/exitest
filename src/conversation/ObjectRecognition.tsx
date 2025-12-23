import { useQuery } from "@tanstack/react-query";
import { fetchObjectRecognition } from "../api/conversation";

type Props = {
  conversationId: string;
};

export default function ObjectRecognition({ conversationId }: Props) {
  const { data, isLoading } = useQuery({
    queryKey: ["object", conversationId],
    queryFn: () => fetchObjectRecognition(conversationId),
    enabled: !!conversationId,
  });

  const first = Array.isArray(data) ? data[0] : undefined;

  if (isLoading) return <p>Loading object recognition data...</p>;
  if (!first || !first.output) return <p>No object recognition data found.</p>;

  return (
    <div className="space-y-2 bg-white p-4 shadow-sm rounded">
      <h2 className="text-xl font-semibold mb-2 text-green-700">🧭 Object Recognition</h2>

      <p>
        <strong>Score:</strong> {first.output.score}
      </p>
      <p>
        <strong>Label:</strong> {first.output.scoreLabel}
      </p>

      <div>
        <h3 className="font-semibold mt-3">Components:</h3>
        <ul className="list-disc pl-5 text-sm">
          {Object.entries(first.output.components).map(([key, value]) => (
            <li key={key}>
              <strong>{key}:</strong> {value as number}
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}

import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { useStrategicDecisionExtraction } from "@/data/hooks/useStrategicDecisions";

function ExtractionNonVerbal({ conversationId }: { conversationId: string }) {
  const { data, isLoading, isError, error } = useStrategicDecisionExtraction(conversationId);
  const conceptResponses = data?.conceptResponses ?? [];
  return (
    <Card className="border-white/20 rounded-2xl backdrop-blur-md bg-white/5">
      <CardHeader>
        <CardTitle className="text-lg font-medium text-white">
          5.4 - Extraction of Non-Verbal Response to Concepts
        </CardTitle>
      </CardHeader>
      <CardContent>
        {isLoading && (
          <div className="text-sm text-gray-400">Loading non-verbal responses…</div>
        )}
        {isError && (
          <div className="text-sm text-red-400">Failed to load non-verbal responses{(error as Error)?.message ? `: ${(error as Error).message}` : "."}</div>
        )}
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b border-gray-800">
                <th className="text-left py-3 px-4 text-sm font-medium text-gray-300">
                  Concept
                </th>
                <th className="text-left py-3 px-4 text-sm font-medium text-gray-300">
                  Reaction
                </th>
                <th className="text-left py-3 px-4 text-sm font-medium text-gray-300">
                  Notes
                </th>
              </tr>
            </thead>
            <tbody>
              {conceptResponses.map((item: { concept: string; reaction: string; notes: string[] }, index: number) => (
                <tr key={index} className="border-b border-gray-800">
                  <td className="py-4 px-4 text-sm text-white">
                    {item.concept}
                  </td>
                  <td className="py-4 px-4 text-sm text-gray-300">
                    {item.reaction}
                  </td>
                  <td className="py-4 px-4">
                    <div className="flex flex-wrap gap-1">
                      {item.notes.map((note, noteIndex) => (
                        <Badge
                          key={noteIndex}
                          variant="secondary"
                          className="bg-white/20 border border-bg-white/50"
                        >
                          {note}
                        </Badge>
                      ))}
                    </div>
                  </td>
                </tr>
              ))}
              {!isLoading && conceptResponses.length === 0 && !isError && (
                <tr>
                  <td className="py-4 px-4 text-sm text-gray-400" colSpan={3}>
                    No concept responses found.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </CardContent>
    </Card>
  );
}

export default ExtractionNonVerbal;

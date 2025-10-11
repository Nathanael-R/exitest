import { useMemo } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { usePromptSuggestions } from "@/data/hooks/useTherapy";
import { Loader } from "lucide-react";
import { useTranslation } from "react-i18next";

// type PromptSuggestion imported via hook

// Uses hook data shape

interface PromptSuggestionsProps {
  conversationId: string;
}

export function PromptSuggestions({ conversationId }: PromptSuggestionsProps) {
  const { data, isLoading, isError, error } =
    usePromptSuggestions(conversationId);
  const suggestions = useMemo(() => data ?? [], [data]);
  const { t } = useTranslation();
  const formatTime = (timeString: string) => {
    // If the time string is already in HH:MM format, return it as is
    if (/^\d{1,2}:\d{2}$/.test(timeString)) {
      return timeString;
    }

    // Fallback for any other time format (though we don't expect any with the current data)
    try {
      // Try to parse as a date string
      const date = new Date(timeString);
      if (!isNaN(date.getTime())) {
        return date.toLocaleTimeString("en-US", {
          hour: "2-digit",
          minute: "2-digit",
          hour12: false,
        });
      }
    } catch {
      console.warn("Could not parse time string:", timeString);
    }

    // If all else fails, return the original string
    return timeString;
  };

  if (isLoading) {
    return (
      <Card className="rounded-2xl backdrop-blur-md bg-white/10 border border-white/20">
        <CardHeader>
          <CardTitle className="text-white">
            7.4.2 – {t('workflows.therapy.sections.fifth.title')}
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="text-gray-400 text-center py-4">
            <Loader className="animate-spin" />
          </div>
        </CardContent>
      </Card>
    );
  }

  if (isError) {
    return (
      <Card className="rounded-2xl backdrop-blur-md bg-white/10 border border-white/20">
        <CardHeader>
          <CardTitle className="text-white">
            7.4.2 – {t('workflows.therapy.sections.fifth.title')}
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="text-red-400 text-center py-4">
            {String(
              (error as Error)?.message ?? "Failed to load prompt suggestions."
            )}
          </div>
        </CardContent>
      </Card>
    );
  }

  if (suggestions.length === 0) {
    return (
      <Card className="rounded-2xl backdrop-blur-md bg-white/10 border border-white/20">
        <CardHeader>
          <CardTitle className="text-white">
            7.4.2 – {t('workflows.therapy.sections.fifth.title')}
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="text-gray-400 text-center py-4">
            No prompt suggestions available
          </div>
        </CardContent>
      </Card>
    );
  }

  return (
    <Card className="rounded-2xl backdrop-blur-md bg-white/10 border border-white/20">
      <CardHeader>
        <CardTitle className="text-white">
          7.4.2 – {t('workflows.therapy.sections.fifth.title')}
        </CardTitle>
      </CardHeader>
      <CardContent>
        <div className="overflow-x-auto border border-white/20 rounded-2xl">
          {/* Desktop Table */}
          <div className="hidden md:block">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-white/20">
                  <th className="text-left py-3 px-4 text-gray-300 w-1/3">
                    {t('workflows.therapy.sections.fifth.table.emotion')}
                  </th>
                  <th className="text-left py-3 px-4 text-gray-300 w-1/3">
                    {t('workflows.therapy.sections.fifth.table.timestamp')}
                  </th>
                  <th className="text-left py-3 px-4 text-gray-300 w-1/3">
                    {t('workflows.therapy.sections.fifth.table.prompt')}
                  </th>
                </tr>
              </thead>
              <tbody className="text-gray-400">
                {suggestions.map((suggestion, index) => (
                  <tr
                    key={index}
                    className="border-b border-white/20 hover:bg-white/5"
                  >
                    <td className="py-3 px-4">
                      {formatTime(suggestion.timestamp)}
                    </td>
                    <td className="py-3 px-4 capitalize">
                      {suggestion.emotion}
                    </td>
                    <td className="py-3 px-4">{suggestion.suggestedPrompt}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {/* Mobile Cards */}
          <div className="md:hidden space-y-4">
            {suggestions.map((suggestion, index) => (
              <div key={index} className="bg-white/5 rounded-lg p-4">
                <div className="flex justify-between items-start mb-2">
                  <span className="text-sm font-medium text-white">
                    {formatTime(suggestion.timestamp)}
                  </span>
                  <span className="px-2 py-1 bg-white/10 rounded-full text-xs text-white capitalize">
                    {suggestion.emotion}
                  </span>
                </div>
                <p className="text-sm text-gray-300">
                  {suggestion.suggestedPrompt}
                </p>
              </div>
            ))}
          </div>
        </div>
      </CardContent>
    </Card>
  );
}

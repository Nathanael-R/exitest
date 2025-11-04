import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import InfoTable from "@/components/ui/info-table";
import { usePromptSuggestions } from "@/data/hooks/useTherapy";
import { Loader } from "lucide-react";
import { useMemo } from "react";
import { useTranslation } from "react-i18next";

interface PromptSuggestionsProps {
  conversationId: string;
}

export function PromptSuggestions({ conversationId }: PromptSuggestionsProps) {
  const { data, isLoading, isError, error } =
    usePromptSuggestions(conversationId);
  const suggestions = useMemo(() => data ?? [], [data]);
  const { t } = useTranslation();
  const rows = useMemo(() =>
    suggestions.map((s) => ({
      timestamp: s.timestamp,
      emotion: s.emotion,
      prompt: s.suggestedPrompt,
    })),
  [suggestions]);
  const formatTime = (timeString: string) => {
    if (/^\d{1,2}:\d{2}$/.test(timeString)) {
      return timeString;
    }

    try {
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

    return timeString;
  };

  if (isLoading) {
    return (
      <Card className="rounded-2xl backdrop-blur-md bg-white/10 border border-white/20">
        <CardHeader>
          <CardTitle className="text-white">
            7.4.2 – {t("workflows.therapy.sections.fifth.title")}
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
            7.4.2 – {t("workflows.therapy.sections.fifth.title")}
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
            7.4.2 – {t("workflows.therapy.sections.fifth.title")}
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
          7.4.2 – {t("workflows.therapy.sections.fifth.title")}
        </CardTitle>
      </CardHeader>
      <CardContent>
        <div className="rounded-2xl">
          <InfoTable
            className="border-none bg-transparent"
            rowKey={(r, i) => i}
            columns={[
              {
                header: t(
                  "workflows.therapy.sections.fifth.table.timestamp",
                  "Timestamp"
                ),
                accessor: "timestamp",
                render: (v: unknown) => formatTime(String(v ?? "")),
              },
              {
                header: t(
                  "workflows.therapy.sections.fifth.table.emotion",
                  "Emotion"
                ),
                accessor: "emotion",
                render: (v: unknown) => (
                  <span className="capitalize">{String(v ?? "")}</span>
                ),
              },
              {
                header: t(
                  "workflows.therapy.sections.fifth.table.prompt",
                  "Prompt"
                ),
                accessor: "prompt",
                render: (v: unknown) => String(v ?? ""),
              },
            ]}
            data={rows}
          />
        </div>
      </CardContent>
    </Card>
  );
}

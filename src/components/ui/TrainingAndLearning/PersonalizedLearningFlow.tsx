"use client";

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { useEffect, useMemo } from "react";
import { useLearningFlow } from "@/data/hooks/useTraining";
import InfoTable, { type InfoTableColumn } from "@/components/ui/info-table";
// types via fetcher

export function PersonalizedLearningFlow({
  conversationId,
}: {
  conversationId: string;
}) {
  const { data, isLoading, isError, error } = useLearningFlow(conversationId);

  // Row shape used by the table
  interface LearningFlowRow extends Record<string, unknown> {
    timestamp: string;
    user_mood: string;
    suggested_action: string;
    contextNote?: string;
  }

  // Normalize ANY of these possible backend shapes:
  // 1) Array<LearningFlowDataOld> (current fetcher contract)
  //    { _id, conversationId, action, triggeredBy[], contextNote, timestamp }
  // 2) { _id, conversationId, output: Array<{ timestamp, user_mood, suggested_action }> }
  // 3) Direct array of { timestamp, user_mood, suggested_action }
  const rows = useMemo<LearningFlowRow[]>(() => {
    if (!data) return [];
    const raw: unknown = data;

    const extract = (arr: unknown[]): LearningFlowRow[] => {
      return arr
        .filter(Boolean)
        .map((item) => {
          if (!item || typeof item !== "object") return null;
          const obj = item as Record<string, unknown>;
          const timestamp = typeof obj.timestamp === "string" ? obj.timestamp : "";
          // Prefer explicit backend mood field, else fallback to 'action'
          const user_mood = typeof obj.user_mood === "string" ? obj.user_mood : (typeof obj.action === "string" ? obj.action : "");
            const suggested_action = typeof obj.suggested_action === "string"
            ? obj.suggested_action
            : (typeof obj.action === "string" ? obj.action : "");
          const contextNote = typeof obj.contextNote === "string"
            ? obj.contextNote
            : Array.isArray(obj.triggeredBy)
              ? (obj.triggeredBy as unknown[]).filter(x => typeof x === 'string').join(', ')
              : undefined;
          return {
            timestamp,
            user_mood,
            suggested_action,
            contextNote,
          } as LearningFlowRow;
        })
        .filter(Boolean) as LearningFlowRow[];
    };

    // Case 2: object with output
    if (!Array.isArray(raw) && typeof raw === 'object' && 'output' in (raw as Record<string, unknown>)) {
      const maybeOut = (raw as Record<string, unknown>).output;
      if (Array.isArray(maybeOut)) return extract(maybeOut);
    }

    // Case 1 or 3: array directly OR wrapper array containing one object with output
    if (Array.isArray(raw)) {
      if (raw.length === 1) {
        const first = raw[0];
        if (first && typeof first === 'object' && 'output' in (first as Record<string, unknown>)) {
          const out = (first as Record<string, unknown>).output;
          if (Array.isArray(out)) return extract(out);
        }
      }
      return extract(raw);
    }

    return [];
  }, [data]);

  useEffect(() => {
    // Dev trace
    console.log("[LearningFlow] rows", rows);
  }, [rows]);

  const formatAction = (action: string) => {
    return action
      .split("_")
      .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
      .join(" ");
  };

  if (isLoading) {
    return (
      <Card className="w-full backdrop-blur-md bg-white/5 border border-white/20 rounded-2xl p-6 mb-6">
        <CardContent className="flex items-center justify-center h-32">
          <div className="animate-pulse text-gray-400">
            Loading learning flow data...
          </div>
        </CardContent>
      </Card>
    );
  }

  if (isError) {
    return (
      <Card className="w-full backdrop-blur-md bg-white/5 border border-red-500/20 rounded-2xl p-6 mb-6">
        <CardContent className="text-red-400">
          Error loading learning flow data:{" "}
          {String((error as Error)?.message || error)}
        </CardContent>
      </Card>
    );
  }

  // Define columns for InfoTable (retain original headers semantics)
  const columns: InfoTableColumn<LearningFlowRow>[] = [
    {
      header: "Time",
      accessor: "timestamp",
      className: "w-[10%] text-xs uppercase tracking-wider text-gray-300",
      cellClassName: "text-white/90 text-sm",
      render: (val) => (typeof val === 'string' && val ? val : '--:--'),
    },
    {
      header: "Emotional Cues",
      accessor: "user_mood",
      className: "w-[30%] text-xs uppercase tracking-wider text-gray-300",
      cellClassName: "text-white/90 text-sm capitalize",
      render: (val) => (typeof val === 'string' && val ? val : '—'),
    },
    {
      header: "Response",
      accessor: "suggested_action",
      className: "w-[15%] text-xs uppercase tracking-wider text-gray-300",
      cellClassName: "text-white/90 text-xs",
      render: (val) => (typeof val === 'string' ? formatAction(val) : '—'),
    },
    {
      header: "Context Note",
      accessor: "contextNote",
      className: "w-[45%] text-xs uppercase tracking-wider text-gray-300",
      cellClassName: "text-white/70 text-xs",
      render: (val) => (val ? String(val) : '—'),
    },
  ];

  return (
    <Card className="w-full backdrop-blur-md bg-white/5 border border-white/20 rounded-2xl overflow-hidden mb-6">
      <CardHeader className="px-4 sm:px-6 pt-4 sm:pt-6 pb-2 sm:pb-4">
        <CardTitle className="text-white text-lg sm:text-xl">
          8.4 – Personalized Learning Flow Based on Mood
        </CardTitle>
      </CardHeader>
      <CardContent className="p-4">
        <InfoTable<LearningFlowRow>
          columns={columns}
          data={rows}
          rowKey={(row, i) => `${row.timestamp || i}-${i}`}
          className="border-white/10"
        />
      </CardContent>
    </Card>
  );
}

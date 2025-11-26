export interface BehaviorTimelineItem {
  timestamp: string;
  body_lang?: string;
  body_lang_context?: string;
  facial_expression?: string;
  confidence?: number;
  emotional_state?: string;
}

export interface VisualSummaryItem {
  timestamp: string;
  visual_summary: string;
}

export interface ObjectRecognitionItem {
  timestamp: string;
  Behavior_Tag: string[];
  items: string[];
}

import { withLang, withLangInit } from "@/lib/withLang";

const TIMELINE_URL = withLang(
  "https://n8n-nzgas-u27047.vm.elestio.app/webhook/95a2b609-3843-4617-b78c-c433ada13777"
);
const VISUAL_SUMMARIES_URL = withLang(
  "https://n8n-nzgas-u27047.vm.elestio.app/webhook/0be17074-6561-4595-8e09-3c2d18a88203"
);
const OBJECT_RECOGNITION_URL = withLang(
  "https://n8n-nzgas-u27047.vm.elestio.app/webhook/57129afe-3e4b-4259-8ff7-93dd4ab1d20d"
);

async function postJson(url: string, body: unknown): Promise<string> {
  const res = await fetch(
    url,
    withLangInit({
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(body),
    })
  );
  if (!res.ok) {
    const text = await res.text();
    throw new Error(`${url} HTTP ${res.status} ${text}`);
  }
  return res.text();
}

export async function fetchBehaviorTimeline(
  conversationId: string
): Promise<BehaviorTimelineItem[]> {
  const responseText = await postJson(TIMELINE_URL, { conversationId });
  if (!responseText.trim()) return [];

  let parsed: unknown;
  try {
    parsed = JSON.parse(responseText);
  } catch {
    throw new Error("Received invalid JSON response from server");
  }

  const maybeOutput = (parsed as { output?: unknown })?.output;
  const rawOutput: unknown[] = Array.isArray(maybeOutput) ? maybeOutput : [];
  const safeNum = (v: unknown) => {
    const n = typeof v === "number" ? v : parseFloat(String(v));
    return isNaN(n) ? 0 : Math.min(Math.max(n, 0), 1);
  };

  return rawOutput.map((item) => {
    const r = (item && typeof item === "object")
      ? (item as Record<string, unknown>)
      : {};
    return {
      timestamp: typeof r.timestamp === "string" && r.timestamp
        ? r.timestamp
        : new Date().toISOString(),
      emotional_state:
        typeof r.emotional_state === "string" && r.emotional_state
          ? (r.emotional_state as string)
          : "unknown",
      facial_expression:
        typeof r.facial_expression === "string" && r.facial_expression
          ? (r.facial_expression as string)
          : "No expression detected",
      body_lang:
        typeof r.body_lang === "string" && r.body_lang
          ? (r.body_lang as string)
          : "No body language data",
      body_lang_context:
        typeof r.body_lang_context === "string" ? (r.body_lang_context as string) : undefined,
      confidence: safeNum(r.confidence),
    } as BehaviorTimelineItem;
  });
}

export async function fetchVisualSummaries(
  conversationId: string
): Promise<VisualSummaryItem[]> {
  const responseText = await postJson(VISUAL_SUMMARIES_URL, { conversationId });
  if (!responseText.trim()) return [];
  let parsed: unknown;
  try {
    parsed = JSON.parse(responseText);
  } catch {
    throw new Error("Invalid JSON from visual summaries endpoint");
  }
  const out = (parsed as { output?: unknown })?.output;
  const arr: unknown[] = Array.isArray(out) ? out : [];
  return arr
    .filter((x) => x && typeof x === "object")
    .map((x) => {
      const r = x as Record<string, unknown>;
      return {
        timestamp:
          typeof r.timestamp === "string" && r.timestamp
            ? (r.timestamp as string)
            : "00:00:00",
        visual_summary:
          typeof r.visual_summary === "string" && r.visual_summary
            ? (r.visual_summary as string)
            : "No summary available",
      } as VisualSummaryItem;
    });
}

export async function fetchObjectRecognition(
  conversationId: string
): Promise<ObjectRecognitionItem[]> {
  const responseText = await postJson(OBJECT_RECOGNITION_URL, { conversationId });
  if (!responseText.trim()) return [];
  let parsed: unknown;
  try {
    parsed = JSON.parse(responseText);
  } catch {
    throw new Error("Invalid JSON from object recognition endpoint");
  }
  const out = (parsed as { output?: unknown })?.output;
  const arr: unknown[] = Array.isArray(out) ? out : [];
  return arr
    .filter((x) => x && typeof x === "object")
    .map((x) => {
      const r = x as Record<string, unknown>;
      const ensureStrArray = (v: unknown) =>
        Array.isArray(v) ? (v.filter((s) => typeof s === "string") as string[]) : [];
      return {
        timestamp:
          typeof r.timestamp === "string" && r.timestamp
            ? (r.timestamp as string)
            : new Date().toISOString(),
        Behavior_Tag: ensureStrArray(r.Behavior_Tag),
        items: ensureStrArray(r.items),
      } as ObjectRecognitionItem;
    });
}

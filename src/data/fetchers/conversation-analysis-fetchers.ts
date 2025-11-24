import { withLang, withLangInit } from "@/lib/withLang";

export type ConversationPersona = "coach" | "CEO" | "speaker" | "salesperson";

export interface EmotionalDataPoint {
  timestamp: string;
  emotional_state: string | null;
  confidence: number;
  type: string;
}

export interface EmotionalHighlightsData {
  output: EmotionalDataPoint[];
}

export interface NeedsObjectionsIdeas {
  needs: string[];
  objections: string[];
  ideas: string[];
}

export interface ProtocolItem {
  Timestamp: string;
  Transcript: string;
  Emotion: string;
  "Body Posture": string;
  Highlight: string;
  Recommendation: string;
}

export interface ProtocolData {
  _id?: string;
  conversationId?: string;
  output: ProtocolItem[];
}

export interface FollowUpData {
  _id?: string;
  conversationId?: string;
  action: string;
  recommendation: string;
  finalSentiment: string;
  overallDelivery: string;
  bodyLanguageSummary: string;
}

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

export async function fetchNeedsObjectionsIdeas(
  conversationId: string,
  persona?: ConversationPersona
): Promise<NeedsObjectionsIdeas | null> {
  const payload = persona ? { conversationId, persona } : { conversationId };
  const text = await postJson(
    withLang("https://n8n-nzgas-u27047.vm.elestio.app/webhook/oculus-tg-2.3"),
    payload
  );
  if (!text.trim()) return null;
  let parsed: unknown;
  try {
    parsed = JSON.parse(text);
  } catch {
    throw new Error("Invalid JSON for needs/objections/ideas");
  }
  // Expected either direct object or array wrapper
  const obj = Array.isArray(parsed) ? parsed[0] : parsed;
  if (!obj || typeof obj !== "object") return null;
  const rec = obj as Record<string, unknown>;
  const arr = (v: unknown): string[] =>
    Array.isArray(v)
      ? (v.filter((x) => typeof x === "string") as string[])
      : [];
  return {
    needs: arr(rec.needs),
    objections: arr(rec.objections),
    ideas: arr(rec.ideas),
  };
}

export async function fetchEmotionalHighlights(
  conversationId: string
): Promise<EmotionalHighlightsData | null> {
  const url = withLang(
    "https://n8n-nzgas-u27047.vm.elestio.app/webhook/oculus-WK2.2"
  );
  const res = await fetch(
    url,
    withLangInit({
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ conversationId }),
    })
  );

  if (!res.ok) {
    const text = await res.text();
    throw new Error(`${url} HTTP ${res.status} ${text}`);
  }

  const text = await res.text();
  if (!text.trim()) return null;

  let parsed: unknown;
  try {
    parsed = JSON.parse(text);
  } catch {
    throw new Error("Invalid JSON for emotional highlights");
  }

  const obj = Array.isArray(parsed) ? parsed[0] : parsed;
  if (!obj || typeof obj !== "object") return null;

  const rec = obj as Record<string, unknown>;
  const rawOutput = rec.output && Array.isArray(rec.output) ? rec.output : [];

  const output: EmotionalDataPoint[] = rawOutput.map((o: unknown) => {
    if (o && typeof o === "object") {
      const r = o as Record<string, unknown>;
      return {
        timestamp: typeof r.timestamp === "string" ? r.timestamp : "",
        emotional_state:
          typeof r.emotional_state === "string" || r.emotional_state === null
            ? (r.emotional_state as string | null)
            : null,
        confidence:
          typeof r.confidence === "number"
            ? r.confidence
            : typeof r.confidence === "string"
            ? parseFloat(r.confidence) || 0
            : 0,
        type: typeof r.type === "string" ? r.type : "",
      };
    }
    return { timestamp: "", emotional_state: null, confidence: 0, type: "" };
  });
  console.log("output", {obj});
  return { output };
}

export async function fetchProtocolData(
  conversationId: string
): Promise<ProtocolData | null> {
  const text = await postJson(
    withLang("https://n8n-nzgas-u27047.vm.elestio.app/webhook/oculus-WK2.5"),
    { conversationId }
  );
  if (!text.trim()) return null;
  let parsed: unknown;
  try {
    parsed = JSON.parse(text);
  } catch {
    throw new Error("Invalid JSON for protocol");
  }
  const obj = Array.isArray(parsed) ? parsed[0] : parsed;
  if (!obj || typeof obj !== "object") return null;
  const rec = obj as Record<string, unknown>;
  const rawOutput = rec.output && Array.isArray(rec.output) ? rec.output : [];
  const output: ProtocolItem[] = rawOutput.map((o) => {
    if (o && typeof o === "object") {
      const r = o as Record<string, unknown>;
      return {
        Timestamp: typeof r.Timestamp === "string" ? r.Timestamp : "",
        Transcript: typeof r.Transcript === "string" ? r.Transcript : "",
        Emotion: typeof r.Emotion === "string" ? r.Emotion : "",
        "Body Posture":
          typeof r["Body Posture"] === "string"
            ? (r["Body Posture"] as string)
            : "",
        Highlight: typeof r.Highlight === "string" ? r.Highlight : "",
        Recommendation:
          typeof r.Recommendation === "string" ? r.Recommendation : "",
      };
    }
    return {
      Timestamp: "",
      Transcript: "",
      Emotion: "",
      "Body Posture": "",
      Highlight: "",
      Recommendation: "",
    };
  });
  return {
    _id: typeof rec._id === "string" ? rec._id : undefined,
    conversationId:
      typeof rec.conversationId === "string"
        ? rec.conversationId
        : conversationId,
    output,
  };
}

export async function fetchFollowUpRecommendations(
  conversationId: string,
  persona?: ConversationPersona
): Promise<FollowUpData | null> {
  const payload = persona ? { conversationId, persona } : { conversationId };
  const text = await postJson(
    withLang("https://n8n-nzgas-u27047.vm.elestio.app/webhook/oculus-tg-2.4"),
    payload
  );
  if (!text.trim()) return null;
  let parsed: unknown;
  try {
    parsed = JSON.parse(text);
  } catch {
    throw new Error("Invalid JSON for follow-up");
  }
  const obj = Array.isArray(parsed) ? parsed[0] : parsed;
  if (!obj || typeof obj !== "object") return null;
  const rec = obj as Record<string, unknown>;
  return {
    _id: typeof rec._id === "string" ? rec._id : undefined,
    conversationId:
      typeof rec.conversationId === "string"
        ? rec.conversationId
        : conversationId,
    action: typeof rec.action === "string" ? rec.action : "",
    recommendation:
      typeof rec.recommendation === "string" ? rec.recommendation : "",
    finalSentiment:
      typeof rec.finalSentiment === "string" ? rec.finalSentiment : "",
    overallDelivery:
      typeof rec.overallDelivery === "string" ? rec.overallDelivery : "",
    bodyLanguageSummary:
      typeof rec.bodyLanguageSummary === "string"
        ? rec.bodyLanguageSummary
        : "",
  };
}

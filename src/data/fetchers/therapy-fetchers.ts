// Centralized fetchers for Therapy & Coaching module

export interface StressAnxietyData {
  _id: string;
  conversationId: string;
  analysisTimeline: {
    timestamp: string;
    anxiety: number;
    stress: number;
    defensive_behaviour: number;
  }[];
  recommendation?: string;
  chart_insight?: string;
  body_language?: string;
  posture?: string;
  presence?: string;
  wording?: string;
  ["lenguaje corporal"]?: string;
  ["Lenguaje corporal"]?: string;
  ["Lenguaje Corporal"]?: string;
  lenguaje_corporal?: string;
  lenguajeCorporal?: string;
  postura_es?: string;
  postura?: string;
  presencia?: string;
  opresencia?: string;
  o_presencia?: string;
  palabras?: string;
}

export interface EmotionalMapItem {
  minute: string;
  emotion: string;
  intensity: number;
}

export interface EmotionalHighlightDrillDown {
  timestamp: string;
  pattern: "positive" | "negative" | "Positive" | "Negative";
  emotion: string;
  intensity: number;
  context: string;
}

export interface EmotionalHighlightStats {
  occurrence_count: number;
  positive_sum: number;
  negative_sum: number;
}

export interface EmotionalHighlightPatternFindings {
  dominance_pattern: "Positive" | "Negative" | "Neutral";
  pattern_name: string;
  top_specific_emotion: string;
  frequency_label: "High Frequency" | "Medium Frequency" | "Low Frequency";
}

export interface EmotionalHighlightVisualizationMetadata {
  alert: boolean;
  reason: string;
  drill_down: EmotionalHighlightDrillDown[];
}

export interface EmotionalHighlightTopic {
  topic_category: string;
  stats: EmotionalHighlightStats;
  pattern_findings: EmotionalHighlightPatternFindings;
  visualization_metadata: EmotionalHighlightVisualizationMetadata;
}

export interface EmotionalHighlightsOutput {
  topics: EmotionalHighlightTopic[];
}

export interface EmotionalPatternsData {
  conversationId: string;
  output: EmotionalHighlightsOutput;
  _id?: string;
}


export interface EmotionalState {
  tag: string;
  value: number;
}

export interface EmotionalIntensityCluster {
  topic: string;
  emotionalStates: EmotionalState[];
  cognitiveStates: EmotionalState[];
  cognitiveAffectiveStates: EmotionalState[];
  stressFatigueStates: EmotionalState[];
  expressionControlStates: EmotionalState[];
}

export interface EmotionalIntensityResponse {
  _id?: string;
  conversationId: string;
  topicClusters: EmotionalIntensityCluster[];
  recommendation?: string;
}

export interface LongTermSessionData {
  conversationId: string;
  user_id: string;
  date: string;
  emotionCounts: Record<string, number>;
  peakEmotion: {
    emotion: string;
    confidence: number;
  };
  avgConfidence: number;
}

export interface LongTermProgressApiResponse {
  data: LongTermSessionData[];
}

export interface PromptSuggestion {
  timestamp: string;
  persona_context: string;
  actionable_suggestion: string;
  observed_signal: string;
  type: string;
}

export interface PromptSuggestionsApiResponse {
  _id: string;
  conversationId: string;
  persona: string;
  output: PromptSuggestion[];
}

export interface AvatarReactionRow {
  timestamp: string;
  trigger: string;
  response: string;
}

async function parseJsonSafe(response: Response) {
  const text = await response.text();
  if (!text) return null;
  try {
    return JSON.parse(text);
  } catch {
    throw new Error(`Invalid JSON response: ${text.substring(0, 200)}`);
  }
}

import { withLang, withLangInit } from "@/lib/withLang";
import { ConversationPersona } from "./conversation-analysis-fetchers";

export const fetchStressAnxiety = async (
  conversationId: string
): Promise<StressAnxietyData[]> => {
  const url = withLang(
    "https://n8n-nzgas-u27047.vm.elestio.app/webhook/oculus-WK7.1"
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
    const body = await res.text();
    throw new Error(
      `Stress/Anxiety fetch failed: ${res.status} ${res.statusText} - ${body}`
    );
  }
  const data = await parseJsonSafe(res);
  if (!data) throw new Error("Empty response from stress/anxiety endpoint");
  return data as StressAnxietyData[];
};

export const fetchEmotionalPatterns = async (
  conversationId: string
): Promise<EmotionalPatternsData[]> => {
  const url = withLang(
    "https://n8n-nzgas-u27047.vm.elestio.app/webhook/oculus-WK7.2"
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
    const body = await res.text();
    throw new Error(
      `Emotional patterns fetch failed: ${res.status} ${res.statusText} - ${body}`
    );
  }
  const data = await parseJsonSafe(res);
  if (!data) throw new Error("Empty response from emotional patterns endpoint");
  return data as EmotionalPatternsData[];
};

export const fetchEmotionalIntensity = async (
  conversationId: string
): Promise<EmotionalIntensityResponse[]> => {
  const url = withLang(
    "https://n8n-nzgas-u27047.vm.elestio.app/webhook/oculus-WK7.5"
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
    const body = await res.text();
    throw new Error(
      `Emotional intensity fetch failed: ${res.status} ${res.statusText} - ${body}`
    );
  }
  const data = await parseJsonSafe(res);
  if (!data)
    throw new Error("Empty response from emotional intensity endpoint");
  return data as EmotionalIntensityResponse[];
};

export const fetchLongTermProgress = async (
  conversationId: string,
  sessionNumber: number
): Promise<LongTermProgressApiResponse[]> => {
  const url = withLang(
    "https://n8n-nzgas-u27047.vm.elestio.app/webhook/oculus-WK7.3"
  );
  const res = await fetch(
    url,
    withLangInit({
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Accept: "application/json",
      },
      body: JSON.stringify({ conversationId, sessionNumber }),
    })
  );
  if (!res.ok) {
    throw new Error(`Long-term progress fetch failed: ${res.status}`);
  }
  const data = await res.json();
  if (!data) throw new Error("Invalid long-term progress response");
  return data as LongTermProgressApiResponse[];
};

export const fetchPromptSuggestions = async (
  conversationId: string,
  persona?: ConversationPersona
): Promise<PromptSuggestion[]> => {
  const url = withLang(
    `https://n8n-nzgas-u27047.vm.elestio.app/webhook/oculus-tg-7.4.2?persona=${persona}`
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
    const body = await res.text();
    throw new Error(
      `Prompt suggestions fetch failed: ${res.status} ${res.statusText} - ${body}`
    );
  }
  const text = await res.text();
  if (!text.trim()) return [];
  const parsed = JSON.parse(text) as PromptSuggestionsApiResponse[];
  return parsed.flatMap((p) => p.output) || [];
};

export const fetchAvatarReactions = async (): Promise<AvatarReactionRow[]> => {
  return [
    {
      timestamp: "00:00:15",
      trigger: "Guided-breathing",
      response:
        "Let's take a moment, inhale deeply... and exhale slowly with me.",
    },
    {
      timestamp: "00:00:35",
      trigger: "Dance moves",
      response: "You're doing great.",
    },
    {
      timestamp: "00:00:55",
      trigger: "Guided-breathing",
      response:
        "Let's take a moment, inhale deeply... and exhale slowly with me.",
    },
  ];
};

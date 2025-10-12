interface Analysis {
  timestamp: string;
  speech: string;
  intent: string;
  intent_conf: number;
  type: string;
  risk: string;
  reasoning: string;
  facial_expression: string;
  body_language: string;
  highlighted_words: string[];
}
export interface DeceptionProbabilityData {
  conversation_id: string;
  analysis_type: string;
  analysis: Analysis[];
}

interface StressAnalysisItem {
  timestamp: string;
  speech: string;
  facial_expression: string;
  body_language: string;
  type: string; // e.g. "Mismatch"
  risk: string; // e.g. "93% Confidence"
}
interface ObjectionAuthenticityItem {
  type: string;
  timestamp: string;
  reasoning: string;
  facial_expression: string;
  body_language: string;
  highlighted_words: string[];
  risk: string;
  speech: string;
}
export interface StressAnalysisData {
  conversation_id: string;
  analysis_type: string; // e.g. "Stress or Confidence Detection Table"
  analysis: StressAnalysisItem[];
}
export interface ObjectionAuthenticityData {
  conversation_id: string;
  analysis_type: string;
  analysis: ObjectionAuthenticityItem[];
}

interface HiddenEmotions {
  timestamp: string;
  speech: string;
  reasoning: string;
  facial_expression: string;
  highlighted_words: string[];
  risk: string;
  type: string;
  body_language: string;
  leakage: string;
}
export interface HiddenEmotionsData {
  conversation_id: string;
  analysis_type: string;
  analysis: HiddenEmotions[];
}

import { withLang } from "@/lib/withLang";

export const fetchDeceptionProbability = async (
  conversationId: string,
  type: string = "deception"
): Promise<DeceptionProbabilityData> => {
  const url = withLang(
    "https://n8n-nzgas-u27047.vm.elestio.app/webhook/42b1b7cc-c317-4106-9604-09183b865bab"
  );
  const res = await fetch(url, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ conversationId, type }),
  });
  if (!res.ok) {
    const body = await res.text();
    throw new Error(
      `Deception probability fetch failed: ${res.status} ${res.statusText} - ${body}`
    );
  }
  const data = await res.json();
  if (!data)
    throw new Error("Empty response from deception probability endpoint");
  const normalized: DeceptionProbabilityData[] = Array.isArray(data)
    ? data
    : [data];
  if (normalized.length === 0)
    throw new Error("Deception probability: normalized array empty");
  return normalized[0];
};
export const fetchHiddenEmotions = async (
  conversationId: string,
  type: string = "emotions"
): Promise<HiddenEmotionsData[]> => {
  const url = withLang(
    "https://n8n-nzgas-u27047.vm.elestio.app/webhook/04102857-0ec7-40eb-ab56-d97e220b52f3"
  );
  const res = await fetch(url, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ conversationId, type }),
  });
  if (!res.ok) {
    const body = await res.text();
    throw new Error(
      `hidden emotions fetch failed: ${res.status} ${res.statusText} - ${body}`
    );
  }
  const data = await res.json();
  if (!data) throw new Error("Empty response from hidden emotions endpoint");
  return data;
};
export const fetchStressDynamics = async (
  conversationId: string,
  type: string = "stress"
): Promise<StressAnalysisData> => {
  const url = withLang(
    "https://n8n-nzgas-u27047.vm.elestio.app/webhook/26e67c83-6d3e-4ea2-b863-ab0c7984d019"
  );
  const res = await fetch(url, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ conversationId, type }),
  });
  if (!res.ok) {
    const body = await res.text();
    throw new Error(
      `Stress analysis fetch failed: ${res.status} ${res.statusText} - ${body}`
    );
  }
  const data = await res.json();
  if (!data) throw new Error("Empty response from Stress analysis endpoint");
  const normalized: StressAnalysisData[] = Array.isArray(data) ? data : [data];
  if (normalized.length === 0) {
    throw new Error("Stress analysis: normalized array empty");
  }
  return normalized[0];
};
export const fetchObjectionAuthenticity = async (
  conversationId: string,
  type: string = "objection"
): Promise<ObjectionAuthenticityData> => {
  const url = withLang(
    "https://n8n-nzgas-u27047.vm.elestio.app/webhook/0e29592e-4323-47d9-983a-f2057bf41f47"
  );
  const res = await fetch(url, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ conversationId, type }),
  });
  if (!res.ok) {
    const body = await res.text();
    throw new Error(
      `Objection authenticity fetch failed: ${res.status} ${res.statusText} - ${body}`
    );
  }
  const data = await res.json();
  if (!data) throw new Error("Empty response from Objection authenticity endpoint");
  const normalized: ObjectionAuthenticityData[] = Array.isArray(data)
    ? data
    : [data];
  if (normalized.length === 0) {
    throw new Error("Objection authenticity: normalized array empty");
  }
  return normalized[0];
};

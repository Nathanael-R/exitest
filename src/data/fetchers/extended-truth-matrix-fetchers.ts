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

export interface SpeechConvictionItem {
  spokenText: string;
  statementType: string;
  convictionType: string;
  confidence: number;
  reason: string;
  followUpAction: string;
}

export interface SpeechConvictionData {
  conversationId: string;
  output: SpeechConvictionItem[];
}

import { withLang, withLangInit } from "@/lib/withLang";

export const fetchDeceptionProbability = async (
  conversationId: string,
  type: string = "deception"
): Promise<DeceptionProbabilityData> => {
  const url = withLang(
    "https://n8n-nzgas-u27047.vm.elestio.app/webhook/oculus-deception-probability"
  );
  const res = await fetch(
    url,
    withLangInit({
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ conversationId, type }),
    })
  );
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
    "https://n8n-nzgas-u27047.vm.elestio.app/webhook/oculus-hidden-emotion"
  );
  const res = await fetch(
    url,
    withLangInit({
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ conversationId, type }),
    })
  );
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
    "https://n8n-nzgas-u27047.vm.elestio.app/webhook/oculus-stress-confidence"
  );
  const res = await fetch(
    url,
    withLangInit({
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ conversationId, type }),
    })
  );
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
  conversationId: string
): Promise<ObjectionAuthenticityData> => {
  const url = withLang(
    "https://n8n-nzgas-u27047.vm.elestio.app/webhook/oculus-objection"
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
export const fetchSpeechConvictionAnalysis = async (
  conversationId: string
): Promise<SpeechConvictionData> => {
  const url = withLang(
    "https://n8n-nzgas-u27047.vm.elestio.app/webhook/speech-conviction-analysis"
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
      `Speech conviction analysis fetch failed: ${res.status} ${res.statusText} - ${body}`
    );
  }
  const data = await res.json();
  if (!data)
    throw new Error("Empty response from speech conviction analysis endpoint");

  // Handle potential array response if n8n returns array
  const normalized = Array.isArray(data) ? data[0] : data;
  return normalized;
};

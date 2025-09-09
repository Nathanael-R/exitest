interface Analysis {
  timestamp: string;
  speech: string;
  intent: string;
  intent_conf: number;
  type: string;
  risk: string;
  facial_expression: string;
  body_language: string;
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
  intensity: string; // e.g. "93% Confidence"
}
export interface StressAnalysisData {
  conversation_id: string;
  analysis_type: string; // e.g. "Stress or Confidence Detection Table"
  analysis: StressAnalysisItem[];
}

interface HiddenEmotions {
  timestamp: string;
  speech: string;
  facial_expression: string;
  type: string;
  body_language: string;
  leakage: string;
}
export interface HiddenEmotionsData {
  conversation_id: string;
  analysis_type: string;
  analysis: HiddenEmotions[];
}

export const fetchDeceptionProbability = async (
  conversationId: string,
  type: string = "deception"
): Promise<DeceptionProbabilityData> => {
  const url = "https://n8n-nzgas-u27047.vm.elestio.app/webhook/42b1b7cc-c317-4106-9604-09183b865bab";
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
  console.log("Deception Probability Data (raw):", data);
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
): Promise<HiddenEmotionsData> => {
  const url = "https://n8n-nzgas-u27047.vm.elestio.app/webhook/04102857-0ec7-40eb-ab56-d97e220b52f3";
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
  console.log("Hidden Emotions Data (raw):", data);
  if (!data) throw new Error("Empty response from hidden emotions endpoint");
  const normalized: HiddenEmotionsData[] = Array.isArray(data) ? data : [data];
  if (!normalized.length)
    throw new Error("Hidden emotions: normalized array empty");
  return normalized[0];
};
export const fetchStressDynamics = async (
  conversationId: string,
  type: string = "stress"
): Promise<StressAnalysisData> => {
  const url = "https://n8n-nzgas-u27047.vm.elestio.app/webhook/26e67c83-6d3e-4ea2-b863-ab0c7984d019";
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
  console.log("Stress Analysis Data (raw):", data);
  if (!data) throw new Error("Empty response from Stress analysis endpoint");
  const normalized: StressAnalysisData[] = Array.isArray(data) ? data : [data];
  if (normalized.length === 0) {
    throw new Error("Stress analysis: normalized array empty");
  }
  return normalized[0];
};

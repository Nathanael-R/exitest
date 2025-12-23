// Fetchers for Training & Learning (Section 8.x)

export interface BodyLanguageGestureFeedback {
  timestamp: string;
  gesture: string;
  tip: string;
  severity: string;
}
export interface BodyLanguageData {
  _id: string;
  conversationId: string;
  result: BodyLanguageGestureFeedback[];
}

export interface DetectionItem {
  detection: string;
  timestamp: string;
  suggestion: string;
  score: number;
}
export interface DetectionUncertaintyResponse {
  _id: string;
  conversationId: string;
  output: DetectionItem[];
}

export interface LearningFlowData {
  _id: string;
  conversationId: string;
  action: string;
  triggeredBy: string[];
  contextNote: string;
  timestamp?: string;
}

export interface SalesFeedbackMetric {
  Feedback_given: number;
  Correction_taken: number;
}
export interface SalesEmotionalResponse {
  conversationId: string;
  output: Record<string, SalesFeedbackMetric>;
  _id: string;
  id: string;
}

async function parseJsonSafe(res: Response) {
  const text = await res.text();
  if (!text.trim()) throw new Error("Empty response received from server");
  try {
    return JSON.parse(text);
  } catch {
    throw new Error(`Invalid JSON response: ${text.substring(0,200)}`);
  }
}

import { withLang, withLangInit } from "@/lib/withLang";

const baseHeaders = { "Content-Type": "application/json" };

export async function fetchBodyLanguage(conversationId: string): Promise<BodyLanguageData> {
  const res = await fetch(
    withLang("https://n8n-nzgas-u27047.vm.elestio.app/webhook/cb815552-cacb-44fe-9a16-9b70b3ecd555"),
    withLangInit({
      method: "POST",
      headers: baseHeaders,
      body: JSON.stringify({ conversationId }),
    })
  );
  if (!res.ok) throw new Error(`Body language fetch failed: ${res.status}`);
  const data = await parseJsonSafe(res);
  if (!data || !Array.isArray(data.result)) throw new Error("Invalid body language response format");
  return data as BodyLanguageData;
}

export async function fetchDetectionUncertainty(conversationId: string): Promise<DetectionUncertaintyResponse> {
  const res = await fetch(
    withLang("https://n8n-nzgas-u27047.vm.elestio.app/webhook/8df97896-0b37-4a64-af3e-6dda97bfcd03"),
    withLangInit({
      method: "POST",
      headers: baseHeaders,
      body: JSON.stringify({ conversationId }),
    })
  );
  if (!res.ok) throw new Error(`Detection uncertainty fetch failed: ${res.status}`);
  const data = await parseJsonSafe(res);
  if (!data || !Array.isArray(data.output)) throw new Error("Invalid detection response format");
  return data as DetectionUncertaintyResponse;
}

export async function fetchLearningFlow(conversationId: string): Promise<LearningFlowData[]> {
  const res = await fetch(
    withLang("https://n8n-nzgas-u27047.vm.elestio.app/webhook/fff6f1ee-884f-4e8b-96f2-813a417d51a6"),
    withLangInit({
      method: "POST",
      headers: baseHeaders,
      body: JSON.stringify({ conversationId }),
    })
  );
  if (!res.ok) throw new Error(`Learning flow fetch failed: ${res.status}`);
  const data = await parseJsonSafe(res);
  const arr = Array.isArray(data) ? data : [data];
  return arr as LearningFlowData[];
}

export async function fetchSalesEmotional(conversationId: string): Promise<SalesEmotionalResponse> {
  const res = await fetch(
    withLang("https://n8n-nzgas-u27047.vm.elestio.app/webhook/6eb7a33e-26c6-4e42-ba50-96cc32448188"),
    withLangInit({
      method: "POST",
      headers: baseHeaders,
      body: JSON.stringify({ conversationId }),
    })
  );
  if (!res.ok) throw new Error(`Sales emotional fetch failed: ${res.status}`);
  const data = await parseJsonSafe(res);
  if (!data || !data.output) throw new Error("Invalid sales emotional response format");
  return data as SalesEmotionalResponse;
}

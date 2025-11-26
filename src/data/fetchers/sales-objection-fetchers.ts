// Fetchers for Sales & Objection page sections (4.x)

export interface WaveformItem {
  action: string;
  triggeredBy: string[];
  timestamp: string;
  contextNote: string;
}

import { withLang, withLangInit } from "@/lib/withLang";

export async function fetchWaveform(conversationId: string): Promise<WaveformItem[]> {
  const url = withLang('https://n8n-nzgas-u27047.vm.elestio.app/webhook/4e9fbddb-f351-4587-a31c-538be044311f');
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
    throw new Error(`Waveform HTTP ${res.status} ${text}`);
  }
  const text = await res.text();
  if (!text.trim()) return [];
  let parsed: unknown;
  try { parsed = JSON.parse(text); } catch { throw new Error('Invalid waveform JSON'); }
  const items: WaveformItem[] = [];
  const arr = Array.isArray(parsed) ? parsed : [parsed];
  interface WithOutput { output?: unknown };
  arr.forEach(entry => {
    if (entry && typeof entry === 'object') {
      const maybe = entry as WithOutput;
      if (Array.isArray(maybe.output)) {
        maybe.output.forEach((o: unknown) => {
          if (o && typeof o === 'object') {
            const obj = o as Record<string, unknown>;
            items.push({
              action: typeof obj.action === 'string' ? obj.action : '',
              triggeredBy: Array.isArray(obj.triggeredBy) ? obj.triggeredBy as string[] : [],
              timestamp: typeof obj.timestamp === 'string' ? obj.timestamp : '',
              contextNote: typeof obj.contextNote === 'string' ? obj.contextNote : ''
            });
          }
        });
      }
    }
  });
  return items;
}

export interface FollowUpDataRaw {
  _id?: string;
  conversationId?: string;
  output?: {
    persona?: string;
    emotions?: string[];
    engagementLevel?: string;
    action?: { type?: string; template?: string; channel?: string; note?: string };
  };
}

export interface FollowUpDataNorm {
  _id: string;
  conversationId: string;
  output: {
    persona: string;
    emotions: string[];
    engagementLevel: string;
    action: { type: string; template: string; channel: string; note: string };
  };
}

export async function fetchFollowUp(conversationId: string): Promise<FollowUpDataNorm | null> {
  const url = withLang('https://n8n-nzgas-u27047.vm.elestio.app/webhook/dc4c07cb-1cbc-4cee-9d92-7d65b2830fe3');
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
    throw new Error(`FollowUp HTTP ${res.status} ${text}`);
  }
  const text = await res.text();
  if (!text.trim()) return null;
  let parsed: unknown; try { parsed = JSON.parse(text); } catch { throw new Error('Invalid follow-up JSON'); }
  const raw: FollowUpDataRaw = Array.isArray(parsed) ? parsed[0] : parsed as FollowUpDataRaw;
  if (!raw) return null;
  return {
    _id: raw._id || '',
    conversationId: raw.conversationId || conversationId,
    output: {
      persona: raw.output?.persona || '',
      emotions: Array.isArray(raw.output?.emotions) ? raw.output!.emotions! : [],
      engagementLevel: raw.output?.engagementLevel || '',
      action: {
        type: raw.output?.action?.type || '',
        template: raw.output?.action?.template || '',
        channel: raw.output?.action?.channel || '',
        note: raw.output?.action?.note || ''
      }
    }
  };
}

export interface ObjectionAnalysisData {
  _id: string;
  agreementType: string;
  confidence: string;
  reason: string;
  followUpAction: string;
  conversationId: string;
}

export async function fetchObjectionAnalysis(conversationId: string): Promise<ObjectionAnalysisData[]> {
  const url = withLang('https://n8n-nzgas-u27047.vm.elestio.app/webhook/oculus-WK4.3');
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
    throw new Error(`ObjectionAnalysis HTTP ${res.status} ${text}`);
  }
  const data = await res.json();
  return data;
}

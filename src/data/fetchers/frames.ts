export interface FrameItem {
  _id: string;
  image: string;
  timestamp: string;
  toolName: string;
  conversationId: string;
  body_language: string;
  facial_expression: string;
  confidence: string;
  relativeTimestamp: string;
}

interface FramesApiOptions {
  apiUrl?: string;
  timeoutMs?: number;
}

import { withLang, withLangInit } from "@/lib/withLang";

const DEFAULT_API_URL = withLang("https://n8n-nzgas-u27047.vm.elestio.app/webhook/get-frames");

export async function fetchConversationFrames(
  conversationId: string,
  { apiUrl = DEFAULT_API_URL, timeoutMs = 30_000 }: FramesApiOptions = {}
): Promise<FrameItem[]> {
  const controller = new AbortController();
  const t = setTimeout(() => controller.abort(), timeoutMs);
  try {
    const res = await fetch(
      apiUrl,
      withLangInit({
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ conversationId }),
        signal: controller.signal,
      })
    );
    if (!res.ok) {
      throw new Error(`HTTP ${res.status}`);
    }
    const data = await res.json();
    // Endpoint currently returns an array of frame objects
    if (!Array.isArray(data)) return [];
    return data.filter(Boolean) as FrameItem[];
  } finally {
    clearTimeout(t);
  }
}
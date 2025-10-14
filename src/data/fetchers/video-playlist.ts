export interface VideoItem {
  url: string;
  timestamp?: string;
}

import { withLang } from "@/lib/withLang";

interface ApiResponse {
  videos?: Array<{ url?: string; timestamp?: string }>;
}

const DEFAULT_API_URL =
  withLang("https://n8n-nzgas-u27047.vm.elestio.app/webhook/0a356ac7-4d8c-433e-8283-c56afb267798");

export async function fetchVideoPlaylist(
  conversationId: string,
  apiUrl: string = DEFAULT_API_URL,
  fetchTimeoutMs = 30_000
): Promise<VideoItem[]> {
  const ctrl = new AbortController();
  const timeout = setTimeout(() => ctrl.abort(), fetchTimeoutMs);
  try {
    const res = await fetch(apiUrl, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ conversationId }),
      signal: ctrl.signal,
    });
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    const data: ApiResponse = await res.json();
    console.log("fetchVideoPlaylist", { conversationId, data });
    return (data.videos || [])
      .filter((v) => v?.url)
      .map((v) => ({ url: v.url as string, timestamp: v.timestamp }));
  } finally {
    clearTimeout(timeout);
  }
}

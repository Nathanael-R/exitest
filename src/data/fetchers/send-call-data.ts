import { withLangInit } from "@/lib/withLang";

export async function sendCallData(callId: string, body: unknown) {
  const res = await fetch(
    `/api/call/${callId}`,
    withLangInit({
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(body ?? {}),
    })
  );

  if (!res.ok) {
  const text = await res.text().catch(() => "");
    throw new Error(`Failed to send call data: ${res.status} ${text}`);
  }

  // Try parsing JSON; if none, return null
  try {
    return await res.json();
  } catch {
    return null as unknown as undefined;
  }
}

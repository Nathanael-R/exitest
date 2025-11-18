import { withLangInit } from "@/lib/withLang";

export async function getCallData(callId: string) {
  const response = await fetch(
    `https://attend-starring-utilities-interior.trycloudflare.com/api/log-avatar-latency`,
    withLangInit({
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ callId }),
    })
  );
  if (!response.ok) {
    throw new Error("Failed to fetch call data");
  }
  return await response.json();
}

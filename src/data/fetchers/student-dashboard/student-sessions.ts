import { ApiSession } from "@/api/types";
import { withLang, withLangInit } from "@/lib/withLang";

export const fetchStudentSessions = async (
  user_id: string
): Promise<ApiSession[]> => {
  const res = await fetch(
    withLang("https://n8n-nzgas-u27047.vm.elestio.app/webhook/get-all-conversation"),
    withLangInit({
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ user_id }),
    })
  );
  const data = await res.json();
  if (!res.ok) throw new Error("Failed to fetch sessions");
  return data;
};

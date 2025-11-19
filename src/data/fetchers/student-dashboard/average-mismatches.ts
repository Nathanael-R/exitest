import { withLang, withLangInit } from "@/lib/withLang";

export const fetchStudentsAverageMismatches = async (
  user_id: string,
  sort?: number
) => {
  const response = await fetch(
    withLang(`https://n8n-nzgas-u27047.vm.elestio.app/webhook/oculus-mismatch`),
    withLangInit({
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(
        typeof sort === "number" ? { user_id, sort } : { user_id }
      ),
    })
  );
  const data = await response.json();
  if (!response.ok) {
    throw new Error("Failed to fetch students average mismatches data");
  }
  return data;
};

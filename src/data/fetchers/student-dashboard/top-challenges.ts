import { withLang, withLangInit } from "@/lib/withLang";

export const fetchStudentsTopChallenges = async (user_id: string) => {
  const response = await fetch(
    withLang(`https://n8n-nzgas-u27047.vm.elestio.app/webhook/e2d7e746-cbb5-4ac2-87f4-939340c04685`),
    withLangInit({
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ user_id }),
    })
  );
  const data = await response.json();
  if (!response.ok) {
    throw new Error("Failed to fetch top challenges data");
  }
  return data;
};
export const fetchStudentsTopChallengesSessions = async (user_id: string) => {
  const response = await fetch(
    withLang(`https://n8n-nzgas-u27047.vm.elestio.app/webhook/oculus-top-challenges`),
    withLangInit({
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ user_id }),
    })
  );
  const data = await response.json();
  if (!response.ok) {
    throw new Error("Failed to fetch top challenges data");
  }
  return data;
};
export const fetchStudentsTopTopicsSessions = async (user_id: string) => {
  const response = await fetch(
    withLang(`https://n8n-nzgas-u27047.vm.elestio.app/webhook/oculus-top-topics`),
    withLangInit({
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ user_id }),
    })
  );
  const data = await response.json();
  if (!response.ok) {
    throw new Error("Failed to fetch top topics data");
  }
  return data;
};

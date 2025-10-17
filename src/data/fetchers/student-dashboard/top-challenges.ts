import { withLang } from "@/lib/withLang";

export const fetchStudentsTopChallenges = async (user_id: string) => {
  const response = await fetch(
    withLang(`https://n8n-nzgas-u27047.vm.elestio.app/webhook/e2d7e746-cbb5-4ac2-87f4-939340c04685`),
    {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ user_id }),
    }
  );
  const data = await response.json();
  if (!response.ok) {
    throw new Error("Failed to fetch top challenges data");
  }
  return data;
};
export const fetchStudentsTopChallengesSessions = async (user_id: string) => {
  const response = await fetch(
    withLang(`https://n8n-nzgas-u27047.vm.elestio.app/webhook/84b12926-f18d-449d-a6ae-aea862c29695`),
    {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ user_id }),
    }
  );
  const data = await response.json();
  if (!response.ok) {
    throw new Error("Failed to fetch top challenges data");
  }
  return data;
};
export const fetchStudentsTopTopicsSessions = async (user_id: string) => {
  const response = await fetch(
    withLang(`https://n8n-nzgas-u27047.vm.elestio.app/webhook/00b93e4b-5d2a-4963-b143-4fc541186117`),
    {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ user_id }),
    }
  );
  const data = await response.json();
  console.log("Fetched top topics sessions data:", data);
  if (!response.ok) {
    throw new Error("Failed to fetch top topics data");
  }
  return data;
};

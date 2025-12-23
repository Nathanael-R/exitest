import { withLang, withLangInit } from "@/lib/withLang";

export const fetchCrmLeadScores = async (conversationId: string) => {
  const response = await fetch(
    withLang("https://n8n-nzgas-u27047.vm.elestio.app/webhook/4a6189f5-511e-4230-9071-2e084ac70ad3"),
    withLangInit({
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ conversationId }),
    })
  );
  const data = await response.json();
  if (!response.ok) {
    throw new Error("Failed to fetch CRM scores");
  }
  return data;
};

export const fetchCrmLeadDescription = async (conversationId: string) => {
  const response = await fetch(
    withLang("https://n8n-nzgas-u27047.vm.elestio.app/webhook/0b92c0e2-eec6-49bf-b0ba-46876ab89490"),
    withLangInit({
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ conversationId }),
    })
  );
  const data = await response.json();
  if (!response.ok) {
    throw new Error("Failed to fetch strategic decisions");
  }
  return data;
};

export const fetchCrmPersonaMap = async (conversationId: string) => {
  const response = await fetch(
    withLang("https://n8n-nzgas-u27047.vm.elestio.app/webhook/03945d43-1600-4c63-a9f9-e200cb72adf0"),
    withLangInit({
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ conversationId }),
    })
  );
  const data = await response.json();
  if (!response.ok) {
    throw new Error("Failed to fetch strategic decisions");
  }
  return data;
};

export const fetchCrmTags = async (conversationId: string) => {
  const response = await fetch(
    withLang("https://n8n-nzgas-u27047.vm.elestio.app/webhook/8f8cc816-74cc-40e5-8930-5c1d23d1d1de"),
    withLangInit({
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ conversationId }),
    })
  );
  const data = await response.json();
  if (!response.ok) {
    throw new Error("Failed to fetch strategic decisions");
  }
  return data;
};

export const fetchFollowUpTriggers = async (conversationId: string) => {
  const response = await fetch(
    withLang("https://n8n-nzgas-u27047.vm.elestio.app/webhook/90dd98f3-463b-4117-87f7-bd0451ed45c5"),
    withLangInit({
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ conversationId }),
    })
  );
  const data = await response.json();
  if (!response.ok) {
    throw new Error("Failed to fetch follow-up triggers");
  }
  return data;
};

export const fetchStatusUpdates = async (conversationId: string) => {
  const response = await fetch(
    withLang("https://n8n-nzgas-u27047.vm.elestio.app/webhook/03945d43-1600-4c63-a9f9-e200cb72adf0"),
    withLangInit({
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ conversationId }),
    })
  );
  const data = await response.json();
  if (!response.ok) {
    throw new Error("Failed to fetch strategic decisions");
  }
  return data;
};
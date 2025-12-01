import type { EmotionResponse, ObjectRecognitionResponse, SessionStatusResponse, StudentSessionResponse } from "./types";
import type { ApiSession } from "./types";
import { withLang } from "@/lib/withLang";

// src/api/conversation.ts
// Do NOT append lang to the base URL; apply it to each full endpoint instead.
const BASE_URL = "https://n8n-nzgas-u27047.vm.elestio.app/webhook";

export const fetchAllFacialData = async () => {
  const res = await fetch(withLang("https://n8n-nzgas-u27047.vm.elestio.app/webhook/437f935d-67bd-45dc-910b-9a51918d99c4"));
  if (!res.ok) throw new Error("Failed to fetch facial data");
  return res.json();
};

export const fetchConversations = async () => {
  const res = await fetch(withLang(`${BASE_URL}/c2d9bbe6-cdad-480e-b846-8bdac4c8486b`));
  if (!res.ok) throw new Error("Failed to fetch conversations");
  return res.json();
};

export const fetchSessions = async (): Promise<ApiSession[]> => {
  const res = await fetch(withLang(`${BASE_URL}/53e5bacf-5dbc-4a47-9806-7ed768499182`));
  if (!res.ok) throw new Error("Failed to fetch sessions");
  return res.json();
};

export const checkSessionStatus = async (
  conversationId: string
): Promise<SessionStatusResponse> => {
  const res = await fetch(withLang(`${BASE_URL}/n8n_oculus_status`), {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ conversationId }),
  });
  const payload = (await res.json()) as SessionStatusResponse;
  if (!res.ok) {
    throw new Error(payload?.status || "Failed to check session status");
  }
  return payload;
};
export const fetchStudentSessions = async (
  user_id: string
): Promise<StudentSessionResponse> => {
  const res = await fetch(withLang(`${BASE_URL}/oculus-conversations`), {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ user_id }),
  });
  if (!res.ok) throw new Error("Failed to fetch sessions");
  const data = await res.json();
  return data as StudentSessionResponse;
};

export const fetchTranscriptions = async () => {
  const res = await fetch(withLang("https://n8n-nzgas-u27047.vm.elestio.app/webhook/437f935d-67bd-45dc-910b-9a51918d99c4"));

  if (!res.ok) {
    throw new Error("Failed to fetch transcriptions");
  }

  return res.json();
};

export const fetchEmotionDetection = async (
  conversationId: string
): Promise<EmotionResponse> => {
  const res = await fetch(withLang(`${BASE_URL}/28e71c6e-f812-424a-a5ee-9b353cdbc95c`), {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ conversationId }),
  });
  if (!res.ok) throw new Error("Failed to fetch emotion detection");
  return res.json();
};

export const fetchObjectRecognition = async (
  conversationId: string
): Promise<ObjectRecognitionResponse> => {
  const res = await fetch(withLang(`${BASE_URL}/42cd3c84-73c5-4116-915f-9548b24ca757`), {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ conversationId }),
  });
  if (!res.ok) throw new Error("Failed to fetch object recognition");
  return res.json();
};

export const fetchConversationDetails = async (conversationId: string) => {
  const res = await fetch(withLang(`${BASE_URL}/2c8d564a-871d-4e70-8a01-1e0f3fbc5ff9`), {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ conversationId }),
  });
  if (!res.ok) throw new Error("Failed to fetch conversation details");
  return res.json();
};

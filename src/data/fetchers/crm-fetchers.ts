export interface CrmTagResponseItem {
  _id?: string;
  conversationId?: string;
  tags?: string[];
  notes?: string;
}

export interface CrmTagsData {
  tags: string[];
  notes: string;
}

export interface CrmAutomationAction {
  type: string;
  template: string;
  agent: string;
  note: string;
}

export interface CrmAutomationDataRaw {
  conversationId: string;
  output: {
    triggeredActions?: CrmAutomationAction[];
    action: CrmAutomationAction[];
    contactUpdated: boolean;
    automationsStarted: string[];
  };
  _id?: string;
  id?: string;
}

const TAGS_URL =
  "https://n8n-nzgas-u27047.vm.elestio.app/webhook/8f8cc816-74cc-40e5-8930-5c1d23d1d1de";
const AUTOMATION_URL =
  "https://n8n-nzgas-u27047.vm.elestio.app/webhook/90dd98f3-463b-4117-87f7-bd0451ed45c5";

async function postJson<T>(url: string, body: unknown): Promise<T | null> {
  const res = await fetch(url, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(body),
  });
  if (!res.ok) {
    const text = await res.text();
    throw new Error(`HTTP ${res.status} ${res.statusText} ${text}`);
  }
  const text = await res.text();
  if (!text.trim()) return null; // empty response
  try {
    return JSON.parse(text) as T;
  } catch {
    throw new Error("Invalid JSON response");
  }
}

export async function fetchCrmTags(conversationId: string): Promise<CrmTagsData> {
  const raw = await postJson<CrmTagResponseItem[] | CrmTagResponseItem | null>(
    TAGS_URL,
    { conversationId }
  );
  if (!raw) return { tags: [], notes: "" };
  const arr = Array.isArray(raw) ? raw : [raw];
  if (!arr.length) return { tags: [], notes: "" };
  const first = arr[0] || {};
  return {
    tags: Array.isArray(first.tags) ? first.tags : [],
    notes: typeof first.notes === "string" ? first.notes : "",
  };
}

export async function fetchCrmAutomation(
  conversationId: string
): Promise<CrmAutomationDataRaw | null> {
  const raw = await postJson<CrmAutomationDataRaw[] | CrmAutomationDataRaw | null>(
    AUTOMATION_URL,
    { conversationId }
  );
  if (!raw) return null;
  const arr = Array.isArray(raw) ? raw : [raw];
  if (!arr.length) return null;
  return arr[0];
}

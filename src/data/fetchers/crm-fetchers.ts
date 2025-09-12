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
const LEAD_SCORING_URL =
  "https://n8n-nzgas-u27047.vm.elestio.app/webhook/c53bad94-b6f5-413b-b09b-7dd553f3fd2e";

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

export interface LeadScoringData {
  score: number;
  scoreLabel: string;
  components: {
    bodyLanguage: number;
    objectionPenalty: number;
    verbalIntent: number;
    emotionalScore: number;
  };
  assignedPersona?: string;
  matchedTraits?: string;
  triggeredAutomation?: string;
  conversationId?: string;
  scoreRationale?: string;
  description?: string;
}

export async function fetchLeadScoring(
  conversationId: string
): Promise<LeadScoringData | null> {
  const raw = await postJson<any[] | any | null>(LEAD_SCORING_URL, {
    conversationId,
  });
  if (!raw) return null;
  const data = Array.isArray(raw) ? raw[0] : raw;
  if (!data) return null;

  const parsedScore = Math.min(100, Math.max(0, parseInt(data.matchScore, 10) || 0));

  // Derive component scores similarly to previous implementation
  const baseScore = (parsedScore / 100) * 10; // 0-10 scale
  const emotionalScore = Math.min(10, Math.max(0, baseScore + (Math.random() * 2 - 1)));
  const bodyLanguage = Math.min(10, Math.max(0, baseScore * 0.9 + (Math.random() * 2 - 1)));
  const verbalIntent = Math.min(10, Math.max(0, baseScore * 0.8 + (Math.random() * 2 - 1)));
  const objectionPenalty = Math.min(0, Math.max(-5, -parsedScore * 0.05));

  const lead: LeadScoringData = {
    score: parsedScore,
    scoreLabel:
      parsedScore >= 75 ? "High Match" : parsedScore >= 50 ? "Medium Match" : "Low Match",
    components: {
      bodyLanguage: parseFloat(bodyLanguage.toFixed(1)),
      objectionPenalty: parseFloat(objectionPenalty.toFixed(1)),
      verbalIntent: parseFloat(verbalIntent.toFixed(1)),
      emotionalScore: parseFloat(emotionalScore.toFixed(1)),
    },
    assignedPersona: data.assignedPersona || "Unknown Persona",
    matchedTraits: data.matchedTraits || "No traits matched",
    triggeredAutomation: data.triggeredAutomation || "No automation triggered",
    conversationId: data.conversationId || conversationId,
    scoreRationale:
      `This lead shows a ${parsedScore}% match with the '${data.assignedPersona || "Unknown"}' persona. ` +
      (data.matchedTraits
        ? "Key traits: " + String(data.matchedTraits).split(",").slice(0, 3).join(", ")
        : ""),
    description: data.description || `Analysis based on conversation ${data.conversationId || ""}`,
  };

  return lead;
}

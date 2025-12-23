export type ObjectRecognitionResponse = {
  _id: string;
  conversationId: string;
  output: {
    score: number;
    components: {
      sentiment: number;
      bodyLanguage: number;
      objection: number;
      intent: number;
      emotion: number;
    };
    scoreLabel: string;
  };
};

export type EmotionResponse = {
  _id: string;
  conversationId: string;
  output: {
    score: number;
    scoreLabel: string;
    components: {
      sentiment: number;
      bodyLanguage: number;
      objection: number;
      intent: number;
      emotion: number;
    };
  };
};

export type ApiSession = {
  timeOfStart?: string;
  conversationId: string;
  hasConversationEnded?: boolean;
  lang: string;
  timeOfEnd?: string;
  displayName?: string;
  adminId?: string;
  email?: string;
  userId?: string;
  analysis?: string;
};

export interface StudentSessionResponse {
  output: ApiSession[];
}

export type Session = {
  id: string;
  summary: string;
  duration: string; // M:SS or H:MM:SS (no leading zero for minutes)
  status: "Completed" | "In progress";
  date: string; // yyyy-MM-dd
  time: string; // HH:mm
  fullAnalysis: string;
  displayName: string;
  email: string;
  startedAt?: string; // ISO string for the session start time (UTC)
};

export type SessionStatusResponse = {
  conversationId: string;
  processed: boolean;
  status: string;
};

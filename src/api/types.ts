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

// Strategic decision / sessions list types
export type ApiSession = {
  conversationId: string;
  timeOfStart?: string;
  timeOfEnd?: string;
  hasConversationEnded?: boolean;
  displayName?: string;
  email?: string;
  analysis?: string;
};

export type Session = {
  id: string;
  summary: string;
  duration: string; // MM:SS
  status: "Completed" | "In progress";
  date: string; // yyyy-MM-dd
  fullAnalysis: string;
  displayName: string;
  email: string;
};
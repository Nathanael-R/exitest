export interface CrmScoringData {
  conversationId: string;
  output: {
    score: number;
    components: {
      bodyLanguage: number;
      emotionalScore: number;
      objectionPenalty: number;
      verbalIntent: number;
    };
    scoreLabel: string;
    chart_insight: string;
    score_explain: string;
  };
  _id: string;
}

export interface CrmDescriptionData {
  _id: string;
  assignedPersona: string;
  matchScore: string;
  matchedTraits: string;
  triggeredAutomation: string;
  conversationId: string;
  scoreRationale: string;
  description: string;
}

export interface CrmPersonaData {
  conversationId: string;
  output: {
    tone: string;
    emotion: string;
    sentiment: string;
    engagement: string;
    risk_aversion: string;
  };
  _id: string;
  id: string;
}

export interface CrmTagsData {
  _id: string;
  conversationId: string;
  tags: string[];
  notes: string;
}

// export interface CrmFollowUpTriggersData {
//   _id: string;
//   id: string;
//   conversationId: string;
//   language_code: null | string;
//   output: {
//     triggeredActions: string[];
//     contactUpdated: boolean;
//     automationStarted: string[];
//   };
// }


export interface CrmFollowUpTriggersData {
    _id: string,
    conversationId: string,
    output: {
        persona: string,
        emotions: string[],
        engagementLevel: string,
        action: {
            type: string,
            template: string,
            channel: string,
            note: string
        }
    }

}
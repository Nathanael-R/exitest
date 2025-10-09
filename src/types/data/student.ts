export interface fetchStudentEmotionalJourneyResponse {
  output: {
    session: number;
    score: number;
  }[];
  summary: string;
}

export interface fetchStudentsTopChallengesResponse {
  output: {
    topChallenges: {
      challenge: string;
      occurrence: string;
    }[];
    topTopics: {
      topic: string;
      frequency: string;
    }[];
  };
}

export interface StudentTopChallengesSessions {
  conversationId: string;
  challenges: {
    challengeKey_en?: string;
    challengeKey_es?: string;
    challenge_en?: string;
    challenge_es?: string;
    occurrences: number;
    suggestion_en?: string;
    suggestion_es?: string;
  }[];
}

export interface StudentTopTopicsSessions {
  conversationId: string;
  topics: {
    topicKey_en?: string;
    topicKey_es?: string;
    topic_en?: string;
    topic_es?: string;
    frequency: number;
  }[];
}

export interface fetchStudentWeeklyEngagementResponse {
  type: string;
  noOfStudentSession: number;
  weeklyEngagement: {
    date: string;
    count: number;
    totalMinutes: number;
  }[];
  summary: string;
}
export interface fetchStudentSummaryResponse {
  output: {
    emotionalJourney: string;
  };
}

export interface StudentAverageEmotionsDisplayed {
  data: {
    emotion: string;
    count: number;
    percentage: string;
  }[];
  summary: string;
}
export interface StudentMilestoneBadges {
  _id: string;
  badge: string;
  desc: string;
  user_id: string;
}

export interface StudentCardData {
  level: string;
  count: number;
  nextLevel: string;
  conversationsToNext: number;
}

// Sessions emotions (timeline + radar) types
export interface StudentSessionEmotionsItem {
  user_id: string;
  conversationId: string;
  adminId?: string;
  timeOfStart: string; // ISO date string
  emotions: {
    emotion: string;
    count: number;
    percentage: number; // 0..100
  }[];
}

export type FetchStudentSessionsEmotionsResponse = StudentSessionEmotionsItem[];

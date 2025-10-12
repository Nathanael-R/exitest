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
  challengeKey: string;
  challenge: string;
  suggestion: string;
  conversationId: string;
  dateTime: string;
}

export interface StudentTopTopicsSessions {
  conversationId: string;
  topics: {
    topicKey: string;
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
export interface fetchStudentWeeklyEngagementResponseDetails {
  date: string;
  sessions: number;
  totalMinutes: number;
  challenges: string[];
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
  analysis?: string;
}

export type FetchStudentSessionsEmotionsResponse = StudentSessionEmotionsItem[];

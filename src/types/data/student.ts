// Localized string support for API responses
export interface LocalizedString {
  en: string;
  de: string;
  es: string;
}

// Legacy Emotional Journey Response - kept for backwards compatibility
export interface fetchStudentEmotionalJourneyResponse {
  output: {
    session: number;
    score: number;
  }[];
  summary: string;
}

// New Emotional Journey API Response (v2)
export type EmotionalStateKey = "SOVEREIGNTY" | "ENTHUSIASM" | "UNCERTAINTY" | "TENSION";

export interface EmotionalJourneyPerformancePoint {
  timestamp: string;
  score: number;
  state: EmotionalStateKey;
}

export interface EmotionalJourneyStateBreakdown {
  state_key: EmotionalStateKey;
  percentage: number;
  color: string;
}

export interface EmotionalJourneySessionData {
  impact_score: number;
  dominant_state: EmotionalStateKey;
  performance_graph: EmotionalJourneyPerformancePoint[];
  state_breakdown: EmotionalJourneyStateBreakdown[];
  coach_insights: LocalizedString;
}

export interface EmotionalJourneySessionV2 {
  id: string;
  label: LocalizedString;
  date: string;
  duration: string;
  data: EmotionalJourneySessionData;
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



// Legacy interface - kept for backwards compatibility
export interface StudentTopChallengesSessions {
  challengeKey: string;
  challenge: string;
  suggestion: string;
  conversationId: string;
  dateTime: string;
}

// New Top Challenges API Response (v2)
export interface TopChallengesTrend {
  direction: "IMPROVING" | "STABLE" | "WORSENING";
  label: LocalizedString;
}

export interface StudentTopChallengesSessionsV2 {
  id: number;
  rank: number;
  challengeKey: string;
  challenge: LocalizedString;
  occurrences: number;
  severity: "CRITICAL" | "MODERATE" | "LOW";
  severity_label: LocalizedString;
  trend: TopChallengesTrend;
  why_it_matters: LocalizedString;
  microAction: LocalizedString;
}



// New Top Topics API Response (v2)
export interface TopTopicsEmotionalPattern {
  dominant_state: string;
  state_labels: LocalizedString;
  insight: LocalizedString;
}

export interface TopTopicsTrend {
  direction: "IMPROVING" | "STABLE" | "NEW" | "WORSENING";
  label: LocalizedString;
}

export interface StudentTopTopicsSessionsV2 {
  id: number;
  topicKey: string;
  topic: LocalizedString;
  domain: "PROFESSIONAL" | "PERSUASION" | "INFORMATIVE" | "PERSONAL" | "CHALLENGING";
  sessions_count: string;
  domain_label: LocalizedString;
  emotional_pattern: TopTopicsEmotionalPattern;
  trend: TopTopicsTrend;
}

// Legacy interface - kept for backwards compatibility
export interface StudentTopTopicsSessions {
  "": "";
  conversationId: string[];
  topicKey: string;
  topic: string;
  Frequency: number;
  dateTime: string;
  common_emotion: string;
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

export interface StudentAverageMimatches {
  deception: number;
  emotions: number;
  stress: number;
  objection: number;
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
    count: number | string | null;
    percentage: number | string | null; // 0..100
  }[];
  analysis?: string;
  summary_insight?: string;
}

export type FetchStudentSessionsEmotionsResponse = StudentSessionEmotionsItem;

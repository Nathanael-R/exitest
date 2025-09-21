export interface ProgressDistributionApiResponse {
  Beginner: number;
  Advance: number;
  Pro: number;
}

export interface WeeklyEngagementItem {
  date: string;
  count: number;
}
export interface ExtendedTruthFlagsItem {
  total: string;
  matches: number;
  mismatches: number;
  matchPercentage: string;
  mismatchPercentage: string;
}
export interface TopEmotionsShown {
  emotion: string;
  count: number;
}
export interface TopTopicsDiscussed {
  topic: string;
  count: number;
}

export interface EmotionalTrend {
  month: string;
  averageConfidence: number;
}

export interface AllStudentsProps {
  displayName: string;
  sessionCount: number;
  lastCall: string;
  userType: string;
  user_id: string;
}

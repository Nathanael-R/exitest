export interface fetchStudentEmotionalJourneyResponse {
  output: {
    session: number;
    score: number;
  }[];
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

export interface fetchStudentWeeklyEngagementResponse {
  type: string;
  noOfStudentSession: number;
  weeklyEngagement: {
    date: string;
    count: number;
    totalMinutes: number;
  }[];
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
}

export interface StudentMilestoneBadges {
  _id: string;
  badge: string;
  desc: string;
  user_id: string;
}

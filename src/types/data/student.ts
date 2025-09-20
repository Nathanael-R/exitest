export interface fetchStudentEmotionalJourneyResponse {
  milestoneBadge: {
    _id: string;
    averageConfidence: number;
  };
  emotionalJourney: [
    {
      conversationId: string;
      averageConfidence: number;
      date: string;
    },
    {
      conversationId: string;
      averageConfidence: number;
      date: string;
    }
  ];
  [key: string]: any;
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
  weeklyEngagement: [
    {
      date: string;
      count: number;
      totalMinutes: number;
    }[]
  ];
}

export interface fetchStudentSummaryResponse {
  output: {
    emotionalJourney: string;
  };
}

export interface StudentAverageEmotionsDisplayed {
  data: [
    {
      emotion: string;
      count: number;
      percentage: string;
    }[]
  ];
}

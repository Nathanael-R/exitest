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
type DescriptionEntry = {
  key: string;
  defaultValue: string;
};

export const FACIAL_EXPRESSION_DESCRIPTIONS = {
  neutral: {
    key: "expressions.facial.neutral",
    defaultValue: "No strong emotion detected; face is calm and relaxed.",
  },
  smiling: {
    key: "expressions.facial.smiling",
    defaultValue:
      "Mouth corners are raised, signaling friendliness, happiness, or agreement.",
  },
  frowning: {
    key: "expressions.facial.frowning",
    defaultValue:
      "Mouth corners are turned down, suggesting sadness, displeasure, or disapproval.",
  },
  raised_eyebrows: {
    key: "expressions.facial.raisedEyebrows",
    defaultValue:
      "Eyebrows lifted, indicating surprise, curiosity, or attentiveness.",
  },
  furrowed_brow: {
    key: "expressions.facial.furrowedBrow",
    defaultValue:
      "Eyebrows drawn together, often showing concern, confusion, or concentration.",
  },
  surprised: {
    key: "expressions.facial.surprised",
    defaultValue:
      "Wide eyes, raised brows, and open mouth, reflecting sudden shock or amazement.",
  },
  confused: {
    key: "expressions.facial.confused",
    defaultValue:
      "A puzzled or uncertain look, possibly with tilted head or furrowed brow.",
  },
  disgusted: {
    key: "expressions.facial.disgusted",
    defaultValue: "Wrinkled nose or curled lip, showing aversion or dislike.",
  },
  eye_contact: {
    key: "expressions.facial.eyeContact",
    defaultValue:
      "Direct gaze towards the other person, signaling engagement or confidence.",
  },
  looking_away: {
    key: "expressions.facial.lookingAway",
    defaultValue:
      "Gaze is directed away, which may show distraction, discomfort, or thoughtfulness.",
  },
  blinking: {
    key: "expressions.facial.blinking",
    defaultValue:
      "Rapid or frequent blinking, sometimes indicating stress, fatigue, or nervousness.",
  },
} satisfies Record<string, DescriptionEntry>;

export const BODY_LANGUAGE_DESCRIPTIONS = {
  relaxed: {
    key: "expressions.body.relaxed",
    defaultValue: "Body appears at ease, signaling comfort and openness.",
  },
  tense: {
    key: "expressions.body.tense",
    defaultValue: "Muscles are tight or stiff, often reflecting stress or discomfort.",
  },
  leaning_forward: {
    key: "expressions.body.leaningForward",
    defaultValue:
      "Body is inclined forward, suggesting interest, engagement, or agreement.",
  },
  leaning_back: {
    key: "expressions.body.leaningBack",
    defaultValue:
      "Body is leaned away, possibly signaling disinterest, defensiveness, or relaxation.",
  },
  crossed_arms: {
    key: "expressions.body.crossedArms",
    defaultValue:
      "Arms folded across chest, often showing defensiveness, resistance, or self-protection.",
  },
  open_posture: {
    key: "expressions.body.openPosture",
    defaultValue:
      "Arms and body are open and expansive, signaling confidence and receptiveness.",
  },
  restless: {
    key: "expressions.body.restless",
    defaultValue:
      "Constant shifting or movement, indicating impatience, boredom, or nervous energy.",
  },
  fidgeting: {
    key: "expressions.body.fidgeting",
    defaultValue:
      "Small repetitive movements, such as tapping or adjusting objects, often due to anxiety.",
  },
  nodding: {
    key: "expressions.body.nodding",
    defaultValue:
      "Head moving up and down, typically signaling agreement, encouragement, or attentiveness.",
  },
  shaking_head: {
    key: "expressions.body.shakingHead",
    defaultValue:
      "Head moving side to side, indicating disagreement, disapproval, or disbelief.",
  },
  neutral: {
    key: "expressions.body.neutral",
    defaultValue:
      "No distinct movement or gesture; body is in a natural resting state.",
  },
} satisfies Record<string, DescriptionEntry>;

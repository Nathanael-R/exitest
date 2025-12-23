import i18n from "i18next";
import { initReactI18next } from "react-i18next";

const storageKey = "app.lang";
const saved =
  typeof window !== "undefined" ? localStorage.getItem(storageKey) : null;
const fallbackLng = "en";

export const resources = {
  en: {
    translation: {
      studentCard: {
        sessionSingular: "Session",
        sessionPlural: "Sessions",
        completed: "completed",
        beginner: "Beginner",
        advanced: "Advanced",
        pro: "Pro",
      },
      exploreTab: {
        title: "Explore",
        assistant: "Speak with Loki",
        feedback: {
          title: "Speak your truth",
          tabs: {
            survey: {
              title: "Survey",
              items: {
                rating: "How would you rate your experience",
                desc: "Tell us more (optional)",
                sending: "Sending...",
                send: "Send Feedback",
              },
            },
            featureRequest: {
              title: "Feature Request",
              items: {
                title: "Have an idea?",
                desc: "Check if it's already requested before submitting.",
                featureTitle: "Feature Title",
                featureDesc: "Feature Description",
                cta: "Submit Request",
                top5: "View Top 5",
                all: "View all requests",
              },
            },
            changelog: { title: "Changelog" },
          },
        },
      },
      avatar: {
        heading: "Select an Avatar",
        newHeading: "Start your Silent Oculus",
        experimental: "Non silent",
        oculus: {
          testSilentObserver: "Turn on Event Observer",
          startPerformanceCoach: "Turn on Performance Coach",
        },
        userStats: {
          heading: "Here are your Onioko stats",
          items: {
            used: {
              label: "Used",
              value: "0",
              unit: "minutes",
            },
            remaining: {
              label: "Remaining",
              value: "0",
              unit: "minutes",
            },
            progress: {
              label: "Progress",
              value: "0",
              unit: "%",
              complete: "complete",
            },
          },
          trial: {
            progress: "Trial Progress",
            minutesInfo: "{{used}} / {{total}} minutes",
          },
          remaining: {
            title: "You have {{minutes}} minutes left to explore all features.",
          },
          expired: {
            title:
              "You have used {{used}}/{{total}} mins. Your free Onioko trial has ended.",
          },
        },
        testAdriAvatar: "Test Adri's Avatar",
        testSalesAvatar: "Test Sales Avatar",
        startPerformanceCoach: "Turn on Performance Coach",
        silentDialog: {
          title: "Silent Oculus",
          description:
            "You're about to use me. Just speak naturally, you won't see visual feedback of me during the call, but I se your audio to evaluate your performance after you end the call. Be patient for a moment after that and your insights data and details will appear in your personal dashboard. Let's start. See you.",
          timerTitle: "Starting in",
          confirmButton: "Start Call Now",
        },
      },
      app: {
        brand: "ONIOKO",
        login: "Login",
        signup: "Sign Up",
        signout: "Sign out",
        goToDashboard: "Go to Dashboard",
      },
      expressions: {
        facial: {
          neutral: "No strong emotion detected; face is calm and relaxed.",
          smiling:
            "Mouth corners are raised, signaling friendliness, happiness, or agreement.",
          frowning:
            "Mouth corners are turned down, suggesting sadness, displeasure, or disapproval.",
          raisedEyebrows:
            "Eyebrows lifted, indicating surprise, curiosity, or attentiveness.",
          furrowedBrow:
            "Eyebrows drawn together, often showing concern, confusion, or concentration.",
          surprised:
            "Wide eyes, raised brows, and open mouth, reflecting sudden shock or amazement.",
          confused:
            "A puzzled or uncertain look, possibly with tilted head or furrowed brow.",
          disgusted:
            "Wrinkled nose or curled lip, showing aversion or dislike.",
          eyeContact:
            "Direct gaze towards the other person, signaling engagement or confidence.",
          lookingAway:
            "Gaze is directed away, which may show distraction, discomfort, or thoughtfulness.",
          blinking:
            "Rapid or frequent blinking, sometimes indicating stress, fatigue, or nervousness.",
        },
        body: {
          relaxed: "Body appears at ease, signaling comfort and openness.",
          tense:
            "Muscles are tight or stiff, often reflecting stress or discomfort.",
          leaningForward:
            "Body is inclined forward, suggesting interest, engagement, or agreement.",
          leaningBack:
            "Body is leaned away, possibly signaling disinterest, defensiveness, or relaxation.",
          crossedArms:
            "Arms folded across chest, often showing defensiveness, resistance, or self-protection.",
          openPosture:
            "Arms and body are open and expansive, signaling confidence and receptiveness.",
          restless:
            "Constant shifting or movement, indicating impatience, boredom, or nervous energy.",
          fidgeting:
            "Small repetitive movements, such as tapping or adjusting objects, often due to anxiety.",
          nodding:
            "Head moving up and down, typically signaling agreement, encouragement, or attentiveness.",
          shakingHead:
            "Head moving side to side, indicating disagreement, disapproval, or disbelief.",
          neutral:
            "No distinct movement or gesture; body is in a natural resting state.",
        },
      },
      home: {
        pageTitle: "Overview",
        breadcrumb: "Overview",
        sections: {
          observation: {
            title: "Observation & Transcription",
            subtitle: "CAPTURE AND STRUCTURE VISUAL INPUT DATA",
            workflows: {
              t1: "Live transcription of body language and facial expressions",
              t2: "Emotion detection mapped to conversation timeline",
              t3: "Object recognition to enrich context",
              t4: "Visual summaries",
              t5: "Screenshot based feedback tagging",
            },
          },
          conversation: {
            title: "Conversation Analysis & Summarization",
            subtitle: "POST SESSION INSIGHTS AND STRUCTURED UNDERSTANDING",
            workflows: {
              t1: "Auto Replay of your Onioko Call",
              t2: "Detection of emotional highlights and shifts",
              t3: "Extraction of needs, objections, ideas",
              t4: "Behavioral-based advice recommendations",
              t5: "PRO Extended protocol with visual/emotional annotations",
            },
          },
          crm: {
            title: "CRM Integration & Qualification",
            subtitle: "PUSH USER DATA IN CRM FOR ACTIONABLE FOLLOW-UPS",
            workflows: {
              t1: "Lead scoring based on emotions and content",
              t2: "CRM tag assignment based on gestures, tone, or keywords",
              t3: "Persona mapping through visual & verbal cues",
              t4: "Contact status updates based on session behavior",
              t5: "Triggers for follow-up automations based on behavior",
            },
          },
          sales: {
            title: "Sales & Objection Handling",
            subtitle: "DRIVE CONVERSION THROUGH EMOTIONAL INTELLIGENCE",
            workflows: {
              t1: "Real-time detection of buying signals",
              t2: "Post-call analysis of objections",
              t3: "Personalized follow-up flows",
              t4: "Live avatar objection handling",
            },
          },
          training: {
            title: "Training & Learning Environments",
            subtitle: "FEEDBACK AND ADAPTATION FOR BETTER LEARNING OUTCOMES.",
            workflows: {
              t1: "Body Language Logging",
              t2: "Tone/Emotion Detection",
              t3: "Extraction of phrases (for tone/word choice analysis)",
              t4: "Real-Time Avatar Adaptation",
            },
          },
        },
        viewButton: "View",
      },
      landing: {
        themeToggle: {
          darkLabel: "Switch to dark mode",
          lightLabel: "Switch to light mode",
        },
        hero: {
          badge: "Extended Intelligence to Extend Your Way to be",
          title: "Mastery Over Your Most Critical Asset: The Unseen Truth",
          subtitle:
            "Every high-stakes conversation is decided by the Mismatch. This hidden communication failure costs you transformation, credibility, and impact.",
          highlights: [
            "No credit card required",
            "Free 14-day trial",
            "Cancel anytime",
          ],
          ctas: {
            primary: {
              label: "Start Your Silent Oculus Trial",
            },
            secondary: {
              label: "Watch product tour",
            },
          },
        },
        primaryFeatures: {
          title: "The Human Blind Spot: Why Your Expertise Is Not Enough",
          subtitle:
            "You are a leader, a specialist, or a high-performance coach. Your knowledge is exceptional. Yet, in critical moments, diagnostics, negotiations, or client pitches, you are fighting blind. The Mismatch is the source of all human risk.",
          table: {
            heading: "The Cost of Uncontrolled Communication",
            subtitle:
              "The hidden risks different professionals accept in high‑stakes conversations",
            columns: [
              "The Cost of Uncontrolled Communication",
              "The Hidden Risk You Accept",
            ],
            rows: [
              {
                label: "For Therapists/Coaches",
                description:
                  "Misinterpreting a client's readiness, stalling their breakthrough, or failing to see their non‑verbal resistance.",
              },
              {
                label: "For Lawyers/Doctors",
                description:
                  "Missing critical, stress‑induced signals during testimony or admission interviews, introducing liability or misdiagnosis.",
              },
              {
                label: "For Leaders/Speakers",
                description:
                  "You lose authority because your body shows fear while your voice claims conviction, shattering team trust or audience connection.",
              },
            ],
          },
        },
        howItWorks: {
          title: " Onioko: The Next Evolution of Perception-Beyond Words",
          subtitle:
            "We don't build tools that automate. We build systems that extend human perception. Onioko is the Silent Oculus observing and analyzing the three dimensions of human communication in real-time, delivering the Extended Truth Matrix.",
          steps: [
            {
              title: "The Subconscious Face Micro-Expressions)",
              description:
                "We read subtle muscle movements to flag genuine vs. suppressed emotions. This ensures you never misread a patient, jury member, or client again.",
            },
            {
              title: "The Non-Verbal Body Congruence & Tension)",
              description:
                " We track postural shifts, tension build-up, and body language and compare it against your words. This is the Mismatch indicator",
            },
            {
              title: "The Synchronized Script The Verbal Code)",
              description:
                "We analyze your language (trigger words, repetitions) in lockstep with your non-verbal data. We expose where your own vocabulary compromises your power.",
            },
          ],
        },
        valueTwo: {
          title:
            "Actionable Intelligence: Turning Insights Into Unstoppable Impact.",
          subtitle:
            "Onioko delivers precise Micro-Tasks immediate, performative steps designed to close your specific Mismatch and elevate your congruence. This is not guesswork. This is the application of behavioral psychology and data science to your most critical skills.",
          table: {
            heading: "The Cost of Uncontrolled Communication",
            subtitle:
              "The hidden risks different professionals accept in high‑stakes conversations",
            columns: [
              "Your Onioko Micro Tasks Deliver:",
              "The Transformational Value",
            ],
            rows: [
              {
                title: "Precise Interventions",
                description:
                  "A coach knows exactly when to interrupt a client to hit the emotional block, leading to faster breakthroughs.",
              },
              {
                title: "Ethical Control",
                description:
                  "A leader understands their own defensive signals, allowing them to lead with authentic clarity and stop accidental trust erosion.",
              },
              {
                title: "Rhetoric Mastery",
                description:
                  "A lawyer or speaker gains mastery over micro-pauses and body control to enhance persuasive power and credibility.",
              },
            ],
          },
        },
        finalAppeal: {
          title: "This Is Not an Upgrade. This Is an Evolution.",
          body: [
            "You are in a profession where every word counts. In a world full of filters and automated communication, <strong>the Authentic becomes the most valuable asset.</strong>",
            "Onioko doesn't just show you how to speak better. It shows you how to <em>be seen as true</em>. Once you see your Mismatches, you can’t unsee them—and you can’t tolerate them anymore.",
            "This is the infrastructure for professionals who are serious about eliminating human risk and achieving communication mastery.",
          ],
          cta: "GET YOUR SILENT OCULUS ACCESS NOW.",
        },
        metrics: {
          title: "Proven at scale, ready for your next talk",
          subtitle:
            "Trusted by teams and individuals to deliver reliable, enterprise‑ready video coaching.",
          items: [
            { label: "coaching uptime", value: "99.9%" },
            { label: "videos analyzed", value: "1M+" },
            { label: "teams coached", value: "500+" },
            { label: "skills tracked", value: "150+" },
          ],
        },
        testimonials: {
          title: "What speakers and teams are saying",
          subtitle:
            "Join thousands improving interviews, meetings and presentations with AI coaching.",
          items: [
            {
              quote:
                "I uploaded a sales call and got instant feedback on pace, talk time, and filler words. My team’s win rate improved within weeks.",
              author: "Sarah Johnson",
              role: "Head of Sales • TechCorp",
            },
            {
              quote:
                "For interview prep, the AI coach surfaced specific, actionable tips. It feels like having a personal speaking trainer on demand.",
              author: "Michael Chen",
              role: "Graduate Candidate • CloudStream University",
            },
            {
              quote:
                "The body‑language beta is a game changer. Eye contact and sentiment charts helped our leaders present with confidence.",
              author: "Priya Patel",
              role: "VP People • Horizon Labs",
            },
            {
              quote:
                "Secure, reliable, and ridiculously fast. We analyze every coaching session without any extra workflow.",
              author: "Luis Romero",
              role: "Operations Lead • NovaVoice",
            },
          ],
        },
        pricing: {
          title: "Flexible Plans for Every Need and Budget",
          subtitle:
            "Choose the plan that fits your requirements and scale with confidence.",
          highlightTag: "Most Popular",
          plans: [
            {
              name: "Starter",
              price: "Free",
              description: "Perfect to try video coaching on a few talks",
              features: [
                "10 minutes/month",
                "Core insights (pace, fillers)",
                "Email support",
                "1 user",
                "Standard processing",
              ],
              cta: "Get Started",
            },
            {
              name: "Pro Plan",
              price: "$1,200",
              cadence: "/month",
              description: "For teams who coach at scale",
              features: [
                "5,000 minutes/month",
                "Advanced analytics (talk ratio, sentiment)",
                "Priority support",
                "Multi‑user access",
                "Fast processing",
                "Integrations & exports",
                "API access",
              ],
              cta: "Get Started",
            },
            {
              name: "Enterprise",
              price: "$3,600",
              cadence: "/month",
              description: "For large organizations with strict compliance",
              features: [
                "Unlimited minutes",
                "Enterprise analytics & SSO",
                "24/7 dedicated support",
                "Unlimited users",
                "Ultra‑fast processing",
                "Custom integrations",
                "White‑glove onboarding",
                "SLA guarantee",
              ],
              cta: "Talk to Sales",
            },
          ],
        },
        faq: {
          title: "Your Questions Answered",
          subtitle:
            "Common questions about our platform, pricing, and support.",
          items: [
            {
              question: "How does the free trial work?",
              answer:
                "Sign up in minutes and analyze up to 60 minutes of video with full insight access. No credit card required.",
            },
            {
              question: "What video formats do you support?",
              answer:
                "MP4, WebM, and MOV are fully supported. We also provide a built‑in recorder for browser‑based uploads.",
            },
            {
              question: "How secure is my data?",
              answer:
                "Recordings are encrypted in transit and at rest, support SOC 2 Type II controls, and can run in dedicated environments for compliance.",
            },
            {
              question: "Can I upgrade or downgrade my plan?",
              answer:
                "Yes. Plans can be adjusted anytime and usage automatically prorates across the billing cycle.",
            },
            {
              question: "What kind of support do you offer?",
              answer:
                "Starter includes email support. Pro and Enterprise unlock priority channels, dedicated onboarding and 24/7 coverage.",
            },
          ],
        },
        footer: {
          brand: "Onioko",
          tagline:
            "Transform audio into actionable insights with enterprise-grade AI processing. Built for reliability, security, and speed.",
          cta: "Get Started",
          columns: [
            {
              heading: "Product",
              links: ["Features", "Pricing", "API", "Documentation"],
            },
            {
              heading: "Company",
              links: ["About", "Blog", "Careers", "Contact"],
            },
            {
              heading: "Resources",
              links: ["Community", "Help Center", "Status", "Security"],
            },
            {
              heading: "Legal",
              links: ["Privacy", "Terms", "Cookies"],
            },
          ],
          legal: {
            privacy: "Privacy",
            terms: "Terms",
            cookies: "Cookies",
          },
          copyright: "© {{year}} Onioko. All rights reserved.",
        },
      },
      header: {
        welcome: "WELCOME {{name}}",
        ahi: "Academy Health Index: {{val}}%",
      },
      breadcrumb: {
        backToDashboard: "Back to dashboard",
      },
      workflows: {
        conversationAnalysis: {
          title: "Conversation Analysis and Summary",
          sections: {
            2.2: {
              title: "Emotional highlights and shifts",
              desc: "Tracks emotion changes to pinpoint key engagement moments.",
              chart: {
                axes: {
                  vertical: "Intensity",
                  horizontal: "Timestamp",
                },
                dialog: {
                  title: "Understanding Emotions",
                  description:
                    "We track your real-time Emotional Status and Cognitive Status during conversations.",
                  text: "These are divided into five categories",
                  emotionalStatusTitle: {
                    title: "Emotional Status",
                    description:
                      "How you feel right now (what you feel in your gut, the mood)",
                  },
                  cognitiveStatusTitle: {
                    title: "Cognitive Status",
                    description:
                      "What's happening in your head (thoughts, attention, inner struggles)",
                  },
                },
                filters: {
                  mood: {
                    title: "Mood",
                    emotions: [
                      "calmness",
                      "relaxed",
                      "contentment",
                      "positive",
                      "negative",
                      "excited",
                      "frustrated",
                      "irritated",
                      "anger",
                      "disgust",
                      "anxious",
                      "surprise",
                      "joy",
                      "contempt",
                      "micro-surprise",
                    ],
                  },
                  stress: {
                    title: "Stress & Energy",
                    emotions: [
                      "micro-stress",
                      "stress",
                      "high stress",
                      "fatigue",
                      "drowsy",
                      "tense",
                    ],
                  },
                  engagement: {
                    title: "Engagement",
                    emotions: [
                      "focused",
                      "attentive",
                      "engaged",
                      "cognitive load",
                      "problem solving",
                      "evaluative thinking",
                      "reflective thinking",
                      "decision-making",
                    ],
                  },
                  tension: {
                    title: "Tension & Conflict",
                    emotions: [
                      "confusion",
                      "overwhelmed",
                      "uncertain",
                      "curious",
                      "motivated",
                      "determined",
                      "hesitant",
                      "disengaged",
                      "bored",
                    ],
                  },
                  control: {
                    title: "Emotional Control",
                    emotions: [
                      "emotional suppression",
                      "micro-expression leakage",
                    ],
                  },
                },
              },
            },
            2.3: {
              title: "Auto-generated protocol with annotations",
              desc: "Suggests next steps based on user tone, reactions, and objections.",
              table: {
                headers: {
                  timestamp: "Timestamp",
                  emotion: "Emotion",
                  bodyPosture: "Body Posture",
                  highlight: "Highlight",
                  recommendation: "Recommendation",
                },
              },
            },
            2.4: {
              title: "Auto-generated protocol with annotations",
              desc: "Suggests next steps based on user tone, reactions, and objections.",
              table: {
                headers: {
                  timestamp: "Timestamp",
                  emotion: "Emotion",
                  bodyPosture: "Body Posture",
                  highlight: "Highlight",
                  recommendation: "Recommendation",
                },
              },
            },

            2.5: {
              title: "Auto-generated protocol with annotations",
              desc: "Suggests next steps based on user tone, reactions, and objections.",
              table: {
                headers: {
                  timestamp: "Timestamp",
                  emotion: "Emotion",
                  category: "Category",
                  bodyPosture: "Body Posture",
                  highlight: "Contextual Observation",
                  recommendation: "Recommendation",
                },
              },
              dialog: {
                title: "Understanding Protocol Categories",
                description:
                  "These are visual tells that can be used to identify the speaker's emotional state and intent.",
                text: "These categories are",
                categories: {
                  titles: {
                    question: "The Question",
                    items: "What falls into this",
                    example: "Example",
                  },
                  authority: {
                    title: "Authority",
                    exp: "Upright posture, square shoulders, head stability (no swaying side-to-side), taking up space in the frame",
                    question: "Do you project stability through the screen?",
                    points: "Posture, stability, space usage",
                    example:
                      " Slumping your shoulders or swaying nervously in your chair → Gap in Authority",
                  },
                  engagement: {
                    title: "Engagement",
                    exp: "Sustained eye contact (looking at the lens), authentic smiling, lively facial expressions",
                    question:
                      "Are you connecting with the viewer, or checking out?",
                    points: "Eye contact, smiling, animation",
                    example:
                      "Staring strictly at your notes or looking away from the camera → Gap in Engagement",
                  },
                  congruence: {
                    title: "Congruence",
                    exp: "Contradictions between text and micro-expressions (e.g., irony, sarcasm, or hidden doubt)",
                    question: "Does your face match your words?",
                    points: "Match between Face/Body and Words",
                    example: `Saying "This is a serious issue" while smiling nervously → Gap in Congruence`,
                  },
                  clarity: {
                    title: "Clarity",
                    exp: `Structure of sentences, strategic pauses (silence), and the absence of filler words ("Um", "Uh", "Like")`,
                    question: " Is your message instantly clear, or a puzzle?",
                    points: "Pacing, pauses, filler words visible in text",
                    example: `Speaking in run-on sentences without breaks and using many "Ums" → Gap in Clarity`,
                  },
                  confidence: {
                    title: "Confidence",
                    exp: "Control of blinking rate, stillness, and self-soothing gestures (touching neck/face/hair)",
                    question: "Are you internally nervous or relaxed?",
                    points: "Nervous signals, fidgeting, blinking",
                    example:
                      "Playing nervously with your hair or touching your face constantly → Gap in Confidence",
                  },
                },
              },
            },
          },
        },
        crm: {
          title: "CRM Integration & Qualification",
          sections: {
            3.1: {
              title: "Lead Scoring",
              desc: "Lead Scoring Based on Emotions and Content",
              review: "Needs Human Review",
              table: {
                headers: {
                  bodyLanguage: "Body Language",
                  emotionalScore: "Emotional Score",
                  objectionPenalty: "Objection Penalty",
                  verbalIntent: "Verbal Intent",
                },
              },
            },
            3.2: {
              title: "CRM Tag Assignment",
              desc: "CRM tag assignment based on gestures, tone, or keywords",
              empty: "No CRM tag data available for this session.",
            },
            3.3: {
              title: "Persona Mapping",
            },
            3.4: {
              title: "Follow-up Automation Triggers",
              items: {
                trigger: "Trigger",
                objection: "Objection",
                persona: "Persona",
                action: "Action",
                status: "Status",
              },
            },
          },
        },
        training: {
          title: "Training & Learning",
          header: "Intelligent Feedback & Session Optimization",
          sections: {
            8.1: {
              title: "Body Language Coaching for Public Speaking",
              desc: "Lead Scoring Based on Emotions and Content",
              table: {
                headers: {
                  timestamp: "Timestamp",
                  gesture: "Gesture",
                  severity: "Severity",
                  tip: "Tip",
                },
              },
            },
            8.3: {
              title: "Detection of Uncertainty, Aggression, or Low Confidence",
              table: {
                headers: {
                  time: "Timestamp",
                  score: "Score",
                  detection: "Detection",
                  suggestion: "Suggestion",
                },
              },
              detection: {
                title: "Detection summary",
              },
            },
            8.4: {
              title: "Personalized Learning Flow Based on Mood",
              table: {
                headers: {
                  time: "Timestamp",
                  mood: "User Mood",
                  action: "Suggested action",
                },
              },
            },
            8.5: {
              title: "Sales Emotional Calibration",
              headers: {
                feedbackGiven: "Feedback Given",
                correctionTaken: "Correction Taken",
                total: "Total",
              },
              table: {
                headers: {
                  Tone_adjustment: "Tone Adjustment",
                  Eye_contact_fix: "Eye Contact Adjustment",
                  Expression_change: "Expression Adjustment",
                },
              },
            },
          },
        },
        observation: {
          title: "Observation & Transcription",
          sections: {
            1.1: {
              title: "Live transcription of body language & facial expressions",
              desc: "Identifies key user concerns and suggestions from transcripts.",
              table: {
                headers: {
                  timestamp: "Timestamp",
                  facialExpression: "Facial Expression",
                  bodyLanguage: "Body Language",
                },
              },
            },
            1.2: {
              title: "Emotional highlights and shifts",
              desc: "Tracks emotion changes to pinpoint key engagement moments.",
              table: {
                headers: {
                  timestamp: "Time",
                  emotion: "Emotional State",
                  confidence: "Confidence",
                },
              },
            },
            1.3: {
              title: "Object recognition to enrich context",
              desc: "Highlights moments where objects are detected.",
            },
            1.4: {
              title: "Visual Summaries",
              desc: "Creates a short, human-readable summary from signals.",
            },
            1.5: {
              title: "Screenshot Tagging",
            },
          },
        },
        "1.1.1": {
          title: "Table of corporal language and facial expressions",
          desc: "Analyze posture, gestures and movement patterns to infer levels of engagement, tension or opening.",
          table: {
            headers: {
              timestamp: "Timestamp",
              bodyLanguage: "Body Language",
              facialExpression: "Facial expression",
            },
          },
        },
        sales: {
          title: "Sales & Objection Handling",
          sections: {
            4.1: {
              title: "Real-time detection of buying signals",
              desc: "Monitors the user's live reactions during the session and detects positive buying signals",
              table: {
                headers: {
                  action: "Action",
                  timestamp: "Timestamp",
                  context: "Context Note",
                  trigger: "Triggered By",
                },
              },
            },
            4.3: {
              title: "Post-Call Objection Analysis",
              desc: "Highlights moments where verbal and nonverbal signals don't align.",
              table: {
                headers: {
                  agreementType: "Signal",
                  confidencePercent: "Probability",
                  reason: "Reason",
                  followUpAction: "Follow Up",
                },
              },
            },
            4.4: {
              title: "Personalized Follow-Up Flows",
              table: {
                title: "Persona Analysis",
                items: {
                  persona: "Persona",
                  engagement: "Engagement",
                },
                recommended: "Recommended Action",
                type: "Type",
                template: "Template",
                channel: "Channel",
                notes: "Action Notes",
                emotional_state: "Emotional State",
              },
            },
          },
        },
        strategicDecision: { title: "Strategic Decision Support" },
        therapy: {
          title: "Emotional Insights and Analysis",
          sections: {
            first: {
              title: "Detection of Stress, Anxiety, or Defensive Behavior",
              graph: {
                stress: "Stress",
                anxiety: "Anxiety",
                defensive: "Defensive Behaviour",
                intensity: "Intensity",
              },
              insightBlock: {
                bodyLanguage: "Body Language",
                posture: "Posture",
                presence: "Presence",
                wording: "Wording",
                summary: "Summary",
              },
              emptyState:
                "No stress, anxiety, or defensive trends are available for this session yet.",
              errorState: {
                title: "We couldn't load this insight",
                details:
                  "Something interrupted the stress and anxiety timeline. You can try again, or check back in a moment.",
              },
            },
            second: {
              title: "Topic & Pattern Intelligence (emotional behavioral insights)",
              dialog: {
                title: "How to read this data?",
                topicTitle: "Topic Categories",
                description: "Our AI automatically groups your conversation into core themes (e.g., Finance, Team, Mindset, Sales) to show you context",
                pattern: "Pattern Recognition",
                patternDescription: `Instead of just showing "positive" or "negative," we analyze consistency`,
                patterns: {
                  recurring: {
                    title: "Recurring",
                    description: "A strong emotional reaction that appears frequently (>3 times) regarding this topic"
                  },
                  sporadic: {
                    title: "Sporadic",
                    description: "An isolated emotional spike (1-2 times)"
                  },
                  consistent: {
                    title: "Consistent",
                    description: "A steady emotional baseline throughout the discussion"
                  }
                },
                footer: {
                  title: "Why this matters",
                  description: "This helps you distinguish between a temporary mood swing and a deeply rooted emotional stance toward a specific subject"
                }
              },
              subtitle:
                "Tracks emotional intensity and type over time to reveal recurring patterns, escalation points, and moments of relief.",
              errorState: {
                title: "We couldn't load the emotional patterns",
              },
              chart: {
                topics: "Identified Topics",
                switch: {
                  view: "View", 
                  dominant: "Dominant",
                  recessive: "Recessive",
                  intensity: "Intensity",
                },
                patterns: {
                  positive: "positive",
                  negative: "negative",
                  Negative: "Negative",
                  neutral: "neutral",
                },
              },
            },
            third: {
              title: "Long-Term Emotional Intensity Feedback",
              subtitle:
                "Showing emotional intensity distribution across sessions",
              view: "View more details",
              summary: "Session summary",
              table: {
                sessions: "Sessions",
                date: "Date",
                duration: "Duration",
                peakEmotion: "Peak Emotion",
                avgConfidence: "Avg Emotional Intensity",
                perSession: "Average emotional intensity per session",
                intensity: "Intensity",
              },
              filters: {
                allEmotions: "All emotions",
                lastSessions: "Last {{count}} sessions",
                filterByEmotions: "Filter by emotions",
              },
              dialog: {
                title: "Understanding your Emotional patterns",
                description:
                  "We look at the emotional patterns displayed during your sessions and separate them from your cognitive states.",
                text: "These are divided into five categories",
                emotionalStatusTitle: {
                  title: "Emotional Patterns",
                  description:
                    "How you feel right now (what you feel in your gut, the mood)",
                },
                cognitiveStatusTitle: {
                  title: "Cognitive States",
                  description:
                    "What's happening in your head (thoughts, attention, inner struggles)",
                },
              },
            },
            fourth: {
              title: "Real-Time Avatar Reactions During Emotional Peaks",
              table: {
                timestamp: "Timestamp",
                trigger: "Trigger",
                intensity: "Intensity",
                response: "Response",
              },
            },
            fifth: {
              title: "Strategic Action Points",
              description:
                "We generate targeted points and actionable suggestions based on emotional and behavioral events recognized in a session.",
              table: {
                timestamp: "Timestamp",
                emotion: "Emotion",
                prompt: "Actionable Suggestion",
                behavior: "Behavior",
                persona: "Persona",
              },
            },
            sixth: {
              title: "Emotional Intensity Clustering Across Topics",
              topic: "Topic",
              dominant: "Dominant Emotion",
              intensity: "Intensity",
              emotions: {
                sad: "Sad",
                excited: "Excited",
                confused: "Confused",
                disappointed: "Disappointed",
                scared: "Scared",
                focused_thinking: "Focused Thinking",
                calm_neutral: "Calm / Neutral",
              },
              dialog: {
                title: "How to read the Intensity Score",
                description:
                  "The percentage indicates how strong and clear an emotion or cognitive state was measured. High values often result from the <highlight>{{text}}</highlight>, where text sentiment amplifies non-verbal signals.",
                zones: {
                  title: "Intensity Zones",
                  low: {
                    title: "Low",
                    presence: "Subliminal presence",
                    description:
                      "The emotion is only weak or subliminally present. This represents the normal conversation baseline.",
                  },
                  medium: {
                    title: "Medium",
                    presence: "Moderate presence",
                    description:
                      "The emotion is moderately present. This represents the normal conversation baseline.",
                  },
                  high: {
                    title: "High",
                    presence: "Significant activation",
                    description:
                      "Strong reactions that trigger significant emotional activation. These topics should be",
                    span: "given special attention",
                  },
                },
              },
            },
            info: "This chart shows how stress, anxiety, and defensive behaviour change over several sessions. The goal is to see long-term progress, not just what happens in one meeting.",
          },
        },
        ux: { title: "UX & Product Feedback" },
        manageSections: "Manage Sections",
        sessionLabel: "Session",
        sessionTable: {
          status: {
            progress: "In progress",
            completed: "Completed",
            failed: "Failed",
          },
          noAnalysis: "No analysis available",
        },
        states: {
          error: {
            subtitle:
              "Click refresh or try again or turn on the Event Observer again",
          },
        },
        intro: {
          welcome:
            "Welcome to the sessions page! Here you can see all your sessions and navigate into each one to view them.",
          filter:
            "Use these filters to find specific sessions by date, status, or duration.",
          view: "Click on any session in the table to view its detailed analysis.",
        },
      },
      extendedTruthMatrix: {
        title: "Extended Truth Matrix",
        deceptionProbability: "Deception Probability",
        deceptionProbabilityDesc:
          "Highlights moments for speech vs. facial/body language or lies",
        hiddenEmotions: {
          title: "Hidden Emotions",
          table: {
            type: "Type",
            timestamp: "Timestamp",
            speech: "Speech",
            facialExpression: "Facial Expression",
            bodyLanguage: "Body Language",
            note: "Note",
            highlightedWords: "Highlighted Words",
            seeSpeech: "See Speech",
            leakage: "Leakage (%)",
            conviction: {
              title: "Speech Conviction Analysis",
              desc: "Analyzes speech patterns to determine the level of conviction behind statements.",
              table: {
                type: "Type",
                conviction: "Conviction type",
                statement: "Statement type",
              },
            },
          },
          leakageScore: "Leakage Score",
          peak: {
            title: "Peak Mismatch Card",
            desc: "Highlights moments where verbal and nonverbal signals don't align.",
          },
        },
        hiddenEmotionsDesc:
          "Tracks emotional intensity and type over time to reveal recurring patterns, escalation points, and moments of relief.",
        stressConfidence: "Stress/Confidence Dynamics",
        stressConfidenceDesc:
          "Analyzes trends across multiple sessions to measure changes in emotional stability, expressiveness, and topic-related intensity.",
        objectionAuthenticity: "Objection Authenticity",
        objectionAuthenticityDesc:
          "Assesses the authenticity of objections by analyzing verbal and non-verbal cues across the conversation.",
      },
      admin: {
        view: "View",
        backToDashboard: "Back to Dashboard",
        viewAria: "View {{name}}",
        selectValueAria: "Select a value",
        viewSelectedSections: "View Selected Sections({{count}})",
        keyInsights: "Key Insights",
        emotionalJourneyLabel: "Emotional Journey",
        welcomeBack: "Welcome back {{name}}",
        initializing: "INITIALIZING SYSTEMS",
        testAdriAvatar: "Test Adri's Avatar",
        dateJoined: "Date Joined",
        lastSeen: "Last Seen",
        testSalesAvatar: "Test Sales Avatar",
        seeAvatars: "See Avatars",
        selectAvatars: "Select an avatar",
        viewSessions: "View Sessions",
        viewStudents: "View Students",
        activeStudentsDesc:
          "These are students who have made calls within the last 7 days",
        viewActiveStudents: "View Active Students",
        studentInsight: "Student insights for",
        reviewSubmittedTitle: "Review Submitted",
        reviewSubmittedDesc:
          "Your review was successfully submitted. Thank you for the update.",
        callEndedTitle: "Your call has ended.",
        callEndedDesc:
          "Please rate the quality of the call and provide any feedback you may have.",
        reviewPlaceholder: "Tell us your experience...",
        reviewMaxChars: "Max 500 characters.",
        submit: "Submit",
        totalStudents: "Total Students",
        totalStudentsExplanation:
          "Total number of registered students over time. This helps you track enrollment growth and retention across recent months.",
        totalSessions: "Total Number of Sessions",
        totalSessionExplanation:
          "Total practice sessions conducted by students. Use this to gauge platform engagement and usage trends.",
        activeStudents: "Active Students",
        activeStudentsExplanation:
          "Count of students participating in sessions during each month. Higher activity indicates better adoption and effectiveness of training.",
        studentsFound_one: "{{count}} Student found",
        studentsFound_other: "{{count}} Students found",
        studentActivityWeek: "Student activity over the week",
        weeklyEngagement: {
          note: "Total minutes of student activity per day across the last week.",
          labels: {
            sessions: "No of student calls",
            activity: "Total activity",
          },
          title: "Weekly Engagement",
          activity: "Activity",
          dialog: "Number of calls made over the last 7 days",
          table: {
            day: "Day",
            session: "Session",
            avgDuration: "Average Duration",
            summary: "Summary",
          },
        },
        occurrence: "Occurrence",
        midCallLackFocus: "Lack of Focus in Mid-call",
        topicsDiscussed: "Topics Discussed",
        topTopicsDiscussed: "Top Topics Discussed",
        viewDetails: "View details",
        exportData: "Export Data",
        exportCSV: "Export CSV",
        exporting: "Exporting...",
        noEmotionData: "No emotion data found.",
        frequency: "Frequency",
        search: "Search",
        filters: {
          level: "Level",
          growthLevel: "Growth Level",
          confidence: "Confidence",
          dateJoined: "Date Joined",
          lastSeen: "Last Seen",
          last24Hours: "Last 24 hours",
          today: "Today",
          yesterday: "Yesterday",
          last7: "Last 7 days",
          last30: "Last 30 days",
          last90: "Last 90 days",
          last12mo: "Last 12 months",
          anyTime: "Any time",
          moreThan12: "More than 12 months ago",
          custom: "Custom",
          range0_19: "0 - 19",
          range20_39: "20 - 39",
          range40_59: "40 - 59",
          range60_79: "60 - 79",
          range80_100: "80 - 100",
        },
        proUser: "Pro User",
        sessionsLabel: "Sessions:",
        lastCallLabel: "Last Call:",
        viewInsight: "View Insight",
        breadcrumbs: { dashboard: "Dashboard" },
        emotionalStatesPageTitle: "Most Common Emotional States",
        emotionalStatesTableTitle: "Common Emotional States",
        avgEmotionalTrend: "Avg Emotional Trend over Time",
        allTime: "All time",
        trendLoadError: "Failed to load emotional trend.",
        noTrendData: "No trend data available.",
        metrics: {
          confidence: "Confidence",
          focus: "Focus",
          stress: "Stress",
          explanation: {
            confidence: "Confidence measured across recent sessions.",
            focus: "Focus levels aggregated from attention signals.",
            stress:
              "Stress indicators aggregated from voice and expression cues.",
          },
        },
        trendSuggestions: {
          studentsBreak: "20 students break",
          peakConfidence: "Peak confidence unlocked",
          topEmotion: "Top Emotion: Anxiety",
        },
        table: {
          noResults: "No results found for selected filters.",
          actions: "Actions",
          viewRow: "View row",
          studentName: "Student Name",
          studentEmail: "Student Email",
          dominantEmotion: "Dominant Emotion",
          frequency: "Frequency",
          emotion: "Emotion",
          topic: "Topic",
          topTopic: "Top Topic",
          allLevels: "All",
          name: "Name",
          userType: "User Type",
          sessions: "Sessions",
          lastCall: "Last Call",
          userId: "User ID",
          dateJoined: "Date Joined",
          lastSeen: "Last Seen",
          totalCalls: "Total Calls",
          email: "Email",
          percentStudents: "% Students",
          relatedEmotion: "Related Emotion",
          lastDetected: "Last Detected",
          studentLevel: "Student Level",
          levelProgress: "Level Progress",
          lastSession: "Last Session",
          viewStudent: "View Student",
          filters: {
            emotion: "Emotion",
            level: "Level",
            dateRange: "Date Range",
            high: "High",
            medium: "Medium",
            low: "Low",
            all: "All",
          },
        },
        levels: {
          beginner: "Beginner",
          intermediate: "Intermediate",
          advanced: "Advanced",
          pro: "Pro",
          beginnerPlural: "Beginners",
        },
        observationModals: {
          1.1: "Body Language Interpretation",
        },
        progressDistribution: "Student Progress Distribution",
        progressBasedOnSessions: "Student progress based on completed sessions",
        sessionsGt10: ">10 Sessions",
        sessionsGt100: ">100 Sessions",
        sessionsGt500: ">500 Sessions",
        deactivateDialog: {
          trigger: "Deactivate",
          title: "Confirm you want to deactivate",
          description:
            "This means the user will not have access to the academy and avatar till reactivated",
          cancel: "No, Cancel action",
          confirm: "Yes, Deactivate",
          success: "Student {{studentName}} deactivated successfully",
          failed: "Failed to deactivate student {{studentName}}",
        },
        deleteDialog: {
          trigger: "Delete",
          title: "Confirm you want to delete",
          description:
            "This means all of the users data will be permanently deleted and cannot be recovered.",
          cancel: "No, Cancel action",
          confirm: "Yes, Delete",
          success: "Deleted successfully",
          failed: "Failed to delete student",
        },
        xtm: {
          title: "Extended Truth Matrix",
          flagsTitle: "Extended Truth Flags",
          flagsDescription: "% Matches & mismatches across sessions",
          flagsNote:
            "This chart shows the distribution of Matches vs Mismatches across analyzed sessions.",
          matches: "Matches",
          mismatches: "Mismatches",
          date: "Date",
          time: "Time",
          clearDates: "Clear dates",
          filter: "Filter",
          filters: "Filters",
          clearAll: "Clear all",
          status: "Status",
          duration: "Duration",
          statusOptions: {
            all: "All",
            completed: "Completed",
            inProgress: "In progress",
          },
          durationOptions: {
            all: "All",
            lt1: "< 1 min",
            m1_5: "1-5 min",
            m5_15: "5-15 min",
            gt15: "> 15 min",
          },
          searchPlaceholder: "Search conversations...",
          applyFilters: "Apply Filters",
          viewExtendedMatrix: "View Extended Truth Matrix",
          errorLoading: "Error loading sessions",
          sessionLabel: "Session",
          selectSections: "Select sections to display, You can add more later",
          viewSelected: "View Selected Sections({{count}})",
          insight: {
            viewInsight: "View Insight",
            speechTranscript: "Speech Transcript",
            insightTitle: "Insight Title",
            insight: "Insight Description",
          },
          selection: {
            title: "Conversation Analysis and Summary",
            subtitle: "Select sections to display, You can add more later",
            confirmLabel: "View Selected Sections({{count}})",
            sections: {
              "1.1": {
                title: "Body Language Interpretation",
                description:
                  "Analyze posture, gestures, and movement patterns to infer levels of engagement, tension, or openness.",
              },
              "1.0": {
                title: "Body language and facial expressions Table",
                description:
                  "Tracks emotional intensity and shifts over time, flagging key moments like spikes in stress or changes in mood.",
              },
              "1.2": {
                title: "Emotion Recognition",
                description:
                  "Detect emotional states from facial expressions like happiness, frustration, confusion over time.",
              },
              "1.3": {
                title: "Object & Environment Awareness",
                description:
                  "Identify key objects, tools, or environmental elements present or used during the session.",
              },
              "1.4": {
                title: "Visual Summaries",
                description:
                  "Creates a short, human-readable summary of the user's nonverbal behavior using emotion, posture, and object cues from the session.",
              },
              "1.5": {
                title: "Screenshot-Based Feedback Tagging",
                description:
                  "Saves tagged screenshots of key emotional or behavioral moments for quick review or analysis.",
              },
              "2.2": {
                title: "Detection of Emotional Highlights & Shifts",
                description:
                  "Tracks emotional intensity and shifts over time, flagging key moments like spikes in stress or changes in mood.",
              },
              "2.3": {
                title: "Strengths, Gaps & Recommendations",
                description:
                  "Analyzes performance relevant communication behavior with reference to concrete moments in the call.",
              },
              "2.4": {
                title: "Behavioral-Based Action Recommendation",
                description:
                  "Uses behavioral and emotional signals to generate actionable suggestions, helping guide next steps or responses.",
              },
              "2.5": {
                title:
                  "PRO Extended protocol with visual/emotional annotations",
                description:
                  "Creates a structured session log with layered emotion, behavior, highlights, and recommendations for detailed review.",
              },
              "3.1": {
                title: "Lead Scoring",
                description:
                  "Lead scoring based on behavioral signals, emotions and content.",
              },
              "3.2": {
                title: "CRM Tag Assignment",
                description:
                  "Assign CRM tags based on detected gestures, tone, and keywords.",
              },
              "3.3": {
                title: "Persona Mapping",
                description: "Maps persona traits from visual and verbal cues.",
              },
              "3.4": {
                title: "Contact Status Updates",
                description:
                  "Updates contact status based on session behavior and events.",
              },
              "3.5": {
                title: "Follow-Up Automation Triggers",
                description:
                  "Rules and triggers for follow-up automations based on behavior.",
              },
              "4.1": {
                title: " Real-Time Detection of Buying Signals",
                description:
                  "View a timeline of signals like smiles, nods, or tone shifts that indicate buyer interest during the conversation.",
              },
              "4.3": {
                title: "Post-Call Analysis of Objections",
                description:
                  "Explore points of friction by comparing what was said with how it was said, using tone and facial mismatch detection.",
              },
              "4.4": {
                title: "Personalized Follow-Up Flows",
                description:
                  "See suggested follow-up sequences tailored to the persona, objections, and emotional profile of each contact.",
              },
              "7.1": {
                title: "Detection of Stress, Anxiety, or Defensive Behavior",
                description:
                  "Identifies signs of stress, anxiety, or defensive reactions during a session using posture, expression, vocal tone, and speech cues.",
              },
              "7.2": {
                title: "Mapping Emotional Patterns Throughout a Session",
                description:
                  "Tracks emotional intensity and type over time to reveal recurring patterns, escalation points, and moments of relief.",
              },
              "7.3": {
                title: "Long-Term Visual-Emotional Progress Tracking",
                description:
                  "Analyzes trends across multiple sessions to measure changes in emotional stability, expressiveness, and topic-related intensity.",
              },
              "7.4": {
                title: "Strategic Action Points",
                description:
                  "Generates targeted points and follow-up questions for therapists based on emotional and behavioral events recorded in a session.",
              },

              "7.5": {
                title: "Emotional Intensity Clustering Across Topics",
                description:
                  "Calculates average emotional intensity for each, highlighting areas that consistently produce strong emotional responses.",
              },
            },
          },
          sales: {
            title: "Sales Objection Analysis and Summary",
            subtitle: "Select sections to display, You can add more later",
          },
          sections: {
            deceptionProbability: "Deception Probability",
            deceptionProbabilityDesc:
              "Highlights moments for speech vs. facial/body language or lies",
            hiddenEmotions: {
              title: "Hidden Emotions",
              table: {
                type: "Type",
                timestamp: "Timestamp",
                speech: "Speech",
                facialExpression: "Facial Expression",
                bodyLanguage: "Body Language",
                note: "Note",
                highlightedWords: "Highlighted Words",
                seeSpeech: "See Speech",
                leakage: "Leakage (%)",
              },
              leakageScore: "Leakage Score",
              peak: {
                title: "Peak Mismatch Card",
                desc: "Highlights moments where verbal and nonverbal signals don't align.",
              },
            },
            hiddenEmotionsDesc:
              "Tracks emotional intensity and type over time to reveal recurring patterns, escalation points, and moments of relief.",
            stressConfidence: "Stress/Confidence Dynamics",
            stressConfidenceDesc:
              "Analyzes trends across multiple sessions to measure changes in emotional stability, expressiveness, and topic-related intensity.",
            objectionAuthenticity: "Objection Authenticity",
            objectionAuthenticityDesc:
              "Assesses the authenticity of objections by analyzing verbal and non-verbal cues across the conversation.",
          },
          objection: {
            loadError: "Error loading objection authenticity data",
            table: {
              type: "Type",
              timestamp: "Timestamp",
              speech: "Speech",
              facialExpression: "Facial Expression",
              bodyLanguage: "Body Language",
              note: "Note",
            },
          },
          stress: {
            title: "Stress / Confidence Detection Table",
            desc: "Highlights moments for speech vs. facial insecurity.",
            loadError: "Error loading stress analysis data",
            legend: { stress: "Stress", confidence: "Confidence" },
            table: {
              type: "Type",
              timestamp: "Timestamp",
              speech: "Speech",
              facialExpression: "Facial Expression",
              bodyLanguage: "Body Language",
              intensity: "Intensity",
            },
            chartTitle: "Stress / Confidence Detection",
          },
          deception: {
            loadError: "Error loading deception probability data",
            noData: "No deception events found.",
            matchTitle: "Match Occurance",
            matchDesc:
              "The speaker's words were supported by steady eye contact, nodding, upright posture, and a firm tone, creating consistency between verbal and non-verbal signals and suggesting credibility with relatively low risk.",
            mismatchTitle: "Miss-Match Occurance",
            mismatch: "mismatch",
            mismatchDesc:
              "A few moments showed mild tension, such as crossed arms, but these are more like natural gestures under conversation pressure rather than concealment, keeping the overall mismatch level relatively low.",
            table: {
              type: "Type",
              actions: "Actions",
              timestamp: "Timestamp",
              reasoning: "Reasoning",
              seeReasoning: "See Reasoning",
              speech: "Speech",
              seeSpeech: "See Speech",
              highlightedWords: "Highlighted Words",
              facialExpression: "Facial Expression",
              bodyLanguage: "Body Language",
              confidenceGauge: "Confidence Gauge",
            },
          },
          authenticity: {
            title: "Objection Authenticity",
            desc: "Highlights moments for speech objection vs. facial/body language",
            loadError: "Error loading authenticity data",
            noData: "No authenticity events found.",
            table: {
              type: "Type",
              timestamp: "Timestamp",
              speech: "Speech",
              facialExpression: "Facial Expression",
              bodyLanguage: "Body Language",
              note: "Note",
            },
          },
          conviction: {
            title: "Speech Conviction Analysis",
            desc: "Analyzes speech patterns to determine the level of conviction behind statements.",
            table: {
              type: "Type",
              conviction: "Conviction type",
              statement: "Statement type",
            },
          },
          therapy: {
            title: "Therapy & Coaching",
            subtitle: "Select sections to display, You can add more later",
            sections: {
              7.1: {
                title: "Detection of Stress, Anxiety, or Defensive Behavior",
                graph: {
                  stress: "Stress",
                  anxiety: "Anxiety",
                  defensive: "Defensive Behaviour",
                  intensity: "Intensity",
                },
              },
              7.2: {
                title: "Mapping Emotional Patterns Throughout a Session",
                subtitle:
                  "Tracks emotional intensity and type over time to reveal recurring patterns, escalation points, and moments of relief.",
              },
              7.3: {
                title: "Long-Term Emotion & Confidence Feedback",
                subtitle: "Showing emotion distribution across sessions",
                view: "View more details",
                summary: "Session summary",
              },
              7.4: {
                title: "Real-Time Avatar Reactions During Emotional Peaks",
                table: {
                  timestamp: "Timestamp",
                  trigger: "Trigger",
                  intensity: "Intensity",
                  response: "Response",
                },
              },
              7.0: {
                title: "Post-Session Prompt Suggestions",
                table: {
                  timestamp: "Timestamp",
                  emotion: "Emotion",
                  prompt: "Suggested Prompt",
                },
              },
              7.5: {
                title: "Emotional Intensity Clustering Across Topics",
                topic: "Topic",
                emotions: {
                  sad: "Sad",
                  excited: "Excited",
                  confused: "Confused",
                  disappointed: "Disappointed",
                  scared: "Scared",
                },
              },
            },
            noData: "No data found.",
          },
        },
        deception: {
          loadError: "Error loading deception probability data",
          noData: "No deception events found.",
          matchTitle: "Match Occurance",
          matchDesc:
            "The speaker's words were supported by steady eye contact, nodding, upright posture, and a firm tone, creating consistency between verbal and non-verbal signals and suggesting credibility with relatively low risk.",
          mismatchTitle: "Miss-Match Occurance",
          mismatchDesc:
            "A few moments showed mild tension, such as crossed arms, but these are more like natural gestures under conversation pressure rather than concealment, keeping the overall mismatch level relatively low.",
          table: {
            type: "Type",
            timestamp: "Timestamp",
            speech: "Speech",
            facialExpression: "Facial Expression",
            bodyLanguage: "Body Language",
            confidenceGauge: "Confidence Gauge",
          },
        },
        observation: {
          manageSections: {
            title: "Manage Content Sections",
            subtitle: "Select which sections to display on this page.",
            apply: "Apply Changes",
          },
          table: {
            timestamp: "Timestamp",
            gesture: "Gesture",
            severity: "Severity",
            tip: "Tip",
          },
          loading: "Loading observation data...",
          sections: {
            "1.1": {
              title: "Live transcription of body language & facial expressions",
              description:
                "Identifies key user concerns and suggestions from transcripts.",
              loading: "Loading body language data...",
              loadError: "Error loading body language data:",
              noData: "No body language data available for this session.",
            },
            "1.1.1": {
              title: "Body language and facial expressions Table",
              description:
                "Analyze posture, gestures, and movement patterns to infer levels of engagement, tension, or openness.",
            },
            "1.2": {
              title: "Emotional highlights and shifts",
              description:
                "Tracks emotion changes to pinpoint key engagement moments.",
            },
            "1.3": {
              title: "Object recognition to enrich context",
              description: "Highlights moments where object are detected.",
            },
            "1.4": {
              title: "Visual Summaries",
              description:
                "Creates a short, human-readable summary from signals",
            },
            "1.5": {
              title: "Screenshot Tagging",
              description:
                "Saves tagged screenshots based on emotion or behavior triggers",
            },
          },
        },
        stress: {
          title: "Stress / Confidence Detection Table",
          desc: "Highlights moments for speech vs. facial insecurity.",
          loadError: "Error loading stress analysis data",
          legend: { stress: "Stress", confidence: "Confidence" },
          table: {
            type: "Type",
            timestamp: "Timestamp",
            speech: "Speech",
            facialExpression: "Facial Expression",
            bodyLanguage: "Body Language",
            intensity: "Intensity",
          },
          chartTitle: "Stress / Confidence Detection",
        },
      },
      sidebar: {
        overview: "Overview",
        observation_and_transcription: "Observation & Transcription",
        conversation_analysis: "Conversation Analysis",
        crm_integration: "CRM Integration & Qualification",
        sales_objection_handling: "Sales & Objection Handling",
        training_and_learning: "Training & Learning",
        therapy_and_coaching: "Emotional Insights and Analysis",
        extended_truth_matrix: "Extended Truth Matrix",
      },
      overview: {
        title: "Overview",
      },
      table: {
        summary: "Summary",
        timestamp: "Timestamp",
        objectDetected: "Object Detected",
        behaviorTag: "Behavior Tag",
        loading: "Loading...",
        failedToLoadBehavior: "Failed to load behavior data",
        noBehaviorData: "No behavior data available",
        insight: "Insight",
      },
      pagination: {
        previous: "Previous",
        next: "Next",
        showing: "Showing",
        to: "to",
        of: "of",
        result: "result",
        results: "results",
        first: "First",
        last: "Last",
      },
      mobile: {
        page: "Page",
      },
      crm: {
        followup: {
          noTriggers: "No follow-up triggers yet",
          triggersDesc: "When available, automation rules will appear here.",
        },
        table: {
          headers: {
            bodyLanguage: "Body Language",
            emotionalScore: "Emotional Score",
            objectionPenalty: "Objection Penalty",
            verbalIntent: "Verbal Intent",
          },
        },
        trigger: {
          objection: "Objection",
          persona: "Persona",
        },
        automation: { trigger: "Trigger", action: "Action" },
        persona: {
          title: "Persona Analysis",
          loading: "Loading persona data...",
          traitsTitle: "Persona Traits Analysis",
          noData: "No persona data available",
          usingDefault: "Using default trait visualization",
          tone: "Tone",
          emotion: "Emotion",
          sentiment: "Sentiment",
          engagement: "Engagement",
          risk: "Risk Aversion",
        },
        leadScoring: {
          loadError: "Error loading lead scoring data",
          noDetails: "No details about this customer",
          needsReview: "Needs human review",
          moreInfo: "More information",
          noComponentScores: "No component scores yet",
          barBreakdownComing: "Bar breakdown will appear when available.",
          dialogTitle: "3.1 Emotion and Content-Based Lead Scoring",
          dialogSubtitle: "Depends on 6 additional workflows",
          whatItDoes: "What it does",
          whatItDoesDesc:
            "Shows how emotional tone, objections, and verbal cues contribute to a lead's readiness score and label",
          keyDependencies: "Key dependencies",
          dep: {
            workflow1: "Flow 1.1 - Body Language",
            workflow2: "Flow 1.2 - Emotion",
            workflow3:
              "Flow 2.1 - Summary of what was discussed + observed (Visual summaries)",
            workflow4:
              "Flow 2.2 - Detecting salient points and emotional shifts",
            workflow5: "Flow 2.3 - Extraction of needs, objections, and ideas",
            workflow6: "Flow 2.4 - Behavior-based action recommendations",
          },
        },
      },
      student: {
        viewYourInsights: "View your insights",
        viewExtendedTruthMatrix: "View Extended Truth Matrix",
        endCall: {
          title: "Your call has ended",
          subtitle:
            "Please rate the quality of the call and provide any feedback you may have",
          backToDashboard: "Back to dashboard",
          placeholder: "Tell us about your experience...",
          maxChars: "Max 500 characters.",
          submit: "Submit",
        },
        deactivated: {
          title: "Your account has been deactivated",
          subtitle: "This action was taken by your academy administrator",
          list: {
            title: "What you can do:",
            contact: "Contact your academy administrator for more information",
            appeal:
              "If you believe this is a mistake, you can appeal to your academy administrator",
          },
          button: "Contact Admin",
          login: "Go to Login",
        },
        topEmotions: {
          title: "Top Emotions",
          subtitle: "Frequency",
          last7: "Last 7 sessions",
          last14: "Last 14 sessions",
          hover: "Hover over a session to see details",
          emotions: "Emotions experienced",
          data: "Data across the last {{count}} sessions",
          noData: "No sessions found",
          chartSubtitle:
            "Here, you'll find a range of 2-5 emotions experienced during the session.",
          lastCount: "Last {{count}} sessions",
          noSessionsOption: "No sessions available",
          default: {
            happy: "Happy",
            calm: "Calm",
            confused: "Confused",
          },
        },
        weeklyEngagement: {
          title: "Your activity over the week",
          yAxisLabel: "Total number of sessions",
          chartArea: "Your sessions for this day",
        },
        topTopics: {
          frequency: "Frequency: {{count}}",
          mentions: "This topic was mentioned {{count}} times",
          date: "Date: {{value}}",
          topic: "Primary Topic: {{topic}}",
          title: "Top Topics Discussed",
          common: "Common emotion",
          sessionHeading: "Sessions this topic was mentioned",
          summary: "Summary",
          conversationAnalysis: "View Conversation Analysis for Session",
          emotionalAnalysis: "View Emotional Analysis for Session",
        },
        topChallenges: {
          title: "Top Challenges",
          mentioned: "Sessions these challenges were found",
        },
        viewSessions: "View Sessions",
        topTopicsSummary:
          "This section highlights your most discussed topics, those appearing more than once.",
        moreInfo: "Confused? Click here",
        viewSession: "View Session",
        close: "Close",
        startSession: "Start a new session",
        testAvatar: "Test Avatar",
        viewWhistleBlower: "View Extended Whistleblower",
        difficultyDeadlines: "Difficulty with deadlines",
        focusTimeManagement: "Focus: Time Management",
        highStressLevels: "High stress levels",
        focusStressManagement: "Focus: Stress Management",
        avgConfidence: "Avg Confidence",
        moreThan10Sessions: ">10 Sessions",
        avgFocus: "Avg Focus",
        distracted: "Distracted",
        milestoneBadges: "Milestone Badges",
        strongOpener: "Strong\nOpener",
        confidenceThreshold: ">70% Confidence",
        effectiveNegotiator: "Effective\nNegotiator",
        negotiationThreshold: ">70% Negotiation Skill",
        emotionalJourneyTitle: "Emotional Journey Over Sessions",
        emotionalJourneyError:
          "We couldn't load the emotional journey. Please check your connection and try again.",
        emotionalJourneySummary:
          "This chart shows how your focus or engagement has evolved across sessions.",
        topChallengesError:
          "We couldn't load top challenges and topics. Please try again.",
        weeklyEngagementError:
          "We couldn't load weekly engagement. Please try again.",
        milestonesError: "We couldn't load milestone badges. Please try again.",
        retry: "Retry",
        noDataFound: "No data found",
        focus: "Focus",
        topChallengesData: {
          title: "Top Challenges",
          subtitle: "Occurrence",
          suggestion: "Suggestion",
        },
        topTopicsData: {
          title: "Top Topics",
          subtitle: "Frequency",
        },
        milestonesSummary:
          "Badges highlight milestones earned through consistent progress and performance.",
        weeklyEngagementSummary:
          "Your weekly engagement summarizes session activity and streaks to keep you motivated.",
        weeklyStreak: "You're on a 7 day streak",
        topChallengesSummary:
          "Your most common challenges from your most recent sessions along with suggestions to help you improve and overcome them.",
        averageEmotionsTitle: "Top Emotions",
        averageEmotionsSummary:
          "These charts highlight your three most frequent emotions across sessions.",
        mismatch: {
          title: "Mismatches",
          headers: {
            deception: "Deception Probability",
            stress: "Stress / Confidence",
            authenticity: "Objection Authenticity",
            hidden: "Hidden Emotions",
          },
          select: {
            five: "Last 5 calls",
            ten: "Last 10 calls",
            all: "All calls",
            four: "Last 4 calls",
            three: "Last 3 calls",
            two: "Last 2 calls",
            one: "Last call",
          },
          footer:
            "Max Value = 50, Click on 'More Info' to see full details in the Extended Full Matrix",
        },
      },
      auth: {
        creating: "Creating account...",
        signup: "Sign up",
        starting: "Starting…",
        login: {
          title: "Neural Link Login",
          signingIn: "Signing in...",
          submit: "Sign in",
          noAccount: "Don't have an account?",
        },
        signupPage: {
          title: "Create Neural Link",
          haveAccount: "Already have an account?",
        },
        verify: {
          title: "Verify your email",
          titleVerified: "Email Verified",
          verifiedRedirecting: "Email verified. Redirecting…",
          invalidLink:
            "Invalid or expired verification link. Request a new one.",
          resent: "Verification email sent. Check your inbox.",
          resendFailed: "Failed to send verification email. Try again later.",
          sentIntro: "We sent a verification link to",
          openToActivate: "Open it to activate your account.",
          resend: "Resend email",
          refreshButton: "I've verified — Refresh",
          wrongEmailQuestion: "Wrong email?",
          createAgain: "Create again",
          signIn: "Sign in",
          verifiedDesc: "Your email is verified. You can proceed.",
          goDashboard: "Go to dashboard",
        },
        forgotPassword: {
          title: "Forgot Password?",
          sending: "Sending...",
          sent: "Password reset link has ben sent to your email",
          failed: "Couldn't send reset instructions, please try again",
        },
        redirect: {
          admin:
            "Hi there, looks like you're trying to login using a mail registered as an admin. You're currently on the site meant for students. Please use the admin dashboard to access admin features.",
          student:
            "Hi there, looks like you're trying to login using a mail registered as a student. You're currently on the site meant for admins. Please use the student portal to access student features.",
          studentButton: "Go to Student Portal",
          adminButton: "Go to Admin Dashboard",
        },
        timezone: "Timezone",
      },
      common: {
        email: "Email",
        password: "Password",
        displayName: "Display name",
        confirmPassword: "Confirm password",
        showPassword: "Show password",
        hidePassword: "Hide password",
        placeholderEmail: "you@company.com",
        insight: "Insight",
        noData: "No data available",
        loading: "Loading...",
        save: "Save",
        cancel: "Cancel",
        close: "Close",
        delete: "Delete",
        refresh: "Refresh data",
        refreshing: "Refreshing...",
        summary: "View Summary",
        filterByCategory: "Filter by Category",
        filterByEmotions: "Filter by Emotions",
        filterButtons: {
          select: "Select All",
          clear: "Clear All",
        },
      },
      account: {
        tabs: {
          account: "Account",
          security: "Security",
        },
        logout: "Log out",
        walkthrough: {
          start: "Start Dashboard Tour",
          skip: "Skip Tour",
          previous: "Previous",
          next: "Next",
          finish: "Finish Tour",
          dashboard: {
            intro: {
              title: "Welcome to your Dashboard",
              description:
                "Let's take a quick tour to help you get started with all the amazing features available to you",
            },
            header: {
              title: "Your Usage Statistics",
              description:
                "Here you can track your track trial minutes, see how much time you've used, and monitor your progress. Keep an eye on your remaining minutes!",
            },
            startCall: {
              title: "Start a New Session",
              description:
                "Tap to enter your Onioko environment. Your Silent Observer uncovers what you don't notice. Your Performance Coach challenges how you communicate.",
              extra: "1 session = sharper perception, stronger presence",
            },
            insights: {
              title: "Your Insights",
              description:
                "View your deep insights, this is where the illusion ends.",
              extra:
                "Your Whistle-blower and Extended Truth Matrix reveal the emotional breaks, strengths, and patterns behind your performance. All decoded through your Silent Oculus",
            },
            emotionalJourney: {
              title: "Emotional Journey",
              description:
                "Track your emotional patterns during conversations. This chart shows how your emotions evolve over time, helping you understand your communication style better",
            },
            studentCard: {
              title: "Your Growth Level",
              description:
                "Monitor your growth level based on your sessions. Start new sessions to improve your skills and reach higher levels",
            },
            milestoneBadges: {
              title: "Milestone Badges",
              description:
                "Earn badges as you reach important milestones in your learning journey. These badges recognize your progress and achievements",
            },
            coreSkills: {
              title: "Mismatch Analysis",
              description:
                "Quickly access key mismatch analysis to identify areas for improvement in your communication",
            },
            weeklyEngagement: {
              title: "Weekly Engagement",
              description:
                "Keep track of your weekly activity and stay motivated to maintain a consistent learning routine",
            },
            progressEngagement: {
              title: "Top topics & Challenges",
              description:
                "Discover the most discussed topics and challenges from your recent sessions, along with suggestions to help you improve",
            },
            end: {
              title: "You're all set!",
              description:
                "You can restart this tour anytime by clicking the help button in the top navigation. Happy learning!",
            },
          },
        },
        dialogTitle: "Account",
        firstName: {
          label: "First name",
          placeholder: "Your name",
        },
        timezone: {
          label: "Timezone",
          placeholder: "Select your timezone",
          description: "Your current timezone is ",
          search: "Search for your timezone...",
        },
        email: {
          label: "Email",
          placeholder: "john@example.com",
        },
        profilePicture: {
          title: "Profile picture",
          maxSize: "Max 5MB",
          acceptedTypes: "Accepted types: JPG, PNG, JPEG.",
          uploading: "Uploading...",
          uploadProgress: "{{progress}}%",
          uploadSuccess: "Profile picture updated",
          uploadFailed: "Failed to upload image",
          unsupportedTypeTitle: "Unsupported file type",
          unsupportedTypeDesc: "Please upload a JPG or PNG image.",
          fileTooLargeTitle: "File too large",
          fileTooLargeDesc: "The maximum size allowed is 5MB.",
        },
        save: {
          saving: "Saving...",
          uploading: "Uploading {{progress}}%...",
          saveChanges: "Save changes",
          accountUpdated: "Account updated",
          saveFailed: "Could not save changes",
        },
        security: {
          title: "Security",
          prevPasswordLabel: "Enter your previous password",
          newPasswordLabel: "Enter your new password",
          confirmPasswordLabel: "Confirm your new password",
          showPassword: "Show password",
          hidePassword: "Hide password",
          passwordsMismatch: "Passwords do not match.",
          enterPrevPasswordToast: "Enter your previous password",
          fillNewConfirmToast: "Fill in the new password and confirmation",
          mismatchToast: "The new password and confirmation do not match",
          noEmailToast: "No email associated with the account",
          resetEmailSent: "Reset email sent",
          resetEmailDesc: "Check your inbox to confirm the change.",
          resetFailed: "Failed to send email",
          confirmButton: "Confirm password change",
        },
      },
      card: {
        title: "Growth Level",
        session: "Start new session",
      },
      call: {
        meetingFailed: "Meeting Failed to Load",
        goHome: "Go Home",
        retry: "Retry",
        ended: "Your call has ended, your session is being processed",
        goXTM: "Go to Extended Truth Matrix",
        leaveConfirm:
          "You have an active meeting. Are you sure you want to leave? The meeting will end.",
        endErrorTitle: "Error ending conversation",
        endErrorDesc:
          "There was an issue ending the conversation. Please try again.",
        joiningAs: "Joining as {{name}}",
        extendedAvatarAwaits: "ADRI'S EXTENDED AVATAR AWAITS",
        readyToJoin: "Ready to join?",
        joinNow: "Join Now",
        changeLayout: "Change layout",
        layout: {
          spotlight: "Spotlight",
          sideBySide: "Side by side",
          grid: "Grid",
        },
        linkCopiedTitle: "Link Copied!",
        linkCopiedDesc:
          "The conversation link has been copied to your clipboard.",
        failedToLoadDesc:
          "Failed to load the conversation. Please check the link and try again.",
      },
      persona: {
        title: "Persona",
        description:
          "These personas influence the generated insights. Choose the one that best matches your context.",
        options: {
          coach: "Coach",
          salesPerson: "Salesperson",
          ceo: "CEO",
          speaker: "Speaker",
        },
      },
    },
  },
  es: {
    translation: {
      crm: {
        followup: {
          noTriggers: "Aún no hay desencadenantes de seguimiento",
          triggersDesc:
            "Cuando estén disponibles, las reglas de automatización aparecerán aquí.",
        },
        table: {
          headers: {
            bodyLanguage: "Lenguaje corporal",
            emotionalScore: "Puntuación emocional",
            objectionPenalty: "Penalización por objeción",
            verbalIntent: "Intención verbal",
          },
        },

        trigger: {
          objection: "Objeción",
          persona: "Persona",
        },
        automation: { trigger: "Desencadenante", action: "Acción" },
        persona: {
          title: "Análisis de persona",
          loading: "Cargando datos de la persona...",
          traitsTitle: "Análisis de rasgos de la persona",
          noData: "No hay datos de persona disponibles",
          usingDefault: "Usando visualización de rasgos por defecto",
          tone: "Tono",
          emotion: "Emoción",
          sentiment: "Sentimiento",
          engagement: "Compromiso",
          risk: "Aversion al riesgo",
        },
        leadScoring: {
          loadError: "Error al cargar datos de puntuación de leads",
          noDetails: "No hay detalles sobre este cliente",
          needsReview: "Requiere revisión humana",
          moreInfo: "Más información",
          noComponentScores: "Aún no hay puntuaciones de componentes",
          barBreakdownComing:
            "El desglose de barras aparecerá cuando esté disponible.",
          dialogTitle: "3.1 Puntuación de leads basada en emoción y contenido",
          dialogSubtitle: "Depende de 6 flujos de trabajo adicionales",
          whatItDoes: "Qué hace",
          whatItDoesDesc:
            "Muestra cómo el tono emocional, las objeciones y las señales verbales contribuyen a la puntuación y etiqueta de preparación de un lead",
          keyDependencies: "Dependencias clave",
          dep: {
            workflow1: "Flujo 1.1 - Lenguaje corporal",
            workflow2: "Flujo 1.2 - Emoción",
            workflow3:
              "Flujo 2.1 - Resumen de lo discutido y observado (resúmenes visuales)",
            workflow4:
              "Flujo 2.2 - Detección de puntos relevantes y cambios emocionales",
            workflow5:
              "Flujo 2.3 - Extracción de necesidades, objeciones e ideas",
            workflow6:
              "Flujo 2.4 - Recomendaciones de acciones basadas en comportamiento",
          },
        },
      },
      exploreTab: {
        title: "Explorar",
        assistant: "Habla con Loki",
        feedback: {
          title: "Exprésate con sinceridad",
          tabs: {
            survey: {
              title: "Encuesta",
              items: {
                rating: "¿Cómo calificarías tu experiencia?",
                desc: "Cuéntanos más (opcional)",
                sending: "Enviando...",
                send: "Enviar comentarios",
              },
            },
            featureRequest: {
              title: "Solicitud de Función",
              items: {
                title: "¿Tienes una idea?",
                desc: "Revisa si ya ha sido solicitada antes de enviarla.",
                featureTitle: "Título de la función",
                featureDesc: "Descripción de la función",
                cta: "Enviar solicitud",
                top5: "Ver las 5 principales",
                all: "Ver todas las solicitudes",
              },
            },
            changelog: { title: "Registro de cambios" },
          },
        },
      },

      overview: {
        title: "Resumen",
      },
      avatar: {
        heading: "Selecciona un avatar",
        experimental: "No silencioso",
        testSilentObserver: "Activar observador silencioso",
        newHeading: "Inicia tu Silent Oculus",
        testAdriAvatar: "Probar avatar de Adri",
        testSalesAvatar: "Probar avatar de Ventas",
        oculus: {
          testSilentObserver: "Activar observador de eventos",
          startPerformanceCoach: "Activar entrenador de rendimiento",
        },
        userStats: {
          heading: "Aquí están tus estadísticas de Onioko",
          items: {
            used: {
              label: "Usados",
              value: "0",
              unit: "minutos",
            },
            remaining: {
              label: "Restantes",
              value: "0",
              unit: "minutos",
            },
            progress: {
              label: "Progreso",
              value: "0",
              unit: "%",
              complete: "completo",
            },
          },
          trial: {
            progress: "Progreso de la prueba",
            minutesInfo: "{{used}} / {{total}} minutos",
          },
          remaining: {
            title:
              "Te quedan {{minutes}} minutos para explorar todas las funciones.",
          },
          expired: {
            title:
              "Has usado {{used}}/{{total}} minutos. Tu prueba gratuita de Onioko ha terminado.",
          },
        },

        silentDialog: {
          title: "Silent Oculus",
          description:
            "Estás a punto de usarme. Habla con naturalidad; no verás retroalimentación visual de mí durante la llamada, pero utilizo tu audio para evaluar tu desempeño después de que termines la llamada. Ten paciencia un momento después de eso y tus datos, perspectivas y detalles aparecerán en tu panel personal. Empecemos. Nos vemos.",

          timerTitle: "Comienza en",
          confirmButton: "Iniciar llamada ahora",
        },
      },
      studentCard: {
        sessionSingular: "Sesión",
        sessionPlural: "Sesiones",
        completed: "completado",
        beginner: "Principiante",
        advanced: "Avanzado",
        pro: "Pro",
      },
      app: {
        brand: "ONIOKO",
        login: "Iniciar sesión",
        signup: "Registrarse",
        signout: "Cerrar sesión",
        goToDashboard: "Ir al panel",
      },
      expressions: {
        facial: {
          neutral:
            "No se detectó una emoción fuerte; el rostro está calmado y relajado.",
          smiling:
            "Las comisuras de los labios están levantadas, señalando amabilidad, felicidad o acuerdo.",
          frowning:
            "Las comisuras de los labios están hacia abajo, sugiriendo tristeza, desagrado o desaprobación.",
          raisedEyebrows:
            "Cejas levantadas, indicando sorpresa, curiosidad o atención.",
          furrowedBrow:
            "Cejas fruncidas, a menudo mostrando preocupación, confusión o concentración.",
          surprised:
            "Ojos muy abiertos, cejas levantadas y boca abierta, reflejando sorpresa o asombro.",
          confused:
            "Expresión de duda o incertidumbre, posiblemente con la cabeza inclinada o el ceño fruncido.",
          disgusted:
            "Nariz arrugada o labio curvado, mostrando aversión o desagrado.",
          eyeContact:
            "Mirada directa hacia la otra persona, señalando interés o confianza.",
          lookingAway:
            "La mirada se desvía, lo que puede indicar distracción, incomodidad o reflexión.",
          blinking:
            "Parpadeo rápido o frecuente, a veces señal de estrés, fatiga o nerviosismo.",
        },
        body: {
          relaxed:
            "El cuerpo se muestra relajado, señalando comodidad y apertura.",
          tense:
            "Los músculos están tensos o rígidos, reflejando estrés o incomodidad.",
          leaningForward:
            "El cuerpo se inclina hacia adelante, sugiriendo interés, participación o acuerdo.",
          leaningBack:
            "El cuerpo se inclina hacia atrás, posiblemente indicando desinterés, defensa o relajación.",
          crossedArms:
            "Brazos cruzados sobre el pecho, a menudo señal de defensa, resistencia o autoprotección.",
          openPosture:
            "Brazos y cuerpo abiertos y expansivos, señalando confianza y receptividad.",
          restless:
            "Movimiento constante, indicando impaciencia, aburrimiento o energía nerviosa.",
          fidgeting:
            "Pequeños movimientos repetitivos, como golpear o ajustar objetos, a menudo por ansiedad.",
          nodding:
            "Cabeza moviéndose hacia arriba y abajo, normalmente señal de acuerdo, ánimo o atención.",
          shakingHead:
            "Cabeza moviéndose de lado a lado, indicando desacuerdo, desaprobación o incredulidad.",
          neutral:
            "Sin movimiento o gesto distintivo; el cuerpo está en una posición de descanso natural.",
        },
      },

      home: {
        pageTitle: "Resumen",
        breadcrumb: "Resumen",
        sections: {
          observation: {
            title: "Observación y Transcripción",
            subtitle: "CAPTURA Y ESTRUCTURA DATOS VISUALES",
            workflows: {
              t1: "Transcripción en vivo del lenguaje corporal y expresiones faciales",
              t2: "Detección de emociones mapeada a la línea de tiempo de la conversación",
              t3: "Reconocimiento de objetos para enriquecer el contexto",
              t4: "Resúmenes visuales",
              t5: "Etiquetado de retroalimentación basado en capturas de pantalla",
            },
          },
          conversation: {
            title: "Análisis y Resumen de Conversación",
            subtitle: "INSIGHTS POST SESIÓN Y ENTENDIMIENTO ESTRUCTURADO",
            workflows: {
              t1: "Reproducción automática de tu llamada Onioko",
              t2: "Detección de momentos y cambios emocionales",
              t3: "Fortalezas, brechas y recomendaciones",
              t4: "Recomendaciones de asesoramiento basadas en el comportamiento",
              t5: "Protocolo PRO Extended con anotaciones visuales y emocionales",
            },
          },
          crm: {
            title: "Integración y Calificación CRM",
            subtitle: "ENVÍA DATOS DE USUARIO AL CRM PARA SEGUIMIENTO",
            workflows: {
              t1: "Calificación de leads basada en emociones y contenido",
              t2: "Asignación de etiquetas CRM basada en gestos, tono o palabras clave",
              t3: "Mapeo de persona a través de señales visuales y verbales",
              t4: "Actualización de estado de contacto según comportamiento de sesión",
              t5: "Disparadores para automatizaciones de seguimiento basadas en comportamiento",
            },
          },
          sales: {
            title: "Ventas y Manejo de Objeciones",
            subtitle: "IMPULSA LA CONVERSIÓN CON INTELIGENCIA EMOCIONAL",
            workflows: {
              t1: "Detección en tiempo real de señales de compra",
              t2: "Análisis post-llamada de objeciones",
              t3: "Flujos de seguimiento personalizados",
              t4: "Manejo de objeciones con avatar en vivo",
            },
          },
          training: {
            title: "Entornos de Formación y Aprendizaje",
            subtitle:
              "RETROALIMENTACIÓN Y ADAPTACIÓN PARA MEJORES RESULTADOS DE APRENDIZAJE.",
            workflows: {
              t1: "Registro de lenguaje corporal",
              t2: "Detección de tono/emoción",
              t3: "Extracción de frases (para análisis de tono/elección de palabras)",
              t4: "Adaptación de avatar en tiempo real",
            },
          },
        },
        viewButton: "Ver",
      },
      landing: {
        hero: {
          badge: "Inteligencia Extendida para Extender tu Forma de Ser",
          title: "Dominio sobre tu activo más crítico: La Verdad No Vista",
          subtitle:
            "Cada conversación de alto impacto se decide por el Desajuste. Este fallo oculto en la comunicación te cuesta transformación, credibilidad e impacto.",
          highlights: [
            "No se requiere tarjeta de crédito",
            "Prueba gratuita de 14 días",
            "Cancela en cualquier momento",
          ],
          ctas: {
            primary: {
              label: "Comienza tu prueba de Silent Oculus",
            },
            secondary: {
              label: "Ver recorrido del producto",
            },
          },
        },
        primaryFeatures: {
          title:
            "El Punto Ciego Humano: Por qué tu experiencia no es suficiente",
          subtitle:
            "Eres un líder, un especialista o un coach de alto rendimiento. Tu conocimiento es excepcional. Sin embargo, en momentos críticos diagnósticos, negociaciones o presentaciones a clientes estás luchando a ciegas. El Desajuste es la fuente de todo riesgo humano.",
          table: {
            heading: "El costo de la comunicación incontrolada",
            subtitle:
              "Los riesgos ocultos que diferentes profesionales aceptan en conversaciones de alto impacto",
            columns: [
              "El costo de la comunicación incontrolada",
              "El riesgo oculto que aceptas",
            ],
            rows: [
              {
                label: "Para Terapeutas/Coaches",
                description:
                  "Malinterpretar la disposición de un cliente, frenar su avance o no detectar su resistencia no verbal.",
              },
              {
                label: "Para Abogados/Médicos",
                description:
                  "No captar señales críticas inducidas por el estrés durante un testimonio o entrevista de admisión, introduciendo responsabilidad o errores de diagnóstico.",
              },
              {
                label: "Para Líderes/Oradores",
                description:
                  "Pierdes autoridad porque tu cuerpo muestra miedo mientras tu voz afirma convicción, destruyendo la confianza del equipo o la conexión con la audiencia.",
              },
            ],
          },
        },
        howItWorks: {
          title:
            "Onioko: La próxima evolución de la percepción. Más allá de las palabras",
          subtitle:
            "No construimos herramientas que automaticen. Construimos sistemas que amplían la percepción humana. Onioko es el Silent Oculus: observa y analiza las tres dimensiones de la comunicación humana en tiempo real, entregando la Extended Truth Matrix.",
          steps: [
            {
              title: "El rostro subconsciente (microexpresiones)",
              description:
                "Leemos movimientos musculares sutiles para detectar emociones genuinas o suprimidas. Esto asegura que nunca vuelvas a malinterpretar a un paciente, miembro del jurado o cliente.",
            },
            {
              title: "El cuerpo no verbal (congruencia y tensión)",
              description:
                "Rastreámos los cambios posturales, la acumulación de tensión y el lenguaje corporal, comparándolos con tus palabras. Este es el indicador de Desajuste.",
            },
            {
              title: "El guion sincronizado (el código verbal)",
              description:
                "Analizamos tu lenguaje, palabras detonantes, repeticiones, junto con tus datos no verbales. Exponemos dónde tu propio vocabulario compromete tu poder.",
            },
          ],
        },
        valueTwo: {
          title:
            "Inteligencia accionable: Transformar los conocimientos en un impacto imparable",
          subtitle:
            "Onioko entrega Micro-Tareas precisas: pasos inmediatos y prácticos diseñados para cerrar tu Desajuste específico y elevar tu congruencia. Esto no es adivinanza. Es la aplicación de la psicología del comportamiento y la ciencia de datos a tus habilidades más críticas.",
          table: {
            heading: "El costo de la comunicación incontrolada",
            subtitle:
              "Los riesgos ocultos que diferentes profesionales aceptan en conversaciones de alto impacto",
            columns: [
              "Tus Micro-Tareas de Onioko entregan:",
              "El valor transformacional",
            ],
            rows: [
              {
                title: "Intervenciones precisas",
                description:
                  "Un coach sabe exactamente cuándo interrumpir a un cliente para alcanzar el bloqueo emocional, lo que lleva a avances más rápidos.",
              },
              {
                title: "Control ético",
                description:
                  "Un líder comprende sus propias señales defensivas, permitiéndole liderar con claridad auténtica y detener la erosión accidental de la confianza.",
              },
              {
                title: "Dominio retórico",
                description:
                  "Un abogado u orador domina las micropausas y el control corporal para aumentar su poder persuasivo y credibilidad.",
              },
            ],
          },
        },
        finalAppeal: {
          title: "Esto no es una mejora. Es una evolución.",
          body: [
            "Estás en una profesión donde cada palabra cuenta. En un mundo lleno de filtros y comunicación automatizada, <strong>lo auténtico se convierte en el activo más valioso.</strong>",
            "Onioko no solo te muestra cómo hablar mejor. Te muestra cómo <em>ser percibido como verdadero</em>. Una vez que ves tus Desajustes, no puedes dejar de verlos y ya no puedes tolerarlos.",
            "Esta es la infraestructura para profesionales que toman en serio la eliminación del riesgo humano y el logro del dominio comunicativo.",
          ],
          cta: "OBTÉN TU ACCESO A SILENT OCULUS AHORA.",
        },
        metrics: {
          title: "Probado a escala, listo para tu próxima charla",
          subtitle:
            "Equipos e individuos confían en nosotros para ofrecer coaching de video confiable y preparado para empresas.",
          items: [
            { label: "tiempo activo de coaching", value: "99.9%" },
            { label: "videos analizados", value: "1M+" },
            { label: "equipos entrenados", value: "500+" },
            { label: "habilidades rastreadas", value: "150+" },
          ],
        },
        testimonials: {
          title: "Lo que dicen los oradores y equipos",
          subtitle:
            "Únete a miles que mejoran entrevistas, reuniones y presentaciones con coaching impulsado por IA.",
          items: [
            {
              quote:
                "Subí una llamada de ventas y recibí retroalimentación instantánea sobre el ritmo, el tiempo de habla y las muletillas. La tasa de éxito de mi equipo mejoró en pocas semanas.",
              author: "Sarah Johnson",
              role: "Jefa de Ventas • TechCorp",
            },
            {
              quote:
                "Para la preparación de entrevistas, el coach de IA mostró consejos específicos y prácticos. Es como tener un entrenador personal de oratoria disponible al instante.",
              author: "Michael Chen",
              role: "Candidato Graduado • CloudStream University",
            },
            {
              quote:
                "La función beta de lenguaje corporal es un cambio total. Los gráficos de contacto visual y sentimiento ayudaron a nuestros líderes a presentar con confianza.",
              author: "Priya Patel",
              role: "VP de Personas • Horizon Labs",
            },
            {
              quote:
                "Seguro, confiable y ridículamente rápido. Analizamos cada sesión de coaching sin agregar pasos adicionales al flujo de trabajo.",
              author: "Luis Romero",
              role: "Líder de Operaciones • NovaVoice",
            },
          ],
        },
        pricing: {
          title: "Planes flexibles para cada necesidad y presupuesto",
          subtitle:
            "Elige el plan que se ajuste a tus requerimientos y escala con confianza.",
          highlightTag: "Más popular",
          plans: [
            {
              name: "Starter",
              price: "Gratis",
              description:
                "Perfecto para probar el coaching en video con algunas charlas",
              features: [
                "10 minutos/mes",
                "Perspectivas básicas (ritmo, muletillas)",
                "Soporte por correo electrónico",
                "1 usuario",
                "Procesamiento estándar",
              ],
              cta: "Comenzar",
            },
            {
              name: "Pro Plan",
              price: "$1,200",
              cadence: "/mes",
              description: "Para equipos que entrenan a gran escala",
              features: [
                "5,000 minutos/mes",
                "Análisis avanzados (proporción de habla, sentimiento)",
                "Soporte prioritario",
                "Acceso multiusuario",
                "Procesamiento rápido",
                "Integraciones y exportaciones",
                "Acceso API",
              ],
              cta: "Comenzar",
            },
            {
              name: "Enterprise",
              price: "$3,600",
              cadence: "/mes",
              description:
                "Para grandes organizaciones con requisitos de cumplimiento estrictos",
              features: [
                "Minutos ilimitados",
                "Analíticas empresariales y SSO",
                "Soporte dedicado 24/7",
                "Usuarios ilimitados",
                "Procesamiento ultrarrápido",
                "Integraciones personalizadas",
                "Onboarding premium",
                "Garantía SLA",
              ],
              cta: "Hablar con Ventas",
            },
          ],
        },
        faq: {
          title: "Tus preguntas respondidas",
          subtitle:
            "Preguntas comunes sobre nuestra plataforma, precios y soporte.",
          items: [
            {
              question: "¿Cómo funciona la prueba gratuita?",
              answer:
                "Regístrate en minutos y analiza hasta 60 minutos de video con acceso completo a las perspectivas. No se requiere tarjeta de crédito.",
            },
            {
              question: "¿Qué formatos de video admiten?",
              answer:
                "MP4, WebM y MOV están totalmente soportados. También ofrecemos un grabador integrado para subir desde el navegador.",
            },
            {
              question: "¿Qué tan segura está mi información?",
              answer:
                "Las grabaciones se cifran en tránsito y en reposo, cumplen con controles SOC 2 Tipo II y pueden ejecutarse en entornos dedicados para mayor cumplimiento.",
            },
            {
              question: "¿Puedo actualizar o degradar mi plan?",
              answer:
                "Sí. Los planes se pueden ajustar en cualquier momento y el uso se prorratea automáticamente durante el ciclo de facturación.",
            },
            {
              question: "¿Qué tipo de soporte ofrecen?",
              answer:
                "El plan Starter incluye soporte por correo. Los planes Pro y Enterprise desbloquean canales prioritarios, incorporación dedicada y cobertura 24/7.",
            },
          ],
        },
        footer: {
          brand: "Onioko",
          tagline:
            "Transforma el audio en perspectivas accionables con procesamiento de IA de nivel empresarial. Diseñado para confiabilidad, seguridad y velocidad.",
          cta: "Comenzar",
          columns: [
            {
              heading: "Producto",
              links: ["Características", "Precios", "API", "Documentación"],
            },
            {
              heading: "Compañía",
              links: ["Acerca de", "Blog", "Carreras", "Contacto"],
            },
            {
              heading: "Recursos",
              links: ["Comunidad", "Centro de ayuda", "Estado", "Seguridad"],
            },
            {
              heading: "Legal",
              links: ["Privacidad", "Términos", "Cookies"],
            },
          ],
          legal: {
            privacy: "Privacidad",
            terms: "Términos",
            cookies: "Cookies",
          },
          copyright: "© {{year}} Onioko. Todos los derechos reservados.",
        },
      },
      header: {
        welcome: "BIENVENIDO {{name}}",
        ahi: "Índice de salud de la academia: {{val}}%",
      },
      sidebar: {
        overview: "Resumen",
        observation_and_transcription: "Observación y Transcripción",
        conversation_analysis: "Análisis de Conversación",
        crm_integration: "Integración de CRM y Calificación",
        sales_objection_handling: "Ventas y Manejo de Objeciones",
        training_and_learning: "Formación y Aprendizaje",
        therapy_and_coaching: "Perspectivas y análisis emocional",
        extended_truth_matrix: "Extended Truth Matrix",
      },
      xtm: {
        title: "Extended Truth Matrix",
        flagsTitle: "Banderas de Verdad Extendida",
        flagsDescription: "% de coincidencias y discrepancias entre sesiones",
        flagsNote:
          "Este gráfico muestra la distribución de coincidencias frente a discrepancias en las sesiones analizadas.",
        matches: "Coincidencias",
        mismatches: "Discrepancias",
        date: "Fecha",
        clearDates: "Borrar fechas",
        filter: "Filtro",
        filters: "Filtros",
        clearAll: "Borrar todo",
        status: "Estado",
        duration: "Duración",
        time: "Hora",
        statusOptions: {
          all: "Todos",
          completed: "Completado",
          inProgress: "En progreso",
        },
        durationOptions: {
          all: "Todos",
          lt1: "< 1 min",
          m1_5: "1-5 min",
          m5_15: "5-15 min",
          gt15: "> 15 min",
        },
        searchPlaceholder: "Buscar conversaciones...",
        applyFilters: "Aplicar filtros",
        viewExtendedMatrix: "Ver Matriz de Verdad Extendida",
        errorLoading: "Error al cargar sesiones",
        sessionLabel: "Sesión",
        selectSections:
          "Seleccione secciones para mostrar. Puede agregar más después",
        viewSelected: "Ver secciones seleccionadas({{count}})",
        sales: {
          title: "Ventas y Manejo de Objeciones",
          subtitle:
            "Seleccione secciones para mostrar. Puede agregar más después",
        },
        selection: {
          title: "Análisis y Resumen de Conversación",
          subtitle:
            "Selecciona las secciones a mostrar, puedes agregar más después",
          confirmLabel: "Ver Secciones Seleccionadas ({{count}})",
          sections: {
            "1.1": {
              title: "Interpretación del Lenguaje Corporal",
              description:
                "Analiza la postura, los gestos y los patrones de movimiento para inferir niveles de compromiso, tensión o apertura.",
            },
            "1.0": {
              title: "Tabla de Lenguaje Corporal y Expresiones Faciales",
              description:
                "Rastrea la intensidad emocional y los cambios a lo largo del tiempo, señalando momentos clave como picos de estrés o cambios de estado de ánimo.",
            },
            "1.2": {
              title: "Reconocimiento de Emociones",
              description:
                "Detecta estados emocionales a partir de expresiones faciales como felicidad, frustración o confusión a lo largo del tiempo.",
            },
            "1.3": {
              title: "Conciencia de Objetos y Entorno",
              description:
                "Identifica objetos clave, herramientas o elementos del entorno presentes o utilizados durante la sesión.",
            },
            "1.4": {
              title: "Resúmenes Visuales",
              description:
                "Crea un resumen breve y legible del comportamiento no verbal del usuario utilizando señales de emoción, postura y objetos de la sesión.",
            },
            "1.5": {
              title:
                "Etiquetado de Retroalimentación Basado en Capturas de Pantalla",
              description:
                "Guarda capturas de pantalla etiquetadas de momentos emocionales o conductuales clave para una revisión o análisis rápido.",
            },
            "2.2": {
              title: "Detección de Destacados y Cambios Emocionales",
              description:
                "Rastrea la intensidad emocional y sus variaciones a lo largo del tiempo, marcando momentos clave como picos de estrés o cambios de ánimo.",
            },
            "2.3": {
              title: "Fortalezas, brechas y recomendaciones",
              description:
                "Analiza el comportamiento comunicativo relevante para el rendimiento con referencia a momentos concretos de la llamada.",
            },

            "2.4": {
              title: "Recomendaciones de Acción Basadas en Comportamiento",
              description:
                "Utiliza señales conductuales y emocionales para generar sugerencias accionables, ayudando a guiar los próximos pasos o respuestas.",
            },
            "2.5": {
              title: "Protocolo Generado Automáticamente con Anotaciones",
              description:
                "Crea un registro estructurado de la sesión con capas de emoción, comportamiento, destacados y recomendaciones para una revisión detallada.",
            },
            "3.1": {
              title: "Puntuación de Leads",
              description:
                "Calificación de leads basada en señales conductuales, emociones y contenido.",
            },
            "3.2": {
              title: "Asignación de Etiquetas CRM",
              description:
                "Asigna etiquetas de CRM basadas en gestos, tono y palabras clave detectadas.",
            },
            "3.3": {
              title: "Mapeo de Personas",
              description:
                "Mapea rasgos de personas a partir de señales visuales y verbales.",
            },
            "3.4": {
              title: "Actualización del Estado de Contactos",
              description:
                "Actualiza el estado de los contactos en función del comportamiento y los eventos de la sesión.",
            },
            "3.5": {
              title: "Disparadores de Automatización de Seguimiento",
              description:
                "Reglas y disparadores para automatizaciones de seguimiento basados en el comportamiento.",
            },
            "4.1": {
              title: "Detección en Tiempo Real de Señales de Compra",
              description:
                "Muestra una línea de tiempo de señales como sonrisas, asentimientos o cambios de tono que indican interés de compra durante la conversación.",
            },
            "4.3": {
              title: "Análisis de Objeciones Post-Llamada",
              description:
                "Explora puntos de fricción comparando lo que se dijo con cómo se dijo, utilizando la detección de desajustes entre tono y expresiones faciales.",
            },
            "4.4": {
              title: "Flujos de Seguimiento Personalizados",
              description:
                "Muestra secuencias de seguimiento sugeridas, adaptadas a la persona, objeciones y perfil emocional de cada contacto.",
            },
            "7.1": {
              title: "Detección de Estrés, Ansiedad o Conducta Defensiva",
              description:
                "Identifica signos de estrés, ansiedad o reacciones defensivas durante una sesión mediante postura, expresión, tono de voz y pistas del habla.",
            },
            "7.2": {
              title: "Mapeo de Patrones Emocionales Durante la Sesión",
              description:
                "Rastrea la intensidad y el tipo de emociones a lo largo del tiempo para revelar patrones recurrentes, puntos de escalada y momentos de alivio.",
            },
            "7.3": {
              title: "Seguimiento Visual-Emocional a Largo Plazo",
              description:
                "Analiza tendencias en múltiples sesiones para medir cambios en la estabilidad emocional, la expresividad y la intensidad relacionada con los temas.",
            },
            "7.4": {
              title: "Selección de Indicaciones Post-Sesión para Terapeutas",
              description:
                "Genera indicaciones específicas y preguntas de seguimiento para terapeutas, basadas en eventos emocionales y conductuales registrados en la sesión.",
            },
            "7.5": {
              title: "Agrupación de Intensidad Emocional en Distintos Temas",
              description:
                "Calcula la intensidad emocional promedio de cada tema, destacando aquellos que generan respuestas emocionales fuertes de manera recurrente.",
            },
          },
        },

        sections: {
          deceptionProbability: "Probabilidad de Engaño",
          deceptionProbabilityDesc:
            "Resalta momentos en los que el habla difiere del lenguaje facial o corporal, o posibles mentiras",

          hiddenEmotions: {
            title: "Emociones Ocultas",
            table: {
              type: "Tipo",
              timestamp: "Marca de tiempo",
              speech: "Discurso",
              facialExpression: "Expresión Facial",
              bodyLanguage: "Lenguaje Corporal",
              note: "Observación",
              highlightedWords: "Palabras Destacadas",
              seeSpeech: "Ver Discurso",
              leakage: "Fuga (%)",
            },
            leakageScore: "Puntuación de Fuga",
            peak: {
              title: "Tarjeta de Incompatibilidad de Pico",
              desc: "Destaca momentos en los que las señales verbales y no verbales no se alinean.",
            },
          },
          hiddenEmotionsDesc:
            "Rastrea la intensidad y el tipo de emoción a lo largo del tiempo para revelar patrones recurrentes, puntos de escalada y momentos de alivio.",
          stressConfidence: "Dinámicas de Estrés/Confianza",
          stressConfidenceDesc:
            "Analiza tendencias a través de múltiples sesiones para medir cambios en la estabilidad emocional, la expresividad y la intensidad relacionada con los temas.",
          objectionAuthenticity: "Autenticidad de Objeciones",
          objectionAuthenticityDesc:
            "Evalúa la autenticidad de objeciones analizando pistas verbales y no verbales a lo largo de la conversación.",
        },

        training: {
          title: "Formación y Aprendizaje",
          selectSections:
            "Seleccione secciones para mostrar. Puede agregar más después",
          selection: {
            confirmLabel: "Ver secciones seleccionadas({{count}})",
            sections: {
              "8.1": {
                title: "Detección en tiempo real de señales de compra",
                description:
                  "Detecta señales verbales y no verbales sutiles que suelen acompañar la intención de compra para que pueda actuar en el momento.",
              },
              "8.2": {
                title: "Amplificación de señales positivas",
                description:
                  "Resalta y amplifica señales de compromiso positivo para ayudar a identificar cuando el rapport es más fuerte.",
              },
              "8.3": {
                title: "Técnicas para suavizar objeciones",
                description:
                  "Frases prácticas y ajustes de comportamiento para reducir la resistencia y avanzar las conversaciones.",
              },
              "8.4": {
                title: "Cierres y prompts de prueba",
                description:
                  "Sugerencias de prompts y señales de tiempo para ayudar a guiar un cierre natural o compromiso.",
              },
              "8.5": {
                title: "Calibración emocional enfocada en ventas",
                description:
                  "Recomendaciones para ajustar la tonalidad y el ritmo para coincidir con los estados emocionales del comprador y mejorar los resultados.",
              },
            },
          },
        },
        objection: {
          loadError: "Error al cargar la autenticidad de objeciones",
          table: {
            type: "Tipo",
            timestamp: "Marca de tiempo",
            speech: "Discurso",
            facialExpression: "Expresión facial",
            bodyLanguage: "Lenguaje corporal",
            note: "Nota",
          },
        },

        stress: {
          title: "Tabla de detección de estrés/confianza",
          desc: "Momentos destacados de inseguridad al hablar vs. inseguridad facial",
          loadError: "Error al cargar el análisis de estrés",
          legend: { stress: "Estrés", confidence: "Confianza" },
          table: {
            type: "Tipo",
            timestamp: "Marca de tiempo",
            speech: "Discurso",
            facialExpression: "Expresión facial",
            bodyLanguage: "Lenguaje corporal",
            intensity: "Intensidad",
          },
          chartTitle: "Detección de Estrés/Confianza",
        },
        deception: {
          loadError: "Error al cargar los datos de probabilidad de engaño",
          noData: "No se encontraron eventos de engaño.",
          matchTitle: "Ocurrencia de coincidencia",
          highlightedWords: "Palabras Destacadas",
          matchDesc:
            "Las palabras del hablante estaban respaldadas por contacto visual constante, asentir, postura erguida y un tono firme, creando coherencia entre señales verbales y no verbales y sugiriendo credibilidad con un riesgo relativamente bajo.",
          mismatchTitle: "Ocurrencia de discrepancia",
          mismatchDesc:
            "Algunos momentos mostraron tensión leve, como brazos cruzados, pero son más gestos naturales bajo la presión de la conversación que ocultamiento, manteniendo el nivel general de discrepancia relativamente bajo.",
          mismatch: "desajuste",
          table: {
            type: "Tipo",
            note: "Nota",
            actions: "Acciones",
            timestamp: "Marca de tiempo",
            speech: "Discurso",
            reasoning: "Razonamiento",
            seeReasoning: "Ver Razonamiento",
            highlightedWords: "Palabras destacadas",
            seeSpeech: "Ver Discurso",
            facialExpression: "Expresión facial",
            bodyLanguage: "Lenguaje corporal",
            confidenceGauge: "Indicador de confianza",
          },
        },
        conviction: {
          title: "Análisis de convicción en el discurso",
          desc: "Analiza los patrones del habla para determinar el nivel de convicción detrás de las declaraciones.",
          table: {
            type: "Tipo",
            conviction: "Tipo de convicción",
            statement: "Tipo de declaración",
          },
        },

        authenticity: {
          title: "Autenticidad de la objeción",
          desc: "Momentos destacados de la objeción verbal frente al lenguaje facial/corporal",
          loadError: "Error al cargar los datos de autenticidad",
          noData: "No se encontraron eventos de autenticidad.",
          table: {
            type: "Tipo",
            timestamp: "Carimbo de data/hora",
            speech: "Fala",
            facialExpression: "Expressão facial",
            bodyLanguage: "Linguagem corporal",
            note: "Observação",
          },
        },
        therapy: {
          title: "Terapia, Coaching y Procesos Mentales",
          subtitle:
            "Seleccione las secciones para mostrar, puede agregar más tarde",
          sections: {
            7.1: {
              title: "Detección de estrés, ansiedad o comportamiento defensivo",
              graph: {
                stress: "Estrés",
                anxiety: "Ansiedad",
                defensive: "Comportamiento defensivo",
                intensity: "Intensidad",
              },
              info: {},
            },
            7.2: {
              title: "Mapeo de patrones emocionales a lo largo de una sesión",
              subtitle:
                "Rastrea la intensidad y el tipo de emociones a lo largo del tiempo para revelar patrones recurrentes, puntos de escalada y momentos de alivio.",
            },
            7.3: {
              title:
                "Retroalimentación a largo plazo sobre emoción y confianza",
              subtitle:
                "Mostrando la distribución de emociones a lo largo de las sesiones",
              view: "Ver más detalles",
              summary: "Resumen de la sesión",
            },
            7.4: {
              title:
                "Reacciones del avatar en tiempo real durante picos emocionales",
              table: {
                timestamp: "Marca de tiempo",
                trigger: "Desencadenante",
                intensity: "Intensidad",
                response: "Respuesta",
              },
            },
            7.0: {
              title: "Sugerencias de indicaciones posteriores a la sesión",
              table: {
                timestamp: "Marca de tiempo",
                emotion: "Emoción",
                prompt: "Indicación sugerida",
              },
            },
            7.5: {
              title: "Agrupamiento de intensidad emocional por temas",
              topic: "Tema",
              emotions: {
                sad: "Triste",
                excited: "Emocionado",
                confused: "Confundido",
                dissapointed: "Decepcionado",
                scared: "Asustado",
              },
            },
          },
        },
      },
      breadcrumb: {
        backToDashboard: "Volver al panel",
      },
      workflows: {
        conversationAnalysis: {
          title: "Análisis y Resumen de Conversación",
          sections: {
            "2.2": {
              title: "Momentos y cambios emocionales",
              desc: "Rastrea los cambios emocionales para identificar momentos clave de interacción.",
              chart: {
                axes: {
                  vertical: "Intensidad",
                  horizontal: "Marca de tiempo",
                },
                dialog: {
                  title: "Comprendiendo las emociones",
                  description:
                    "Rastreámos tu Estado Emocional y Estado Cognitivo en tiempo real durante las conversaciones.",
                  text: "Estos se dividen en cinco categorías",
                  emotionalStatusTitle: {
                    title: "Estado emocional",
                    description:
                      "Cómo te sientes en este momento (lo que sientes en el estómago, tu estado de ánimo)",
                  },
                  cognitiveStatusTitle: {
                    title: "Estado cognitivo",
                    description:
                      "Lo que ocurre en tu mente (pensamientos, atención, luchas internas)",
                  },
                },

                filters: {
                  mood: {
                    title: "Estado de ánimo",
                    emotions: [
                      "calma",
                      "relajado",
                      "satisfacción",
                      "positivo",
                      "negativo",
                      "emocionado",
                      "frustrado",
                      "irritado",
                      "ira",
                      "asco",
                      "ansioso",
                      "sorpresa",
                      "alegría",
                      "desprecio",
                      "micro-sorpresa",
                      "microestrés",
                    ],
                  },
                  stress: {
                    title: "Estrés y energía",
                    emotions: [
                      "micro-estrés",
                      "estrés",
                      "alto estrés",
                      "fatiga",
                      "somnoliento",
                      "tenso",
                    ],
                  },
                  engagement: {
                    title: "Compromiso",
                    emotions: [
                      "enfocado",
                      "atento",
                      "comprometido",
                      "carga cognitiva",
                      "carga cognitiva",
                      "resolución de problemas",
                      "pensamiento evaluativo",
                      "pensamiento reflexivo",
                      "toma de decisiones",
                    ],
                  },
                  tension: {
                    title: "Tensión y conflicto",
                    emotions: [
                      "confusión",
                      "abrumado",
                      "incierto",
                      "curioso",
                      "motivado",
                      "determinado",
                      "dudoso",
                      "desconectado",
                      "aburrido",
                    ],
                  },
                  control: {
                    title: "Control emocional",
                    emotions: [
                      "supresión emocional",
                      "fuga de microexpresiones",
                    ],
                  },
                },
              },
            },

            2.5: {
              title: "Protocolo autogenerado con anotaciones",
              desc: "Sugiere los siguientes pasos basándose en el tono del usuario, sus reacciones y objeciones.",
              table: {
                headers: {
                  timestamp: "Marca de tiempo",
                  emotion: "Emoción",
                  category: "Categoría",
                  bodyPosture: "Postura corporal",
                  highlight: "Observación contextual",
                  recommendation: "Recomendación",
                },
              },
              dialog: {
                title: "Comprensión de las Categorías del Protocolo",
                description:
                  "Son señales visuales que pueden utilizarse para identificar el estado emocional y la intención del hablante.",
                text: "Estas categorías son",
                categories: {
                  titles: {
                    question: "La Pregunta",
                    items: "Qué incluye",
                    example: "Ejemplo",
                  },
                  authority: {
                    title: "Autoridad",
                    exp: "Postura erguida, hombros rectos, estabilidad de la cabeza (sin balanceo lateral), ocupar espacio dentro del encuadre",
                    question: "¿Proyectas estabilidad a través de la pantalla?",
                    points: "Postura, estabilidad, uso del espacio",
                    example:
                      "Encoger los hombros o balancearse nerviosamente en la silla → Falta en Autoridad",
                  },
                  engagement: {
                    title: "Compromiso",
                    exp: "Contacto visual sostenido (mirando al lente), sonrisa auténtica, expresiones faciales dinámicas",
                    question:
                      "¿Te estás conectando con el espectador o desconectándote?",
                    points: "Contacto visual, sonrisa, expresividad",
                    example:
                      "Mirar únicamente tus notas o apartar la mirada de la cámara → Falta en Compromiso",
                  },
                  congruence: {
                    title: "Congruencia",
                    exp: "Contradicciones entre el texto y las microexpresiones (como ironía, sarcasmo o duda oculta)",
                    question: "¿Tu rostro coincide con tus palabras?",
                    points: "Concordancia entre rostro/cuerpo y palabras",
                    example: `Decir "Este es un asunto serio" mientras sonríes nerviosamente → Falta en Congruencia`,
                  },
                  clarity: {
                    title: "Claridad",
                    exp: "Estructura de las oraciones, pausas estratégicas (silencio) y ausencia de muletillas (“Em”, “Eh”, “Como que”)",
                    question:
                      "¿Tu mensaje es instantáneamente claro o un rompecabezas?",
                    points: "Ritmo, pausas, muletillas visibles en el texto",
                    example: `Hablar con oraciones interminables sin pausas y usar muchos "Ems" → Falta en Claridad`,
                  },
                  confidence: {
                    title: "Confianza",
                    exp: "Control del parpadeo, quietud y evitar gestos de autoconsuelo (tocar cuello, cara o cabello)",
                    question: "¿Estás internamente nervioso o relajado?",
                    points: "Señales nerviosas, inquietud, parpadeo",
                    example:
                      "Jugar nerviosamente con el cabello o tocarse la cara constantemente → Falta en Confianza",
                  },
                },
              },
            },
          },
        },
        crm: {
          title: "Integración de CRM y Calificación",
          sections: {
            3.1: {
              title: "Puntuación de Leads",
              desc: "Puntuación de leads basada en emociones y contenido",
              review: "Necesita revisión humana",
              table: {
                headers: {
                  bodyLanguage: "Lenguaje corporal",
                  emotionalScore: "Puntuación emocional",
                  objectionPenalty: "Penalización por objeción",
                  verbalIntent: "Intención verbal",
                },
              },
            },
            3.2: {
              title: "Asignación de etiquetas CRM",
              desc: "Asignación de etiquetas CRM basada en gestos, tono o palabras clave",
              empty:
                "No hay datos de etiquetas CRM disponibles para esta sesión.",
            },
            3.3: {
              title: "Mapeo de Personas",
            },
            3.4: {
              title: "Activadores de automatización de seguimiento",
              items: {
                trigger: "Disparador",
                objection: "Objeción",
                persona: "Persona",
                action: "Acción",
                status: "Estado",
              },
            },
          },
        },
        training: {
          title: "Formación y Aprendizaje",
          header: "Retroalimentación Inteligente y Optimización de Sesiones",
          sections: {
            8.1: {
              title: "Coaching de Lenguaje Corporal para Oratoria",
              desc: "Puntuación de leads basada en emociones y contenido",
              table: {
                headers: {
                  timestamp: "Marca de tiempo",
                  gesture: "Gestura",
                  severity: "Severidad",
                  tip: "Consejo",
                },
              },
            },
            8.3: {
              title: "Detección de Incertidumbre, Agresión o Baja Confianza",
              table: {
                headers: {
                  time: "Marca de tiempo",
                  score: "Puntuación",
                  detection: "Detección",
                  suggestion: "Sugerencia",
                },
              },
              detection: {
                title: "Resumen de detección",
              },
            },
            8.4: {
              title: "Flujo de Aprendizaje Personalizado Basado en el Humor",
              table: {
                headers: {
                  time: "Marca de tiempo",
                  mood: "Estado de ánimo del usuario",
                  action: "Acción sugerida",
                },
              },
            },
            8.5: {
              title: "Calibración emocional de ventas",
              headers: {
                feedbackGiven: "Retroalimentación proporcionada",
                correctionTaken: "Corrección realizada",
                total: "Total",
              },
              table: {
                headers: {
                  Tone_adjustment: "Ajuste de tono",
                  Eye_contact_fix: "Ajuste de contacto visual",
                  Expression_change: "Ajuste de expresión",
                },
              },
            },
          },
        },
        observation: {
          title: "Observación y Transcripción",
          sections: {
            1.1: {
              title:
                "Transcripción en vivo del lenguaje corporal y de las expresiones faciales",
              desc: "Identifica las principales inquietudes y sugerencias de los usuarios a partir de las transcripciones.",
              table: {
                headers: {
                  timestamp: "Marca de tiempo",
                  facialExpression: "Expresión facial",
                  bodyLanguage: "Lenguaje corporal",
                },
              },
            },
            1.2: {
              title: "Destacados y cambios emocionales",
              desc: "Monitorea cambios emocionales para identificar los principales momentos de compromiso.",
              table: {
                headers: {
                  timestamp: "Hora",
                  emotion: "Estado emocional",
                  confidence: "Confianza",
                },
              },
            },
            1.3: {
              title: "Reconocimiento de objetos para enriquecer el contexto",
              desc: "Resalta los momentos en que se detectan objetos.",
            },
            1.4: {
              title: "Resúmenes visuales",
              desc: "Crea un resumen corto y legible a partir de señales.",
            },
            1.5: {
              title: "Marcado de capturas de pantalla",
            },
          },
        },
        "1.1.1": {
          title: "Tabla de lenguaje corporal y expresiones faciales",
          desc: "Analiza postura, gestos y patrones de movimiento para inferir niveles de compromiso, tensión o apertura.",
          table: {
            headers: {
              timestamp: "Marca de tiempo",
              bodyLanguage: "Lenguaje corporal",
              facialExpression: "Expresión facial",
            },
          },
        },

        sales: {
          title: "Ventas y Manejo de Objeciones",
          sections: {
            4.1: {
              title: "Detección en tiempo real de señales de compra",
              desc: "Monitorea las reacciones del usuario en vivo durante la sesión y detecta señales positivas de compra",
              table: {
                headers: {
                  action: "Acción",
                  timestamp: "Marca de tiempo",
                  context: "Nota de contexto",
                  trigger: "Activado por",
                },
              },
            },

            4.3: {
              title: "Análisis de Objeciones Post-Llamada",
              desc: "Destaca momentos en los que las señales verbales y no verbales no se alinean.",
              table: {
                headers: {
                  agreementType: "Señal",
                  confidencePercent: "Probabilidad",

                  reason: "Razonamiento",
                  followUpAction: "Seguimiento",
                },
              },
            },
            4.4: {
              title: "Flujos de Seguimiento Personalizados",
              table: {
                title: "Análisis de Persona",
                items: {
                  persona: "Persona",
                  engagement: "Compromiso",
                },
                recommended: "Acción Recomendada",
                type: "Tipo",
                template: "Plantilla",
                channel: "Canal",
                notes: "Notas de Acción",
                emotional_state: "Estado Emocional",
              },
            },
          },
        },

        strategicDecision: { title: "Soporte de Decisiones Estratégicas" },
        therapy: {
          title: "Perspectivas y análisis emocional",

          sections: {
            first: {
              title: "Detección de estrés, ansiedad o comportamiento defensivo",
              graph: {
                stress: "Estrés",
                anxiety: "Ansiedad",
                defensive: "Comportamiento defensivo",
                intensity: "Intensidad",
              },
              insightBlock: {
                bodyLanguage: "Lenguaje corporal",
                posture: "Postura",
                presence: "Presencia",
                wording: "Redacción",
                summary: "Resumen",
              },
              emptyState:
                "Aún no hay tendencias de estrés, ansiedad o defensas disponibles para esta sesión.",

              errorState: {
                title: "No pudimos cargar esta información",
                details:
                  "Algo interrumpió la línea de tiempo del estrés y la ansiedad. Puedes intentarlo de nuevo o volver a intentarlo en un momento.",
              },
            },
            second: {
title: "Inteligencia de Temas y Patrones (insights emocionales y conductuales)",
dialog: {
  title: "¿Cómo leer estos datos?",
  topicTitle: "Categorías de Temas",
  description: "Nuestra IA agrupa automáticamente tu conversación en temas centrales (p. ej., Finanzas, Equipo, Mentalidad, Ventas) para darte contexto.",
  pattern: "Reconocimiento de Patrones",
  patternDescription: "En lugar de mostrar solo “positivo” o “negativo”, analizamos la consistencia.",
  patterns: {
    recurring: {
      title: "Recurrente",
      description: "Una reacción emocional fuerte que aparece con frecuencia (>3 veces) sobre este tema."
    },
    sporadic: {
      title: "Esporádico",
      description: "Un pico emocional aislado (1–2 veces)."
    },
    consistent: {
      title: "Consistente",
      description: "Una línea emocional estable a lo largo de toda la conversación."
    }
  },
  footer: {
    title: "Por qué esto importa",
    description: "Esto te ayuda a distinguir entre un cambio de ánimo temporal y una postura emocional profundamente arraigada hacia un tema específico."
  }
},

              subtitle:
                "Rastrea la intensidad y el tipo de emociones a lo largo del tiempo para revelar patrones recurrentes, puntos de escalada y momentos de alivio.",
              chart: {
                switch: {
                  view: "Ver",
                  dominant: "Dominante",
                  recessive: "Recesivo",
                  intensity: "Intensidad",
                },
                topics: "Temas Identificados",
                patterns: {
                  positive: "positivo",
                  negative: "negativo",
                  Negative: "Negativo",
                  neutral: "neutral",
                },
              },
            },
            third: {
              title: "Retroalimentación de intensidad emocional a largo plazo",
              subtitle:
                "Mostrando la distribución de intensidad emocional a través de las sesiones",
              view: "Ver más detalles",
              summary: "Resumen de la sesión",
              table: {
                sessions: "Sesiones",
                date: "Fecha",
                duration: "Duración",
                peakEmotion: "Emoción pico",
                avgConfidence: "Intensidad emocional promedio",
                perSession: "Intensidad emocional promedio por sesión",
                intensity: "Intensidad",
              },
              filters: {
                allEmotions: "Todas las emociones",
                lastSessions: "Últimas {{count}} sesiones",
                filterByEmotions: "Filtrar por emociones",
              },
              dialog: {
                title: "Comprendiendo tus patrones emocionales",
                description:
                  "Analizamos los patrones emocionales que aparecen durante tus sesiones y los separamos de tus estados cognitivos.",
                text: "Estos se dividen en cinco categorías",
                emotionalStatusTitle: {
                  title: "Patrones Emocionales",
                  description:
                    "Cómo te sientes en este momento (lo que sientes en el estómago, el ánimo)",
                },
                cognitiveStatusTitle: {
                  title: "Estados Cognitivos",
                  description:
                    "Lo que ocurre en tu mente (pensamientos, atención, luchas internas)",
                },
              },
            },

            fourth: {
              title:
                "Reacciones del avatar en tiempo real durante picos emocionales",
              table: {
                timestamp: "Marca de tiempo",
                trigger: "Desencadenante",
                intensity: "Intensidad",
                response: "Respuesta",
              },
            },
            fifth: {
              title: "Puntos de acción estratégica",
              description:
                "Generamos puntos específicos y sugerencias accionables basados en los eventos emocionales y conductuales reconocidos en una sesión.",
              table: {
                timestamp: "Marca de tiempo",
                emotion: "Emoción",
                prompt: "Sugerencia accionable",
                behavior: "Comportamiento",
                persona: "Persona",
              },
            },
            sixth: {
              title: "Agrupamiento de intensidad emocional por temas",
              topic: "Tema",
              dominant: "Emoción dominante",
              emotions: {
                sad: "Triste",
                excited: "Emocionado",
                confused: "Confundido",
                disappointed: "Decepcionado",
                scared: "Asustado",
                focused_thinking: "Pensamiento Enfocado",
                calm_neutral: "Calma / Neutral",
              },

              dialog: {
                title: "Cómo leer la Puntuación de Intensidad",
                description:
                  "El porcentaje indica cuán fuerte y clara fue la emoción o el estado cognitivo medido. Los valores altos suelen ocurrir por el <highlight>{{text}}</highlight>, donde el sentimiento del texto amplifica las señales no verbales.",
                zones: {
                  title: "Zonas de Intensidad",
                  low: {
                    title: "Baja",
                    presence: "Presencia subliminal",
                    description:
                      "La emoción está presente de forma débil o subliminal. Esto representa la línea base de una conversación normal.",
                  },
                  medium: {
                    title: "Media",
                    presence: "Presencia moderada",
                    description:
                      "La emoción está moderadamente presente. Esto representa la línea base de una conversación normal.",
                  },
                  high: {
                    title: "Alta",
                    presence: "Activación significativa",
                    description:
                      "Reacciones fuertes que generan una activación emocional significativa. A estos temas se les debe",
                    span: "prestar especial atención",
                  },
                },
              },
            },
            info: "Este gráfico muestra cómo cambian el estrés, la ansiedad y el comportamiento defensivo a lo largo de varias sesiones. El objetivo es observar el progreso a largo plazo, no solo lo que ocurre en una sola reunión.",
          },
        },
        ux: { title: "UX y Retroalimentación de Producto" },
        manageSections: "Administrar secciones",
        sessionLabel: "Sesión",

        sessionTable: {
          status: {
            progress: "En progreso",
            completed: "Completado",
            failed: "Fallido",
          },
          noAnalysis: "No hay análisis disponible",
        },
        states: {
          error: {
            subtitle:
              "Haz clic en actualizar, inténtalo de nuevo o activa el Observador de Eventos otra vez",
          },
        },
        intro: {
          welcome:
            "¡Bienvenido a la página de sesiones! Aquí puedes ver todas tus sesiones y entrar en cada una para revisarlas.",
          filter:
            "Usa estos filtros para encontrar sesiones específicas por fecha, estado o duración.",
          view: "Haz clic en cualquier sesión de la tabla para ver su análisis detallado.",
        },
      },
      admin: {
        view: "Ver",
        backToDashboard: "Volver al panel",
        viewAria: "Ver {{name}}",
        selectValueAria: "Selecciona un valor",
        viewSelectedSections: "Ver secciones seleccionadas({{count}})",
        keyInsights: "Principales ideas",
        emotionalJourneyLabel: "Viaje emocional",
        welcomeBack: "Bienvenido de nuevo {{name}}",
        initializing: "INICIALIZANDO SISTEMAS",
        testAdriAvatar: "Probar el Avatar de Adri",
        testSalesAvatar: "Probar el Avatar de Ventas",
        selectAvatars: "Seleccionar un avatar",
        seeAvatars: "Ver Avatares",
        exportData: "Exportar Datos",
        exportCSV: "Exportar CSV",
        exporting: "Exportando...",
        viewSessions: "Ver sesiones",
        viewStudents: "Ver estudiantes",
        dateJoined: "Fecha de registro",
        lastSeen: "Última vez visto",
        viewActiveStudents: "Ver estudiantes activos",
        activeStudentsDesc:
          "Estos son estudiantes que han realizado llamadas en los últimos 7 días.",
        studentInsight: "Información del estudiante",
        reviewSubmittedTitle: "Reseña enviada",
        reviewSubmittedDesc:
          "Su reseña se envió correctamente. Gracias por la actualización.",
        callEndedTitle: "Su llamada ha terminado.",
        callEndedDesc:
          "Por favor califique la calidad de la llamada y proporcione cualquier comentario que tenga.",
        reviewPlaceholder: "Cuéntenos su experiencia...",
        reviewMaxChars: "Máx. 500 caracteres.",
        submit: "Enviar",
        totalStudents: "Estudiantes totales",
        totalStudentsExplanation:
          "Número total de estudiantes registrados a lo largo del tiempo. Esto le ayuda a rastrear el crecimiento de la matrícula y la retención en los últimos meses.",
        totalSessions: "Número total de sesiones",
        totalSessionsExplanation:
          "Total de sesiones de práctica realizadas por los estudiantes. Utilice esto para evaluar la participación y las tendencias de uso de la plataforma.",
        activeStudents: "Estudiantes activos",
        activeStudentsExplanation:
          "Número de estudiantes que han iniciado sesión y participado en sesiones en el último mes. Esto ayuda a medir la retención y el compromiso de los usuarios.",
        studentsFound_one: "{{count}} estudiante encontrado",
        studentsFound_other: "{{count}} estudiantes encontrados",
        studentActivityWeek: "Actividad de los estudiantes durante la semana",
        weeklyEngagement: {
          note: "Minutos totales de actividad estudiantil por día durante la última semana.",
          labels: {
            sessions: "No de llamadas de estudiantes",
            activity: "Actividad total",
          },
          title: "Participación semanal",
          activity: "Actividad",
          dialog: "Número de llamadas realizadas en los últimos 7 días",
          table: {
            day: "Día",
            session: "Sesión",
            avgDuration: "Duración promedio",
            summary: "Resumen",
          },
        },
        occurrence: "Ocurrencia",
        midCallLackFocus: "Falta de enfoque a mitad de llamada",
        topicsDiscussed: "Temas discutidos",
        topTopicsDiscussed: "Temas principales discutidos",
        viewDetails: "Ver detalles",
        noEmotionData: "No se encontraron datos de emociones.",
        frequency: "Frecuencia",
        search: "Buscar",
        filters: {
          level: "Nivel",
          growthLevel: "Nivel de crecimiento",
          confidence: "Confianza",
          dateJoined: "Fecha de registro",
          lastSeen: "Visto por última vez",
          last24Hours: "Últimas 24 horas",
          today: "Hoy",
          yesterday: "Ayer",
          last7: "Últimos 7 días",
          last30: "Últimos 30 días",
          last90: "Últimos 90 días",
          last12mo: "Últimos 12 meses",
          anyTime: "En cualquier momento",
          moreThan12: "Hace más de 12 meses",
          custom: "Personalizado",
          range0_19: "0 - 19",
          range20_39: "20 - 39",
          range40_59: "40 - 59",
          range60_79: "60 - 79",
          range80_100: "80 - 100",
        },
        proUser: "Usuario Pro",
        sessionsLabel: "Sesiones:",
        lastCallLabel: "Última llamada:",
        viewInsight: "Ver información",
        breadcrumbs: { dashboard: "Panel" },
        emotionalStatesPageTitle: "Estados emocionales más comunes",
        emotionalStatesTableTitle: "Estados emocionales comunes",
        avgEmotionalTrend: "Tendencia emocional promedio a lo largo del tiempo",
        allTime: "Todo el tiempo",
        trendLoadError: "No se pudo cargar la tendencia emocional.",
        noTrendData: "No hay datos de tendencia disponibles.",
        metrics: {
          confidence: "Confianza",
          focus: "Enfoque",
          stress: "Estrés",
          explanation: {
            confidence: "Confianza medida en sesiones recientes.",
            focus:
              "Niveles de enfoque agregados a partir de señales de atención.",
            stress: "Indicadores de estrés agregados de voz y expresiones.",
          },
        },
        trendSuggestions: {
          studentsBreak: "20 estudiantes en descanso",
          peakConfidence: "Confianza máxima desbloqueada",
          topEmotion: "Emoción principal: Ansiedad",
        },
        table: {
          noResults:
            "No se encontraron resultados para los filtros seleccionados.",
          actions: "Acciones",
          viewRow: "Ver fila",
          studentName: "Nombre del estudiante",
          studentEmail: "Correo del estudiante",
          dominantEmotion: "Emoción dominante",
          frequency: "Frecuencia",
          topic: "Tema",
          topTopic: "Tema principal",
          name: "Nombre",
          userType: "Tipo de usuario",
          emotion: "Emoción",

          allLevels: "Todos",
          sessions: "Sesiones",
          lastCall: "Última llamada",
          userId: "ID de usuario",
          dateJoined: "Fecha de registro",
          lastSeen: "Última vez visto",
          totalCalls: "Total de llamadas",
          email: "Correo electrónico",

          percentStudents: "% Estudiantes",
          relatedEmotion: "Emoción relacionada",
          lastDetected: "Última detección",
          studentLevel: "Nivel del estudiante",
          levelProgress: "Progreso del nivel",
          lastSession: "Última sesión",
          viewStudent: "Ver estudiante",
          filters: {
            emotion: "Emoción",
            level: "Nivel",
            dateRange: "Rango de fechas",
            high: "Alto",
            medium: "Medio",
            low: "Bajo",
            all: "Todos",
          },
        },
        deception: {
          loadError: "Error al cargar los datos de probabilidad de engaño",
          noData: "No se encontraron eventos de engaño.",
          matchTitle: "Ocurrencia de coincidencia",
          matchDesc:
            "Las palabras del hablante estaban respaldadas por contacto visual constante, asentir, postura erguida y un tono firme, creando coherencia entre señales verbales y no verbales y sugiriendo credibilidad con un riesgo relativamente bajo.",
          mismatchTitle: "Ocurrencia de discrepancia",
          mismatchDesc:
            "Algunos momentos mostraron tensión leve, como brazos cruzados, pero son más gestos naturales bajo la presión de la conversación que ocultamiento, manteniendo el nivel general de discrepancia relativamente bajo.",
          table: {
            type: "Tipo",
            timestamp: "Marca de tiempo",
            speech: "Discurso",
            facialExpression: "Expresión facial",
            bodyLanguage: "Lenguaje corporal",
            confidenceGauge: "Indicador de confianza",
          },
        },
        levels: {
          beginner: "Principiante",
          intermediate: "Intermedio",
          advanced: "Avanzado",
          pro: "Pro",
          beginnerPlural: "Principiantes",
        },
        progressDistribution: "Distribución del progreso del estudiante",
        progressBasedOnSessions:
          "Progreso del estudiante según sesiones completadas",
        sessionsGt10: ">10 sesiones",
        sessionsGt100: ">100 sesiones",
        sessionsGt500: ">500 sesiones",
        deactivateDialog: {
          trigger: "Desactivar",
          title: "Confirma que deseas desactivar",
          description:
            "Esto significa que el usuario no tendrá acceso a la academia ni al avatar hasta que sea reactivado",
          cancel: "No, cancelar acción",
          confirm: "Sí, desactivar",
          success: "Usuario desactivado",
          failed: "Error al desactivar usuario",
        },
        deleteDialog: {
          trigger: "Eliminar",
          title: "Confirma que deseas eliminar",
          description:
            "Esto significa que todos los datos del usuario serán eliminados permanentemente y no podrán recuperarse.",
          cancel: "No, cancelar acción",
          confirm: "Sí, eliminar",
          success: "Usuario eliminado",
          failed: "Error al eliminar usuario",
        },

        xtm: {
          title: "Matriz de Verdad Extendida",
          flagsTitle: "Banderas de Verdad Extendida",
          flagsDescription: "% de coincidencias y discrepancias entre sesiones",
          flagsNote:
            "Este gráfico muestra la distribución de coincidencias frente a discrepancias en las sesiones analizadas.",
          matches: "Coincidencias",
          mismatches: "Discrepancias",
          date: "Fecha",
          time: "Hora",
          clearDates: "Borrar fechas",
          filter: "Filtro",
          filters: "Filtros",
          clearAll: "Borrar todo",
          status: "Estado",
          duration: "Duración",
          statusOptions: {
            all: "Todos",
            completed: "Completado",
            inProgress: "En progreso",
          },
          durationOptions: {
            all: "Todos",
            lt1: "< 1 min",
            m1_5: "1-5 min",
            m5_15: "5-15 min",
            gt15: "> 15 min",
          },
          searchPlaceholder: "Buscar conversaciones...",
          applyFilters: "Aplicar filtros",
          viewExtendedMatrix: "Ver Matriz de Verdad Extendida",
          errorLoading: "Error al cargar sesiones",
          sessionLabel: "Sesión",
          insight: {
            viewInsight: "Ver información",
            speechTranscript: "Transcripción del discurso",
            insightTitle: "Título de la idea",
            insight: "Descripción de la idea",
          },
          selectSections:
            "Seleccione secciones para mostrar. Puede agregar más después",
          viewSelected: "Ver secciones seleccionadas({{count}})",
          sales: {
            title: "Ventas y Manejo de Objeciones",
            subtitle:
              "Seleccione secciones para mostrar. Puede agregar más después",
          },
          selection: {
            title: "Análisis y Resumen de Conversación",
            subtitle:
              "Selecciona las secciones a mostrar, puedes agregar más después",
            confirmLabel: "Ver Secciones Seleccionadas ({{count}})",
            sections: {
              "1.1": {
                title: "Interpretación del Lenguaje Corporal",
                description:
                  "Analiza la postura, los gestos y los patrones de movimiento para inferir niveles de compromiso, tensión o apertura.",
              },
              "1.0": {
                title: "Tabla de Lenguaje Corporal y Expresiones Faciales",
                description:
                  "Rastrea la intensidad emocional y los cambios a lo largo del tiempo, señalando momentos clave como picos de estrés o cambios de estado de ánimo.",
              },
              "1.2": {
                title: "Reconocimiento de Emociones",
                description:
                  "Detecta estados emocionales a partir de expresiones faciales como felicidad, frustración o confusión a lo largo del tiempo.",
              },
              "1.3": {
                title: "Conciencia de Objetos y Entorno",
                description:
                  "Identifica objetos clave, herramientas o elementos del entorno presentes o utilizados durante la sesión.",
              },
              "1.4": {
                title: "Resúmenes Visuales",
                description:
                  "Crea un resumen breve y legible del comportamiento no verbal del usuario utilizando señales de emoción, postura y objetos de la sesión.",
              },
              "1.5": {
                title:
                  "Etiquetado de Retroalimentación Basado en Capturas de Pantalla",
                description:
                  "Guarda capturas de pantalla etiquetadas de momentos emocionales o conductuales clave para una revisión o análisis rápido.",
              },
              "2.2": {
                title: "Detección de Destacados y Cambios Emocionales",
                description:
                  "Rastrea la intensidad emocional y sus variaciones a lo largo del tiempo, marcando momentos clave como picos de estrés o cambios de ánimo.",
              },
              "2.3": {
                title: "Fortalezas, brechas y recomendaciones",
                description:
                  "Analiza el comportamiento comunicativo relevante para el rendimiento con referencia a momentos concretos de la llamada.",
              },

              "2.4": {
                title: "Recomendaciones de Acción Basadas en Comportamiento",
                description:
                  "Utiliza señales conductuales y emocionales para generar sugerencias accionables, ayudando a guiar los próximos pasos o respuestas.",
              },
              "2.5": {
                title:
                  "Protocolo PRO Extended con anotaciones visuales y emocionales",
                description:
                  "Crea un registro estructurado de la sesión con capas de emoción, comportamiento, destacados y recomendaciones para una revisión detallada.",
              },
              "3.1": {
                title: "Puntuación de Leads",
                description:
                  "Calificación de leads basada en señales conductuales, emociones y contenido.",
              },
              "3.2": {
                title: "Asignación de Etiquetas CRM",
                description:
                  "Asigna etiquetas de CRM basadas en gestos, tono y palabras clave detectadas.",
              },
              "3.3": {
                title: "Mapeo de Personas",
                description:
                  "Mapea rasgos de personas a partir de señales visuales y verbales.",
              },
              "3.4": {
                title: "Actualización del Estado de Contactos",
                description:
                  "Actualiza el estado de los contactos en función del comportamiento y los eventos de la sesión.",
              },
              "3.5": {
                title: "Disparadores de Automatización de Seguimiento",
                description:
                  "Reglas y disparadores para automatizaciones de seguimiento basados en el comportamiento.",
              },
              "4.1": {
                title: "Detección en Tiempo Real de Señales de Compra",
                description:
                  "Muestra una línea de tiempo de señales como sonrisas, asentimientos o cambios de tono que indican interés de compra durante la conversación.",
              },
              "4.3": {
                title: "Análisis de Objeciones Post-Llamada",
                description:
                  "Explora puntos de fricción comparando lo que se dijo con cómo se dijo, utilizando la detección de desajustes entre tono y expresiones faciales.",
              },
              "4.4": {
                title: "Flujos de Seguimiento Personalizados",
                description:
                  "Muestra secuencias de seguimiento sugeridas, adaptadas a la persona, objeciones y perfil emocional de cada contacto.",
              },
              "7.1": {
                title: "Detección de Estrés, Ansiedad o Conducta Defensiva",
                description:
                  "Identifica signos de estrés, ansiedad o reacciones defensivas durante una sesión mediante postura, expresión, tono de voz y pistas del habla.",
              },
              "7.2": {
                title: "Mapeo de Patrones Emocionales Durante la Sesión",
                description:
                  "Rastrea la intensidad y el tipo de emociones a lo largo del tiempo para revelar patrones recurrentes, puntos de escalada y momentos de alivio.",
              },
              "7.3": {
                title: "Seguimiento Visual-Emocional a Largo Plazo",
                description:
                  "Analiza tendencias en múltiples sesiones para medir cambios en la estabilidad emocional, la expresividad y la intensidad relacionada con los temas.",
              },
              "7.4": {
                title: "Puntos de acción estratégica",
                description:
                  "Genera puntos específicos y preguntas de seguimiento para terapeutas basados en los eventos emocionales y conductuales registrados en una sesión.",
              },

              "7.5": {
                title: "Agrupación de Intensidad Emocional en Distintos Temas",
                description:
                  "Calcula la intensidad emocional promedio de cada tema, destacando aquellos que generan respuestas emocionales fuertes de manera recurrente.",
              },
            },
          },

          sections: {
            deceptionProbability: "Probabilidad de Engaño",
            deceptionProbabilityDesc:
              "Resalta momentos en los que el habla difiere del lenguaje facial o corporal, o posibles mentiras",
            hiddenEmotions: {
              title: "Emociones Ocultas",
              table: {
                type: "Tipo",
                timestamp: "Marca de tiempo",
                speech: "Discurso",
                facialExpression: "Expresión Facial",
                bodyLanguage: "Lenguaje Corporal",
                note: "Observación",
                highlightedWords: "Palabras Destacadas",
                seeSpeech: "Ver Discurso",
                leakage: "Fuga (%)",
              },
              leakageScore: "Puntuación de Fuga",
              peak: {
                title: "Tarjeta de Incompatibilidad de Pico",
                desc: "Destaca momentos en los que las señales verbales y no verbales no se alinean.",
              },
            },
            hiddenEmotionsDesc:
              "Rastrea la intensidad y el tipo de emoción a lo largo del tiempo para revelar patrones recurrentes, puntos de escalada y momentos de alivio.",
            stressConfidence: "Dinámicas de Estrés/Confianza",
            stressConfidenceDesc:
              "Analiza tendencias a través de múltiples sesiones para medir cambios en la estabilidad emocional, la expresividad y la intensidad relacionada con los temas.",
            objectionAuthenticity: "Autenticidad de Objeciones",
            objectionAuthenticityDesc:
              "Evalúa la autenticidad de objeciones analizando pistas verbales y no verbales a lo largo de la conversación.",
          },

          training: {
            title: "Formación y Aprendizaje",
            selectSections:
              "Seleccione secciones para mostrar. Puede agregar más después",
            selection: {
              confirmLabel: "Ver secciones seleccionadas({{count}})",
              sections: {
                "8.1": {
                  title: "Detección en tiempo real de señales de compra",
                  description:
                    "Detecta señales verbales y no verbales sutiles que suelen acompañar la intención de compra para que pueda actuar en el momento.",
                },
                "8.2": {
                  title: "Amplificación de señales positivas",
                  description:
                    "Resalta y amplifica señales de compromiso positivo para ayudar a identificar cuando el rapport es más fuerte.",
                },
                "8.3": {
                  title: "Técnicas para suavizar objeciones",
                  description:
                    "Frases prácticas y ajustes de comportamiento para reducir la resistencia y avanzar las conversaciones.",
                },
                "8.4": {
                  title: "Cierres y prompts de prueba",
                  description:
                    "Sugerencias de prompts y señales de tiempo para ayudar a guiar un cierre natural o compromiso.",
                },
                "8.5": {
                  title: "Calibración emocional enfocada en ventas",
                  description:
                    "Recomendaciones para ajustar la tonalidad y el ritmo para coincidir con los estados emocionales del comprador y mejorar los resultados.",
                },
              },
            },
          },
          objection: {
            loadError: "Error al cargar la autenticidad de objeciones",
            table: {
              type: "Tipo",
              timestamp: "Marca de tiempo",
              speech: "Discurso",
              facialExpression: "Expresión facial",
              bodyLanguage: "Lenguaje corporal",
              note: "Nota",
            },
          },

          stress: {
            title: "Tabla de detección de estrés/confianza",
            desc: "Momentos destacados de inseguridad al hablar vs. inseguridad facial",
            loadError: "Error al cargar el análisis de estrés",
            legend: { stress: "Estrés", confidence: "Confianza" },
            table: {
              type: "Tipo",
              timestamp: "Marca de tiempo",
              speech: "Discurso",
              facialExpression: "Expresión facial",
              bodyLanguage: "Lenguaje corporal",
              intensity: "Intensidad",
            },
            chartTitle: "Detección de Estrés/Confianza",
          },
          deception: {
            loadError: "Error al cargar los datos de probabilidad de engaño",
            noData: "No se encontraron eventos de engaño.",
            matchTitle: "Ocurrencia de coincidencia",
            highlightedWords: "Palabras Destacadas",
            matchDesc:
              "Las palabras del hablante estaban respaldadas por contacto visual constante, asentir, postura erguida y un tono firme, creando coherencia entre señales verbales y no verbales y sugiriendo credibilidad con un riesgo relativamente bajo.",
            mismatchTitle: "Ocurrencia de discrepancia",
            mismatchDesc:
              "Algunos momentos mostraron tensión leve, como brazos cruzados, pero son más gestos naturales bajo la presión de la conversación que ocultamiento, manteniendo el nivel general de discrepancia relativamente bajo.",
            mismatch: "desajuste",
            table: {
              type: "Tipo",
              note: "Nota",
              actions: "Acciones",
              timestamp: "Marca de tiempo",
              speech: "Discurso",
              reasoning: "Razonamiento",
              seeReasoning: "Ver Razonamiento",
              highlightedWords: "Palabras destacadas",
              seeSpeech: "Ver Discurso",
              facialExpression: "Expresión facial",
              bodyLanguage: "Lenguaje corporal",
              confidenceGauge: "Indicador de confianza",
            },
          },
          authenticity: {
            title: "Autenticidad de la objeción",
            desc: "Momentos destacados de la objeción verbal frente al lenguaje facial/corporal",
            loadError: "Error al cargar los datos de autenticidad",
            noData: "No se encontraron eventos de autenticidad.",
            table: {
              type: "Tipo",
              timestamp: "Carimbo de data/hora",
              speech: "Fala",
              facialExpression: "Expressão facial",
              bodyLanguage: "Linguagem corporal",
              note: "Observação",
            },
          },
          therapy: {
            title: "Terapia, Coaching y Procesos Mentales",
            subtitle:
              "Seleccione las secciones para mostrar, puede agregar más tarde",
            sections: {
              7.1: {
                title:
                  "Detección de estrés, ansiedad o comportamiento defensivo",
                graph: {
                  stress: "Estrés",
                  anxiety: "Ansiedad",
                  defensive: "Comportamiento defensivo",
                  intensity: "Intensidad",
                },
              },
              7.2: {
                title: "Mapeo de patrones emocionales a lo largo de una sesión",
                subtitle:
                  "Rastrea la intensidad y el tipo de emociones a lo largo del tiempo para revelar patrones recurrentes, puntos de escalada y momentos de alivio.",
              },
              7.3: {
                title:
                  "Retroalimentación a largo plazo sobre emoción y confianza",
                subtitle:
                  "Mostrando la distribución de emociones a lo largo de las sesiones",
                view: "Ver más detalles",
                summary: "Resumen de la sesión",
              },
              7.4: {
                title:
                  "Reacciones del avatar en tiempo real durante picos emocionales",
                table: {
                  timestamp: "Marca de tiempo",
                  trigger: "Desencadenante",
                  intensity: "Intensidad",
                  response: "Respuesta",
                },
              },
              7.0: {
                title: "Sugerencias de indicaciones posteriores a la sesión",
                table: {
                  timestamp: "Marca de tiempo",
                  emotion: "Emoción",
                  prompt: "Indicación sugerida",
                },
              },
              7.5: {
                title: "Agrupamiento de intensidad emocional por temas",
                topic: "Tema",
                emotions: {
                  sad: "Triste",
                  excited: "Emocionado",
                  confused: "Confundido",
                  dissapointed: "Decepcionado",
                  scared: "Asustado",
                },
              },
            },
          },
        },
      },
      conversation: {
        detail: {
          emotional: {
            title: "2.2 Aspectos destacados y cambios emocionales y cognitivos",
            desc: "Rastrea cambios emocionales para identificar momentos clave de compromiso.",
            error: "Error al cargar los puntos emocionales",
            noData: "No hay datos de puntos emocionales disponibles",
          },
          needs: {
            title: "2.3 Extracción de necesidades, objeciones, ideas",
            desc: "Clasifica y prioriza puntos clave de la conversación.",
            loading: "Cargando datos...",
            error: "Error al cargar datos",
            table: {
              needs: "Fortalezas",
              objections: "Brechas",
              ideas: "Recomendaciones",
            },

            noData: "No hay datos disponibles",
            mobile: {
              needs: "Fortalezas",
              noNeeds: "No se identificaron necesidades",
              objections: "Objeciones",
              noObjections: "No se identificaron objeciones",
              ideas: "Ideas",
              noIdeas: "No se identificaron ideas",
            },
          },
          followup: {
            title: "2.4 Recomendaciones de seguimiento",
            loading: "Cargando recomendaciones de seguimiento...",
            error: "Error al cargar recomendaciones de seguimiento",
            finalSentiment: "Sentimiento final",
            bodyLanguage: "Resumen del lenguaje corporal",
            recommendedAction: "Acción recomendada",
            detailedRecommendation: "Recomendación detallada",
          },
          protocol: {
            loading: "Cargando datos del protocolo...",
            error: "Error al cargar datos del protocolo",
          },
        },
      },
      table: {
        summary: "Resumen",
        timestamp: "Marca de tiempo",
        objectDetected: "Objeto detectado",
        behaviorTag: "Etiqueta de comportamiento",
        loading: "Cargando...",
        failedToLoadBehavior:
          "No se pudieron cargar los datos de comportamiento",
        noBehaviorData: "No hay datos de comportamiento disponibles",
        insight: "Información",
      },
      pagination: {
        previous: "Anterior",
        next: "Siguiente",
        showing: "Mostrando",
        to: "a",
        of: "de",
        result: "resultado",
        results: "resultados",
        first: "Primero",
        last: "Último",
      },
      mobile: {
        page: "Página",
      },
      student: {
        viewYourInsights: "Ver tus análisis",
        viewExtendedTruthMatrix: "Ver Extended Truth Matrix",
        endCall: {
          title: "Tu llamada ha terminado",
          subtitle:
            "Por favor, califica la calidad de la llamada y proporciona cualquier comentario que puedas tener",
          backToDashboard: "Volver al panel",
          placeholder: "Cuéntanos sobre tu experiencia...",
          maxChars: "Máx. 500 caracteres.",
          submit: "Enviar",
        },
        weeklyEngagement: {
          title: "Tu actividad durante la semana",
          yAxisLabel: "Número total de sesiones",
          chartArea: "Tus sesiones de este día",
        },
        topTopics: {
          frequency: "Frecuencia: {{count}}",
          mentions: "Este tema fue mencionado {{count}} veces",
          date: "Fecha: {{value}}",
          topic: "Tema Principal: {{topic}}",
          title: "Temas Principales Discutidos",
          common: "Emoción Común",
          sessionHeading: "Sesiones en las que se mencionó este tema",
          summary: "Resumen",
          conversationAnalysis: "Ver análisis de conversación de la sesión",
          emotionalAnalysis: "Ver análisis emocional de la sesión",
        },
        topChallenges: {
          title: "Principales desafíos",
          mentioned: "Sesiones en las que se encontraron estos desafíos",
        },

        topEmotions: {
          title: "Emociones Principales",
          subtitle: "Frecuencia",
          last7: "Últimas 7 sesiones",
          last14: "Últimas 14 sesiones",
          hover: "Pasa el cursor sobre una sesión para ver los detalles",
          emotions: "Emociones experimentadas",
          data: "Datos de las últimas {{count}} sesiones",
          noData: "No se encontraron sesiones",
          chartSubtitle:
            "Aquí encontrarás un rango de 2 a 5 emociones experimentadas durante la sesión.",
          noSessionOption:
            "No hay suficientes datos de sesión para mostrar este período.",
          lastCount: "Últimas {{count}} sesiones",
          default: {
            happy: "Feliz",
            calm: "Tranquilo",
            confused: "Confundido",
          },
        },

        deactivated: {
          title: "Tu cuenta ha sido desactivada",
          subtitle:
            "Esta acción fue tomada por el administrador de tu academia",
          list: {
            title: "Lo que puedes hacer:",
            contact:
              "Contacta al administrador de tu academia para más información",
            appeal:
              "Si crees que esto es un error, puedes apelar ante el administrador de tu academia",
          },
          button: "Contactar al administrador",
          login: "Ir al inicio de sesión",
        },
        viewWhistleBlower: "Ver Extended Whistle Blower",
        topTopicsSummary:
          "Esta sección destaca tus temas más discutidos, aquellos que aparecen más de una vez.",
        viewSessions: "Ver sesiones",
        viewSession: "Ver sesión",
        testAvatar: "Probar Avatar",
        close: "Cerrar",
        moreInfo: "¿Confundido? Haz clic aquí",
        startSession: "Iniciar una nueva sesión",
        difficultyDeadlines: "Dificultad con los plazos",
        focusTimeManagement: "Enfoque: Gestión del tiempo",
        highStressLevels: "Altos niveles de estrés",
        focusStressManagement: "Enfoque: Manejo del estrés",
        avgConfidence: "Confianza promedio",
        moreThan10Sessions: ">10 sesiones",
        avgFocus: "Enfoque promedio",
        distracted: "Distraído",
        milestoneBadges: "Insignias de logros",
        strongOpener: "Apertura\nfuerte",
        confidenceThreshold: ">70% de confianza",
        effectiveNegotiator: "Negociador\neficaz",
        negotiationThreshold: ">70% habilidad de negociación",
        emotionalJourneyTitle: "Viaje emocional a lo largo de las sesiones",
        emotionalJourneyError:
          "No pudimos cargar el viaje emocional. Verifique su conexión e inténtelo de nuevo.",
        topChallengesError:
          "No pudimos cargar los desafíos y temas principales. Inténtelo de nuevo.",
        weeklyEngagementError:
          "No pudimos cargar la participación semanal. Inténtelo de nuevo.",
        milestonesError:
          "No pudimos cargar las insignias de logros. Inténtelo de nuevo.",
        retry: "Reintentar",
        noDataFound: "No se encontraron datos",
        focus: "Enfoque",
        topChallengesData: {
          title: "Principales desafíos",
          subtitle: "Ocurrencia",
          suggestion: "Sugerencia",
        },
        topTopicsData: {
          title: "Principales temas",
          subtitle: "Frecuencia",
        },
        emotionalJourneySummary:
          "Este gráfico muestra cómo han evolucionado tu enfoque o participación a lo largo de las sesiones.",
        milestonesSummary:
          "Las insignias destacan hitos logrados gracias al progreso y el desempeño constantes.",
        weeklyEngagementSummary:
          "Tu participación semanal resume la actividad de sesiones y rachas para mantenerte motivado.",
        weeklyStreak: "Llevas 7 días seguidos",
        topChallengesSummary:
          "Tus desafíos más comunes de tus sesiones más recientes junto con sugerencias para ayudarte a mejorarlos y superarlos.",
        averageEmotionsTitle: "Emociones principales",
        averageEmotionsSummary:
          "Estos gráficos resaltan tus tres emociones más frecuentes a lo largo de las sesiones.",
        mismatch: {
          title: "Incongruencias",
          headers: {
            deception: "Probabilidad de Engaño",
            stress: "Estrés / Confianza",
            authenticity: "Autenticidad de Objeciones",
            hidden: "Emociones Ocultas",
          },
          select: {
            five: "Últimas 5 llamadas",
            ten: "Últimas 10 llamadas",
            all: "Todas las llamadas",
            four: "Últimas 4 llamadas",
            three: "Últimas 3 llamadas",
            two: "Últimas 2 llamadas",
            one: "Última llamada",
          },
          footer:
            "Valor máximo = 50. Haz clic en 'Más información' para ver los detalles completos en la Matriz Extendida Completa",
        },
      },
      auth: {
        creating: "Creando cuenta...",
        signup: "Registrarse",
        starting: "Iniciando…",
        login: {
          title: "Inicio de sesión de Neural Link",
          signingIn: "Iniciando sesión...",
          submit: "Iniciar sesión",
          noAccount: "¿No tienes una cuenta?",
        },
        forgotPassword: {
          title: "¿Olvidaste tu contraseña?",
          sending: "Enviando...",
          sent: "Se ha enviado el enlace de restablecimiento de contraseña a tu correo electrónico",
          failed:
            "No se pudieron enviar las instrucciones de restablecimiento, por favor intenta de nuevo",
        },
        signupPage: {
          title: "Crear Neural Link",
          haveAccount: "¿Ya tienes una cuenta?",
        },
        verify: {
          title: "Verifica tu correo",
          titleVerified: "Correo verificado",
          verifiedRedirecting: "Correo verificado. Redireccionando…",
          invalidLink:
            "Enlace de verificación inválido o vencido. Solicita uno nuevo.",
          resent:
            "Correo de verificación enviado. Revisa tu bandeja de entrada.",
          resendFailed:
            "No se pudo enviar el correo de verificación. Inténtalo de nuevo más tarde.",
          sentIntro: "Enviamos un enlace de verificación a",
          openToActivate: "Ábrelo para activar tu cuenta.",
          resend: "Reenviar correo",
          refreshButton: "Ya verifiqué — Actualizar",
          wrongEmailQuestion: "¿Correo incorrecto?",
          createAgain: "Crear de nuevo",
          signIn: "Iniciar sesión",
          verifiedDesc: "Tu correo está verificado. Puedes continuar.",
          goDashboard: "Ir al panel",
        },
        redirect: {
          admin:
            "Hola, parece que estás intentando iniciar sesión con un correo registrado como administrador. Actualmente te encuentras en el sitio destinado a estudiantes. Por favor, utiliza el panel de administración para acceder a las funciones de administrador.",

          student:
            "Hola, parece que estás intentando iniciar sesión con un correo registrado como estudiante. Actualmente te encuentras en el sitio destinado a administradores. Por favor, utiliza el portal de estudiantes para acceder a las funciones de estudiante.",

          studentButton: "Ir al Portal de Estudiantes",
          adminButton: "Ir al Panel de Administración",
        },
        timezone: "Zona horaria",
      },
      common: {
        email: "Correo electrónico",
        summary: "Ver resumen",

        password: "Contraseña",
        insight: "Información",
        displayName: "Nombre para mostrar",
        confirmPassword: "Confirmar contraseña",
        showPassword: "Mostrar contraseña",
        hidePassword: "Ocultar contraseña",
        placeholderEmail: "tu@empresa.com",
        loading: "Cargando...",
        noData: "No hay datos disponibles",
        save: "Guardar",
        cancel: "Cancelar",
        close: "Cerrar",
        delete: "Eliminar",
        refresh: "Actualizar datos",
        refreshing: "Actualizando...",
        filterByCategory: "Filtrar por categoría",
        filterByEmotions: "Filtrar por emociones",
        filterButtons: {
          select: "Seleccionar todo",
          clear: "Limpiar todo",
        },
      },
      account: {
        tabs: {
          account: "Cuenta",
          security: "Seguridad",
        },
        logout: "Cerrar sesión",
        walkthrough: {
          start: "Iniciar recorrido del panel",
          skip: "Saltar recorrido",
          previous: "Anterior",
          next: "Siguiente",
          finish: "Finalizar recorrido",
          dashboard: {
            intro: {
              title: "Bienvenido a tu Panel",
              description:
                "Hagamos un recorrido rápido para ayudarte a comenzar con todas las increíbles funciones disponibles para ti",
            },
            header: {
              title: "Tus Estadísticas de Uso",
              description:
                "Aquí puedes hacer seguimiento de tus minutos de prueba, ver cuánto tiempo has usado y monitorear tu progreso. ¡Mantente atento a tus minutos restantes!",
            },
            startCall: {
              title: "Iniciar una Nueva Sesión",
              description:
                "Toca para entrar en tu entorno Onioko. Tu Observador Silencioso revela lo que no notas. Tu Entrenador de Rendimiento desafía cómo te comunicas.",
              extra: "1 sesión = percepción más aguda, presencia más fuerte",
            },
            insights: {
              title: "Tus Insights",
              description:
                "Visualiza tus insights profundos, aquí es donde termina la ilusión.",
              extra:
                "Tu Whistle-blower y la Extended Truth Matrix revelan las rupturas emocionales, fortalezas y patrones detrás de tu desempeño. Todo descifrado por tu Silent Oculus",
            },
            emotionalJourney: {
              title: "Viaje Emocional",
              description:
                "Sigue tus patrones emocionales durante las conversaciones. Este gráfico muestra cómo evolucionan tus emociones con el tiempo, ayudándote a comprender mejor tu estilo de comunicación",
            },
            studentCard: {
              title: "Tu Nivel de Crecimiento",
              description:
                "Supervisa tu nivel de crecimiento basado en tus sesiones. Inicia nuevas sesiones para mejorar tus habilidades y alcanzar niveles más altos",
            },
            milestoneBadges: {
              title: "Insignias de Logros",
              description:
                "Gana insignias al alcanzar hitos importantes en tu camino de aprendizaje. Estas insignias reconocen tu progreso y logros",
            },
            coreSkills: {
              title: "Análisis de Desajustes",
              description:
                "Accede rápidamente al análisis clave de desajustes para identificar áreas de mejora en tu comunicación",
            },
            weeklyEngagement: {
              title: "Compromiso Semanal",
              description:
                "Haz seguimiento de tu actividad semanal y mantente motivado para mantener una rutina de aprendizaje constante",
            },
            progressEngagement: {
              title: "Temas Principales y Desafíos",
              description:
                "Descubre los temas más discutidos y los desafíos de tus sesiones recientes, junto con sugerencias para ayudarte a mejorar",
            },
            end: {
              title: "¡Todo listo!",
              description:
                "Puedes reiniciar este recorrido en cualquier momento haciendo clic en el botón de ayuda en la navegación superior. ¡Feliz aprendizaje!",
            },
          },
        },

        dialogTitle: "Cuenta",
        firstName: {
          label: "Nombre",
          placeholder: "Tu nombre",
        },
        email: {
          label: "Correo electrónico",
          placeholder: "juan@ejemplo.com",
        },
        timezone: {
          label: "Zona horaria",
          placeholder: "Selecciona tu zona horaria",
          description: "Tu zona horaria actual es ",
          search: "Busca tu zona horaria...",
        },

        profilePicture: {
          title: "Foto de perfil",
          maxSize: "Máximo 5 MB",
          acceptedTypes: "Tipos aceptados: JPG, PNG, JPEG.",
          uploading: "Subiendo...",
          uploadProgress: "{{progress}}%",
          uploadSuccess: "Foto de perfil actualizada",
          uploadFailed: "Error al subir la imagen",
          unsupportedTypeTitle: "Tipo de archivo no compatible",
          unsupportedTypeDesc: "Por favor, sube una imagen JPG o PNG.",
          fileTooLargeTitle: "Archivo demasiado grande",
          fileTooLargeDesc: "El tamaño máximo permitido es de 5 MB.",
        },
        save: {
          saving: "Guardando...",
          uploading: "Subiendo {{progress}}%...",
          saveChanges: "Guardar cambios",
          accountUpdated: "Cuenta actualizada",
          saveFailed: "No se pudieron guardar los cambios",
        },
        security: {
          title: "Seguridad",
          prevPasswordLabel: "Introduce tu contraseña anterior",
          newPasswordLabel: "Introduce tu nueva contraseña",
          confirmPasswordLabel: "Confirma tu nueva contraseña",
          showPassword: "Mostrar contraseña",
          hidePassword: "Ocultar contraseña",
          passwordsMismatch: "Las contraseñas no coinciden.",
          enterPrevPasswordToast: "Introduce tu contraseña anterior",
          fillNewConfirmToast: "Completa la nueva contraseña y la confirmación",
          mismatchToast: "La nueva contraseña y la confirmación no coinciden",
          noEmailToast: "No hay correo electrónico asociado a la cuenta",
          resetEmailSent: "Correo de restablecimiento enviado",
          resetEmailDesc:
            "Revisa tu bandeja de entrada para confirmar el cambio.",
          resetFailed: "Error al enviar el correo",
          confirmButton: "Confirmar cambio de contraseña",
        },
      },

      card: {
        title: "Nivel de crecimiento",
        session: "Iniciar nueva sesión",
      },
      call: {
        meetingFailed: "Error al cargar la reunión",
        goHome: "Ir al inicio",
        retry: "Reintentar",
        ended: "Tu llamada ha terminado, tu sesión está siendo procesada",
        goXTM: "Ir a Matriz de Verdad Extendida",
        leaveConfirm:
          "Tiene una reunión activa. ¿Seguro que desea salir? La reunión terminará.",
        endErrorTitle: "Error al finalizar la conversación",
        endErrorDesc:
          "Hubo un problema al finalizar la conversación. Inténtalo de nuevo.",
        joiningAs: "Uniéndose como {{name}}",
        extendedAvatarAwaits: "EL AVATAR EXTENDIDO DE ADRI ESPERA",
        readyToJoin: "¿Listo para unirse?",
        joinNow: "Unirse ahora",
        changeLayout: "Cambiar diseño",
        layout: {
          spotlight: "Destacado",
          sideBySide: "Lado a lado",
          grid: "Cuadrícula",
        },
        linkCopiedTitle: "¡Enlace copiado!",
        linkCopiedDesc:
          "El enlace de la conversación se ha copiado en su portapapeles.",
        failedToLoadDesc:
          "No se pudo cargar la conversación. Verifique el enlace e inténtelo de nuevo.",
      },
      persona: {
        title: "Persona",
        description:
          "Estas personas influyen en los análisis generados. Elige la que mejor se adapte a tu contexto.",
        options: {
          coach: "Coach",
          salesPerson: "Vendedor",
          ceo: "CEO",
          speaker: "Orador",
        },
      },
    },
  },
  de: {
    translation: {
      crm: {
        followup: {
          noTriggers: "Noch keine Follow-up-Auslöser vorhanden",
          triggersDesc:
            "Automatisierungsregeln werden hier angezeigt, sobald sie verfügbar sind.",
        },
        table: {
          headers: {
            bodyLanguage: "Körpersprache",
            emotionalScore: "Emotionaler Score",
            objectionPenalty: "Einwand-Malus",
            verbalIntent: "Verbale Absicht",
          },
        },
        trigger: {
          objection: "Einwand",
          persona: "Persona",
        },
        automation: {
          trigger: "Auslöser",
          action: "Aktion",
        },
        persona: {
          title: "Persona-Analyse",
          loading: "Persona-Daten werden geladen...",
          traitsTitle: "Analyse der Persona-Merkmale",
          noData: "Keine Persona-Daten verfügbar",
          usingDefault: "Standard-Merkmalanzeige wird verwendet",
          tone: "Ton",
          emotion: "Emotion",
          sentiment: "Stimmung",
          engagement: "Engagement",
          risk: "Risikoaversion",
        },
        leadScoring: {
          loadError: "Fehler beim Laden der Lead-Scoring-Daten",
          noDetails: "Keine Details zu diesem Kunden",
          needsReview: "Erfordert menschliche Überprüfung",
          moreInfo: "Mehr Informationen",
          noComponentScores: "Noch keine Komponenten-Scores",
          barBreakdownComing:
            "Die Aufschlüsselung der Balken wird angezeigt, sobald sie verfügbar ist.",
          dialogTitle: "3.1 Lead-Scoring basierend auf Emotion und Inhalt",
          dialogSubtitle: "Hängt von 6 zusätzlichen Workflows ab",
          whatItDoes: "Was es leistet",
          whatItDoesDesc:
            "Zeigt, wie der emotionale Ton, Einwände und verbale Hinweise zur Bewertung und Bereitschaftskennzeichnung eines Leads beitragen",
          keyDependencies: "Schlüsselabhängigkeiten",
          dep: {
            workflow1: "Workflow 1.1 - Körpersprache",
            workflow2: "Workflow 1.2 - Emotion",
            workflow3:
              "Workflow 2.1 - Zusammenfassung des Besprochenen und Beobachteten (visuelle Zusammenfassungen)",
            workflow4:
              "Workflow 2.2 - Erkennung relevanter Punkte und emotionaler Veränderungen",
            workflow5:
              "Workflow 2.3 - Extraktion von Bedürfnissen, Einwänden und Erkenntnissen",
            workflow6:
              "Workflow 2.4 - Handlungsempfehlungen basierend auf Verhalten",
          },
        },
      },
      exploreTab: {
        title: "Entdecken",
        assistant: "Sprich mit Loki",
        feedback: {
          title: "Sprich deine Wahrheit aus",
          tabs: {
            survey: {
              title: "Umfrage",
              items: {
                rating: "Wie würdest du deine Erfahrung bewerten?",
                desc: "Erzähl uns mehr (optional)",
                sending: "Wird gesendet...",
                send: "Feedback senden",
              },
            },
            featureRequest: {
              title: "Funktionsanfrage",
              items: {
                title: "Hast du eine Idee?",
                desc: "Prüfe zuerst, ob sie bereits angefragt wurde.",
                featureTitle: "Funktionsname",
                featureDesc: "Funktionsbeschreibung",
                cta: "Anfrage einreichen",
                top5: "Top 5 ansehen",
                all: "Alle Anfragen anzeigen",
              },
            },
            changelog: { title: "Änderungsprotokoll" },
          },
        },
      },

      overview: {
        title: "Übersicht",
      },
      avatar: {
        heading: "Avatar auswählen",
        experimental: "Nicht still",
        testSilentObserver: "Stillen Beobachter aktivieren",
        testAdriAvatar: "Adri Avatar testen",
        testSalesAvatar: "Verkaufs-Avatar testen",
        newHeading: "Starte dein Silent Oculus",
        oculus: {
          testSilentObserver: "Ereignisbeobachter aktivieren",
          startPerformanceCoach: "Leistungscoach aktivieren",
        },
        userStats: {
          heading: "Hier sind deine Onioko-Statistiken",
          items: {
            used: {
              label: "Verbraucht",
              value: "0",
              unit: "Minuten",
            },
            remaining: {
              label: "Verbleibend",
              value: "0",
              unit: "Minuten",
            },
            progress: {
              label: "Fortschritt",
              value: "0",
              unit: "%",
              complete: "vollständig",
            },
          },
          trial: {
            progress: "Testfortschritt",
            minutesInfo: "{{used}} / {{total}} Minuten",
          },
          remaining: {
            title:
              "Du hast noch {{minutes}} Minuten, um alle Funktionen zu erkunden.",
          },
          expired: {
            title:
              "Du hast {{used}}/{{total}} Minuten verwendet. Deine kostenlose Onioko-Testphase ist beendet.",
          },
        },

        silentDialog: {
          title: "Silent Oculus",
          description:
            "Du bist dabei, mich zu benutzen. Sprich ganz natürlich; du wirst während des Anrufs kein visuelles Feedback von mir sehen, aber ich verwende dein Audio, um deine Leistung nach dem Gespräch zu bewerten. Sei danach einen Moment geduldig, und deine Erkenntnisse, Daten und Details erscheinen in deinem persönlichen Dashboard. Lass uns anfangen. Bis bald.",

          timerTitle: "Startet in",
          confirmButton: "Anruf jetzt starten",
        },
      },
      studentCard: {
        sessionSingular: "Sitzung",
        sessionPlural: "Sitzungen",
        completed: "abgeschlossen",
        beginner: "Anfänger",
        advanced: "Fortgeschritten",
        pro: "Pro",
      },
      app: {
        brand: "ONIOKO",
        login: "Anmelden",
        signup: "Registrieren",
        signout: "Abmelden",
        goToDashboard: "Zum Dashboard gehen",
      },
      expressions: {
        facial: {
          neutral:
            "Keine starke Emotion erkannt; das Gesicht ist ruhig und entspannt.",
          smiling:
            "Mundwinkel sind angehoben, signalisieren Freundlichkeit, Glück oder Zustimmung.",
          frowning:
            "Mundwinkel sind nach unten gezogen, was Traurigkeit, Missfallen oder Ablehnung suggeriert.",
          raisedEyebrows:
            "Augenbrauen sind angehoben, deuten auf Überraschung, Neugier oder Aufmerksamkeit hin.",
          furrowedBrow:
            "Stirn ist gerunzelt, oft ein Zeichen von Besorgnis, Verwirrung oder Konzentration.",
          surprised:
            "Weit geöffnete Augen, angehobene Augenbrauen und offener Mund, spiegelt Überraschung oder Erstaunen wider.",
          confused:
            "Ausdruck von Zweifel oder Unsicherheit, möglicherweise mit geneigtem Kopf oder gerunzelter Stirn.",
          disgusted:
            "Gekräuselte Nase oder nach oben gezogene Lippe, zeigt Abneigung oder Ekel.",
          eyeContact:
            "Direkter Blick zur anderen Person, signalisiert Interesse oder Zuversicht.",
          lookingAway:
            "Der Blick weicht ab, was Ablenkung, Unbehagen oder Nachdenken signalisieren kann.",
          blinking:
            "Schnelles oder häufiges Blinzeln, manchmal ein Zeichen von Stress, Müdigkeit oder Nervosität.",
        },
        body: {
          relaxed:
            "Der Körper erscheint entspannt, signalisiert Bequemlichkeit und Offenheit.",
          tense:
            "Muskeln sind angespannt oder steif, spiegelt Stress oder Unbehagen wider.",
          leaningForward:
            "Der Körper lehnt sich nach vorne, suggeriert Interesse, Beteiligung oder Zustimmung.",
          leaningBack:
            "Der Körper lehnt sich zurück, was Desinteresse, Abwehrhaltung oder Entspannung anzeigen kann.",
          crossedArms:
            "Arme sind vor der Brust verschränkt, oft ein Zeichen von Abwehr, Widerstand oder Selbstschutz.",
          openPosture:
            "Offene und ausladende Arme und Körperhaltung, signalisiert Zuversicht und Aufgeschlossenheit.",
          restless:
            "Konstante Bewegung, deutet auf Ungeduld, Langeweile oder nervöse Energie hin.",
          fidgeting:
            "Kleine, repetitive Bewegungen, wie Klopfen oder Anpassen von Gegenständen, oft aufgrund von Angst.",
          nodding:
            "Kopf bewegt sich auf und ab, signalisiert normalerweise Zustimmung, Ermutigung oder Aufmerksamkeit.",
          shakingHead:
            "Kopf bewegt sich von Seite zu Seite, deutet auf Ablehnung, Missbilligung oder Unglauben hin.",
          neutral:
            "Keine ausgeprägte Bewegung oder Geste; der Körper befindet sich in einer natürlichen Ruheposition.",
        },
      },
      home: {
        pageTitle: "Übersicht",
        breadcrumb: "Übersicht",
        sections: {
          observation: {
            title: "Beobachtung und Transkription",
            subtitle: "VISUELLE DATEN ERFASSEN UND STRUKTURIEREN",
            workflows: {
              t1: "Live-Transkription von Körpersprache und Mimik",
              t2: "Erkennung von Emotionen, abgebildet auf die Konversations-Timeline",
              t3: "Objekterkennung zur Kontextanreicherung",
              t4: "Visuelle Zusammenfassungen",
              t5: "Feedback-Markierung basierend auf Screenshots",
            },
          },
          conversation: {
            title: "Analyse und Zusammenfassung der Konversation",
            subtitle:
              "INSIGHTS NACH DER SITZUNG UND STRUKTURIERTES VERSTÄNDNIS",
            workflows: {
              t1: "Automatische Wiedergabe deines Onioko-Anrufs",
              t2: "Erkennung von emotionalen und Veränderungspunkten",
              t3: "Stärken, Lücken und Empfehlungen",
              t4: "Verhaltensbasierte Empfehlungen",
              t5: "Automatisch generiertes Protokoll mit visuellen/emotionalen Anmerkungen",
            },
          },
          crm: {
            title: "CRM-Integration und -Qualifizierung",
            subtitle: "SENDET BENUTZERDATEN FÜR DAS FOLLOW-UP AN DAS CRM",
            workflows: {
              t1: "Lead-Qualifizierung basierend auf Emotionen und Inhalt",
              t2: "CRM-Tag-Zuweisung basierend auf Gesten, Ton oder Schlüsselwörtern",
              t3: "Persona-Mapping durch visuelle und verbale Hinweise",
              t4: "Aktualisierung des Kontaktstatus basierend auf dem Sitzungsverhalten",
              t5: "Auslöser für verhaltensbasierte Follow-up-Automatisierungen",
            },
          },
          sales: {
            title: "Vertrieb und Einwandbehandlung",
            subtitle: "STEIGERT DIE KONVERSION MIT EMOTIONALER INTELLIGENZ",
            workflows: {
              t1: "Echtzeit-Erkennung von Kaufsignalen",
              t2: "Analyse von Einwänden nach dem Anruf",
              t3: "Personalisierte Follow-up-Workflows",
              t4: "Einwandbehandlung mit Live-Avatar",
            },
          },
          training: {
            title: "Schulungs- und Lernumgebungen",
            subtitle: "FEEDBACK UND ANPASSUNG FÜR BESSERE LERNERGEBNISSE.",
            workflows: {
              t1: "Protokollierung der Körpersprache",
              t2: "Erkennung von Ton/Emotionen",
              t3: "Extraktion von Phrasen (für Ton-/Wortwahl-Analyse)",
              t4: "Echtzeit-Avatar-Anpassung",
            },
          },
        },
        viewButton: "Ansehen",
      },
      landing: {
        hero: {
          badge: "Erweiterte Intelligenz, um deinen Weg des Seins zu erweitern",
          title:
            "Meisterschaft über dein kritischstes Gut: Die unsichtbare Wahrheit",
          subtitle:
            "Jedes entscheidende Gespräch wird durch das Missverhältnis entschieden. Dieses verborgene Kommunikationsversagen kostet dich Transformation, Glaubwürdigkeit und Wirkung.",
          highlights: [
            "Keine Kreditkarte erforderlich",
            "14 Tage kostenlos testen",
            "Jederzeit kündbar",
          ],
          ctas: {
            primary: {
              label: "Starte deine Silent Oculus Testversion",
            },
            secondary: {
              label: "Produkt-Tour ansehen",
            },
          },
        },
        primaryFeatures: {
          title:
            "Der menschliche blinde Fleck: Warum dein Fachwissen nicht genug ist",
          subtitle:
            "Du bist eine Führungskraft, ein Spezialist oder ein High-Performance-Coach. Dein Wissen ist außergewöhnlich. Doch in kritischen Momenten bei Diagnosen, Verhandlungen oder Kundengesprächen kämpfst du blind. Das Missverhältnis ist die Quelle aller menschlichen Risiken.",
          table: {
            heading: "Die Kosten unkontrollierter Kommunikation",
            subtitle:
              "Die verborgenen Risiken, die verschiedene Fachleute in entscheidenden Gesprächen eingehen",
            columns: [
              "Die Kosten unkontrollierter Kommunikation",
              "Das verborgene Risiko, das du eingehst",
            ],
            rows: [
              {
                label: "Für Therapeuten/Coaches",
                description:
                  "Die Bereitschaft eines Klienten falsch einschätzen, seinen Durchbruch verzögern oder seine nonverbale Abwehr nicht erkennen.",
              },
              {
                label: "Für Anwälte/Ärzte",
                description:
                  "Stressbedingte Signale während einer Aussage oder eines Aufnahmegesprächs übersehen  was zu Haftungsrisiken oder Fehldiagnosen führt.",
              },
              {
                label: "Für Führungskräfte/Redner",
                description:
                  "Du verlierst Autorität, weil dein Körper Angst zeigt, während deine Stimme Überzeugung behauptet  was Vertrauen und Verbindung zerstört.",
              },
            ],
          },
        },
        howItWorks: {
          title:
            "Onioko: Die nächste Evolution der Wahrnehmung  jenseits der Worte",
          subtitle:
            "Wir bauen keine Tools, die automatisieren. Wir entwickeln Systeme, die die menschliche Wahrnehmung erweitern. Onioko ist das Silent Oculus  es beobachtet und analysiert die drei Dimensionen menschlicher Kommunikation in Echtzeit und liefert die Extended Truth Matrix.",
          steps: [
            {
              title: "Das Unterbewusste Gesicht (Mikroausdrücke)",
              description:
                "Wir lesen subtile Muskelbewegungen, um echte und unterdrückte Emotionen zu erkennen. So wirst du nie wieder einen Patienten, Geschworenen oder Kunden falsch einschätzen.",
            },
            {
              title: "Die nonverbale Körpersprache (Kongruenz & Spannung)",
              description:
                "Wir verfolgen Haltungsänderungen, Spannungsaufbau und Körpersprache und vergleichen sie mit deinen Worten. Dies ist der Indikator für das Missverhältnis.",
            },
            {
              title: "Das synchronisierte Skript (Der verbale Code)",
              description:
                "Wir analysieren deine Sprache  Schlüsselwörter, Wiederholungen  synchron mit deinen nonverbalen Daten. Wir zeigen auf, wo dein eigener Wortschatz deine Wirkung schwächt.",
            },
          ],
        },
        valueTwo: {
          title:
            "Umsetzbare Intelligenz: Erkenntnisse in unaufhaltsame Wirkung verwandeln",
          subtitle:
            "Onioko liefert präzise Mikroaufgaben  unmittelbare, performative Schritte, die darauf ausgelegt sind, dein spezifisches Missverhältnis zu schließen und deine Kongruenz zu erhöhen. Das ist keine Vermutung. Es ist die Anwendung von Verhaltenspsychologie und Datenwissenschaft auf deine wichtigsten Fähigkeiten.",
          table: {
            heading: "Die Kosten unkontrollierter Kommunikation",
            subtitle:
              "Die verborgenen Risiken, die verschiedene Fachleute in entscheidenden Gesprächen eingehen",
            columns: [
              "Deine Onioko Mikroaufgaben liefern:",
              "Der transformativen Wert",
            ],
            rows: [
              {
                title: "Präzise Interventionen",
                description:
                  "Ein Coach weiß genau, wann er einen Klienten unterbrechen muss, um den emotionalen Block zu lösen  was zu schnelleren Durchbrüchen führt.",
              },
              {
                title: "Ethische Kontrolle",
                description:
                  "Eine Führungskraft versteht ihre eigenen Abwehrsignale, kann mit authentischer Klarheit führen und unbeabsichtigten Vertrauensverlust verhindern.",
              },
              {
                title: "Rhetorische Meisterschaft",
                description:
                  "Ein Anwalt oder Redner beherrscht Mikropausen und Körperkontrolle, um Überzeugungskraft und Glaubwürdigkeit zu steigern.",
              },
            ],
          },
        },
        finalAppeal: {
          title: "Dies ist kein Upgrade. Dies ist eine Evolution.",
          body: [
            "Du arbeitest in einem Beruf, in dem jedes Wort zählt. In einer Welt voller Filter und automatisierter Kommunikation wird <strong>das Authentische zum wertvollsten Gut.</strong>",
            "Onioko zeigt dir nicht nur, wie du besser sprichst. Es zeigt dir, wie du <em>als wahrhaftig wahrgenommen wirst</em>. Sobald du deine Missverhältnisse siehst, kannst du sie nicht mehr übersehen  und nicht mehr akzeptieren.",
            "Dies ist die Infrastruktur für Fachleute, die menschliche Risiken ernsthaft beseitigen und Kommunikationsmeisterschaft erreichen wollen.",
          ],
          cta: "ERHALTE JETZT ZUGANG ZUM SILENT OCULUS.",
        },
        metrics: {
          title:
            "Bewährte wissenschaftliche Präzision, menschliche Transformation",
          subtitle:
            "Onioko basiert auf über einem Jahrzehnt psychophysiologischer Forschung, Gesichtserkennung und Gesprächsanalyse. Hier sind einige der nachgewiesenen Ergebnisse:",
          stats: [
            { value: "92 %", label: "Erkannte emotionale Wahrheiten" },
            { value: "4.8 / 5", label: "Zufriedenheit der Fachanwender" },
            { value: "67 %", label: "Schnellere Durchbrüche bei Klienten" },
            { value: "300+", label: "Professionelle Sitzungen analysiert" },
          ],
        },
        testimonials: {
          title: "Was Fachleute über Onioko sagen",
          subtitle:
            "Von Psychotherapeuten bis hin zu Führungskräften  die Silent Oculus-Analyse hat ihre Wahrnehmung von Kommunikation verändert.",
          quotes: [
            {
              name: "Dr. Lena Schwarz",
              role: "Klinische Psychologin",
              quote:
                "Ich dachte, ich wäre gut darin, unbewusste Abwehrhaltungen zu erkennen, bis Onioko mir zeigte, wie viel ich übersehen hatte. Jetzt sehe ich jede Reaktion in Echtzeit.",
            },
            {
              name: "Markus Heller",
              role: "Unternehmenscoach",
              quote:
                "Das Silent Oculus ist kein Tool  es ist wie ein zweites Bewusstsein. Meine Coachingsitzungen sind doppelt so wirkungsvoll geworden.",
            },
            {
              name: "Dr. Eva Kohl",
              role: "Anwältin",
              quote:
                "Ich setze Onioko ein, um meine Körpersprache während Verhandlungen zu analysieren. Ich wirke ruhiger, sicherer  und gewinne mehr Fälle.",
            },
          ],
        },
        pricing: {
          title: "Dein Weg zur erweiterten Wahrheit",
          subtitle:
            "Beginne kostenlos. Aktiviere dann den vollen Zugang zum Silent Oculus, wenn du bereit bist, deine Kommunikationswahrnehmung zu meistern.",
          plans: [
            {
              name: "Kostenlose Testversion",
              price: "0 €",
              description:
                "14 Tage voller Zugriff auf alle Silent-Oculus-Funktionen.",
              features: [
                "Gesichtsausdruck- und Sprachanalyse in Echtzeit",
                "Zugang zur Extended Truth Matrix",
                "Begrenzte Speicherung und Dashboard-Statistiken",
              ],
              cta: "Starte kostenlos",
            },
            {
              name: "Professionell",
              price: "49 €/Monat",
              description:
                "Für Fachleute, die tiefe und kontinuierliche Analysen benötigen.",
              features: [
                "Unbegrenzte Sitzungsaufnahmen",
                "Erweiterte Stimm- und Körperspannungsanalyse",
                "Exportierbare Erkenntnisse und Berichte",
                "Priorisierter Support",
              ],
              cta: "Upgrade auf Professionell",
            },
            {
              name: "Enterprise",
              price: "Individuell",
              description:
                "Für Teams, Institute oder Organisationen mit speziellen Anforderungen.",
              features: [
                "Team-Dashboard und API-Zugriff",
                "Individuelles Onboarding",
                "Dedizierter technischer Support",
                "Datenschutz- und Compliance-Garantien",
              ],
              cta: "Kontakt aufnehmen",
            },
          ],
        },
        faq: {
          title: "Häufig gestellte Fragen",
          questions: [
            {
              q: "Was ist das Silent Oculus?",
              a: "Das Silent Oculus ist ein System von Onioko, das deine Stimme, dein Gesicht und deine Körpersprache analysiert, um Missverhältnisse zwischen dem, was du sagst, und dem, was du fühlst, zu erkennen.",
            },
            {
              q: "Muss ich spezielle Geräte verwenden?",
              a: "Nein. Du benötigst nur eine Kamera und ein Mikrofon  das Silent Oculus funktioniert in jedem Browser.",
            },
            {
              q: "Wer kann von Onioko profitieren?",
              a: "Therapeuten, Anwälte, Coaches, Führungskräfte und alle, die in entscheidenden Gesprächen Vertrauen und Wirkung maximieren wollen.",
            },
            {
              q: "Wie wird meine Privatsphäre geschützt?",
              a: "Onioko verschlüsselt alle Sitzungen Ende-zu-Ende. Deine Daten bleiben vertraulich und werden niemals zu Trainingszwecken weitergegeben.",
            },
            {
              q: "Kann ich es mit meinem Team verwenden?",
              a: "Ja. Mit dem Enterprise-Plan kannst du Teamzugänge erstellen, gemeinsame Dashboards nutzen und zentrale Analysen durchführen.",
            },
          ],
        },
        footer: {
          tagline: "Wahrheit ist kein Zufall. Sie ist eine messbare Fähigkeit.",
          links: {
            product: "Produkt",
            about: "Über Onioko",
            privacy: "Datenschutz",
            terms: "Nutzungsbedingungen",
            contact: "Kontakt",
          },
          copyright: "© 2025 Onioko - Alle Rechte vorbehalten.",
        },
      },
      header: {
        welcome: "WILLKOMMEN {{name}}",
        ahi: "Akademie-Gesundheitsindex: {{val}}%",
      },
      sidebar: {
        overview: "Übersicht",
        observation_and_transcription: "Beobachtung und Transkription",
        conversation_analysis: "Konversationsanalyse",
        crm_integration: "CRM-Integration und -Qualifizierung",
        sales_objection_handling: "Vertrieb und Einwandbehandlung",
        training_and_learning: "Schulung und Lernen",
        therapy_and_coaching: "Emotionale Einblicke und Analyse",
        extended_truth_matrix: "Erweiterte Wahrheitsmatrix",
      },
      xtm: {
        title: "Erweiterte Wahrheitsmatrix",
        flagsTitle: "Erweiterte Wahrheits-Flags",
        flagsDescription:
          "% von Übereinstimmungen und Diskrepanzen zwischen Sitzungen",
        flagsNote:
          "Dieses Diagramm zeigt die Verteilung von Übereinstimmungen im Vergleich zu Diskrepanzen in den analysierten Sitzungen.",
        matches: "Übereinstimmungen",
        mismatches: "Diskrepanzen",
        date: "Datum",
        clearDates: "Daten löschen",
        filter: "Filter",
        filters: "Filter",
        clearAll: "Alles löschen",
        status: "Status",
        duration: "Dauer",
        time: "Zeit",
        statusOptions: {
          all: "Alle",
          completed: "Abgeschlossen",
          inProgress: "In Bearbeitung",
        },
        durationOptions: {
          all: "Alle",
          lt1: "< 1 Min.",
          m1_5: "1-5 Min.",
          m5_15: "5-15 Min.",
          gt15: "> 15 Min.",
        },
        searchPlaceholder: "Gespräche suchen...",
        applyFilters: "Filter anwenden",
        viewExtendedMatrix: "Erweiterte Wahrheitsmatrix anzeigen",
        errorLoading: "Fehler beim Laden der Sitzungen",
        sessionLabel: "Sitzung",
        selectSections:
          "Wählen Sie Abschnitte zur Anzeige aus. Sie können später weitere hinzufügen",
        viewSelected: "Ausgewählte Abschnitte anzeigen ({{count}})",
        sales: {
          title: "Vertrieb und Einwandbehandlung",
          subtitle:
            "Wählen Sie Abschnitte zur Anzeige aus. Sie können später weitere hinzufügen",
        },
        selection: {
          title: "Analyse und Zusammenfassung der Konversation",
          subtitle:
            "Wählen Sie die anzuzeigenden Abschnitte aus, Sie können später weitere hinzufügen",
          confirmLabel: "Ausgewählte Abschnitte anzeigen ({{count}})",
          sections: {
            "1.1": {
              title: "Interpretation der Körpersprache",
              description:
                "Analysiert Haltung, Gesten und Bewegungsmuster, um Rückschlüsse auf Engagement, Anspannung oder Offenheit zu ziehen.",
            },
            "1.0": {
              title: "Tabelle der Körpersprache und Mimik",
              description:
                "Verfolgt emotionale Intensität und Veränderungen im Zeitverlauf und markiert Schlüsselmomente wie Stressspitzen oder Stimmungswechsel.",
            },
            "1.2": {
              title: "Emotionserkennung",
              description:
                "Erkennt emotionale Zustände anhand von Mimik wie Freude, Frustration oder Verwirrung im Zeitverlauf.",
            },
            "1.3": {
              title: "Objekt- und Umgebungswahrnehmung",
              description:
                "Identifiziert Schlüsselobjekte, Werkzeuge oder Umgebungselemente, die während der Sitzung vorhanden oder verwendet wurden.",
            },
            "1.4": {
              title: "Visuelle Zusammenfassungen",
              description:
                "Erstellt eine kurze, lesbare Zusammenfassung des nonverbalen Verhaltens des Benutzers anhand von Emotionssignalen, Haltung und Objekten aus der Sitzung.",
            },
            "1.5": {
              title: "Feedback-Markierung basierend auf Screenshots",
              description:
                "Speichert markierte Screenshots von emotionalen oder verhaltensbezogenen Schlüsselmomenten zur schnellen Überprüfung oder Analyse.",
            },
            "2.2": {
              title: "Erkennung von Höhepunkten und emotionalen Veränderungen",
              description:
                "Verfolgt die emotionale Intensität und ihre Variationen im Zeitverlauf und markiert Schlüsselmomente wie Stressspitzen oder Stimmungswechsel.",
            },
            "2.3": {
              title: "Stärken, Lücken und Empfehlungen",
              description:
                "Analysiert leistungsrelevantes Kommunikationsverhalten mit Bezug auf konkrete Momente im Gespräch.",
            },

            "2.4": {
              title: "Verhaltensbasierte Handlungsempfehlungen",
              description:
                "Verwendet verhaltensbezogene und emotionale Hinweise, um umsetzbare Vorschläge zu generieren, die bei den nächsten Schritten oder Antworten helfen.",
            },
            "2.5": {
              title:
                "PRO Extended Protocol mit visuellen und emotionalen Anmerkungen",
              description:
                "Erstellt ein strukturiertes Protokoll der Sitzung mit Ebenen von Emotionen, Verhalten, Höhepunkten und Empfehlungen für eine detaillierte Überprüfung.",
            },
            "3.1": {
              title: "Lead-Scoring",
              description:
                "Qualifizierung von Leads basierend auf Verhaltenshinweisen, Emotionen und Inhalt.",
            },
            "3.2": {
              title: "CRM-Tag-Zuweisung",
              description:
                "Weist CRM-Tags basierend auf erkannten Gesten, Ton und Schlüsselwörtern zu.",
            },
            "3.3": {
              title: "Persona-Mapping",
              description:
                "Mappt Persona-Merkmale anhand von visuellen und verbalen Hinweisen.",
            },
            "3.4": {
              title: "Aktualisierung des Kontaktstatus",
              description:
                "Aktualisiert den Kontaktstatus basierend auf dem Sitzungsverhalten und Ereignissen.",
            },
            "3.5": {
              title: "Auslöser für Follow-up-Automatisierung",
              description:
                "Regeln und Auslöser für verhaltensbasierte Follow-up-Automatisierungen.",
            },
            "4.1": {
              title: "Echtzeit-Erkennung von Kaufsignalen",
              description:
                "Zeigt eine Zeitleiste von Signalen wie Lächeln, Nicken oder Tonwechsel, die auf Kaufinteresse während des Gesprächs hinweisen.",
            },
            "4.3": {
              title: "Analyse von Einwänden nach dem Anruf",
              description:
                "Erforscht Reibungspunkte durch den Vergleich dessen, was gesagt wurde, mit der Art und Weise, wie es gesagt wurde, unter Verwendung der Erkennung von Diskrepanzen zwischen Ton und Mimik.",
            },
            "4.4": {
              title: "Personalisierte Follow-up-Workflows",
              description:
                "Zeigt vorgeschlagene Follow-up-Sequenzen an, die auf die Persona, die Einwände und das emotionale Profil jedes Kontakts zugeschnitten sind.",
            },
            "7.1": {
              title: "Erkennung von Stress, Angst oder Defensivverhalten",
              description:
                "Identifiziert Anzeichen von Stress, Angst oder defensiven Reaktionen während einer Sitzung anhand von Körperhaltung, Ausdruck, Tonfall und sprachlichen Hinweisen.",
            },
            "7.2": {
              title: "Kartierung emotionaler Muster während der Sitzung",
              description:
                "Verfolgt die Intensität und Art von Emotionen im Laufe der Zeit, um wiederkehrende Muster, Eskalationspunkte und Momente der Erleichterung aufzudecken.",
            },
            "7.3": {
              title: "Langfristige visuell-emotionale Nachverfolgung",
              description:
                "Analysiert Trends über mehrere Sitzungen hinweg, um Veränderungen in der emotionalen Stabilität, der Ausdrucksfähigkeit und der themenbezogenen Intensität zu messen.",
            },
            "7.4": {
              title: "Auswahl von Hinweisen für Therapeuten nach der Sitzung",
              description:
                "Generiert spezifische Hinweise und Anschlussfragen für Therapeuten, basierend auf den während der Sitzung aufgezeichneten emotionalen und verhaltensbezogenen Ereignissen.",
            },
            "7.5": {
              title:
                "Gruppierung der emotionalen Intensität nach verschiedenen Themen",
              description:
                "Berechnet die durchschnittliche emotionale Intensität jedes Themas und hebt diejenigen hervor, die wiederkehrend starke emotionale Reaktionen hervorrufen.",
            },
          },
        },
        sections: {
          deceptionProbability: "Täuschungswahrscheinlichkeit",
          deceptionProbabilityDesc:
            "Hebt Momente hervor, in denen Sprache und Gesichts-/Körpersprache abweichen oder mögliche Lügen auftreten",
          hiddenEmotions: {
            title: "Versteckte Emotionen",
            table: {
              type: "Typ",
              timestamp: "Zeitstempel",
              speech: "Gesprochenes",
              facialExpression: "Mimik",
              bodyLanguage: "Körpersprache",
              note: "Beobachtung",
              highlightedWords: "Hervorgehobene Wörter",
              seeSpeech: "Gesprochenes anzeigen",
              leakage: "Leckage (%)",
            },
            leakageScore: "Leckage-Score",
            peak: {
              title: "Karte der Spitzen-Inkompatibilität",
              desc: "Hebt Momente hervor, in denen verbale und nonverbale Signale nicht übereinstimmen.",
            },
          },
          hiddenEmotionsDesc:
            "Verfolgt die Intensität und Art der Emotionen im Laufe der Zeit, um wiederkehrende Muster, Eskalationspunkte und Momente der Erleichterung aufzudecken.",
          stressConfidence: "Stress-/Zuversichtsdynamik",
          stressConfidenceDesc:
            "Analysiert Trends über mehrere Sitzungen hinweg, um Veränderungen in der emotionalen Stabilität, der Ausdrucksfähigkeit und der themenbezogenen Intensität zu messen.",
          objectionAuthenticity: "Authentizität von Einwänden",
          objectionAuthenticityDesc:
            "Bewertet die Authentizität von Einwänden durch die Analyse verbaler und nonverbaler Hinweise während der gesamten Konversation.",
        },
        training: {
          title: "Schulung und Lernen",
          selectSections:
            "Wählen Sie Abschnitte zur Anzeige aus. Sie können später weitere hinzufügen",
          selection: {
            confirmLabel: "Ausgewählte Abschnitte anzeigen ({{count}})",
            sections: {
              "8.1": {
                title: "Echtzeit-Erkennung von Kaufsignalen",
                description:
                  "Erkennt subtile verbale und nonverbale Hinweise, die oft mit Kaufabsicht einhergehen, damit Sie im Moment handeln können.",
              },
              "8.2": {
                title: "Verstärkung positiver Signale",
                description:
                  "Hebt positive Engagement-Signale hervor und verstärkt sie, um zu erkennen, wann die Beziehung am stärksten ist.",
              },
              "8.3": {
                title: "Techniken zur Abschwächung von Einwänden",
                description:
                  "Praktische Formulierungen und Verhaltensanpassungen, um Widerstände abzubauen und Gespräche voranzubringen.",
              },
              "8.4": {
                title: "Abschlüsse und Test-Prompts",
                description:
                  "Vorschläge für Prompts und Timing-Signale, um einen natürlichen Abschluss oder eine Zusage zu steuern.",
              },
              "8.5": {
                title: "Verkaufsorientierte emotionale Kalibrierung",
                description:
                  "Empfehlungen zur Anpassung von Tonalität und Tempo, um den emotionalen Zuständen des Käufers zu entsprechen und die Ergebnisse zu verbessern.",
              },
            },
          },
        },
        objection: {
          loadError: "Fehler beim Laden der Einwand-Authentizität",
          table: {
            type: "Typ",
            timestamp: "Zeitstempel",
            speech: "Gesprochenes",
            facialExpression: "Mimik",
            bodyLanguage: "Körpersprache",
            note: "Anmerkung",
          },
        },
        stress: {
          title: "Tabelle zur Stress-/Zuversichtserkennung",
          desc: "Hervorgehobene Momente der Unsicherheit in der Sprache vs. Unsicherheit im Gesicht",
          loadError: "Fehler beim Laden der Stressanalyse",
          legend: {
            stress: "Stress",
            confidence: "Zuversicht",
          },
          table: {
            type: "Typ",
            timestamp: "Zeitstempel",
            speech: "Gesprochenes",
            facialExpression: "Mimik",
            bodyLanguage: "Körpersprache",
            intensity: "Intensität",
          },
          chartTitle: "Stress-/Zuversichtserkennung",
        },
        deception: {
          loadError: "Fehler beim Laden der Täuschungswahrscheinlichkeitsdaten",
          noData: "Es wurden keine Täuschungsereignisse gefunden.",
          matchTitle: "Übereinstimmendes Vorkommen",
          highlightedWords: "Hervorgehobene Wörter",
          matchDesc:
            "Die Worte des Sprechers wurden durch konstanten Augenkontakt, Nicken, eine aufrechte Haltung und einen festen Ton untermauert, wodurch eine Kohärenz zwischen verbalen und nonverbalen Signalen geschaffen wurde, was Glaubwürdigkeit bei relativ geringem Risiko nahelegt.",
          mismatchTitle: "Abweichendes Vorkommen",
          mismatchDesc:
            "Einige Momente zeigten leichte Anspannung, wie verschränkte Arme, aber dies sind eher natürliche Gesten unter Gesprächsdruck als Verheimlichung, wodurch das allgemeine Maß an Abweichung relativ niedrig bleibt.",
          mismatch: "unstimmigkeit",
          table: {
            type: "Typ",
            note: "Anmerkung",
            actions: "Aktionen",
            timestamp: "Zeitstempel",
            speech: "Gesprochenes",
            reasoning: "Begründung",
            seeReasoning: "Begründung anzeigen",
            highlightedWords: "Hervorgehobene Wörter",
            seeSpeech: "Gesprochenes anzeigen",
            facialExpression: "Mimik",
            bodyLanguage: "Körpersprache",
            confidenceGauge: "Zuversichtsanzeige",
          },
        },
        authenticity: {
          title: "Authentizität des Einwands",
          desc: "Hervorgehobene Momente des verbalen Einwands vs. Gesichts-/Körpersprache",
          loadError: "Fehler beim Laden der Authentizitätsdaten",
          noData: "Es wurden keine Authentizitätsereignisse gefunden.",
          table: {
            type: "Typ",
            timestamp: "Zeitstempel",
            speech: "Sprache",
            facialExpression: "Mimik",
            bodyLanguage: "Körpersprache",
            note: "Beobachtung",
          },
        },
        conviction: {
          title: "Analyse der Überzeugung im Sprachmuster",
          desc: "Analysiert Sprachmuster, um das Maß an Überzeugung hinter Aussagen zu bestimmen.",
          table: {
            type: "Typ",
            conviction: "Überzeugungsart",
            statement: "Aussagentyp",
          },
        },

        therapy: {
          title: "Therapie, Coaching und mentale Prozesse",
          subtitle:
            "Wählen Sie die anzuzeigenden Abschnitte aus, Sie können später weitere hinzufügen",
          sections: {
            "7.1": {
              title: "Erkennung von Stress, Angst oder Defensivverhalten",
              graph: {
                stress: "Stress",
                anxiety: "Angst",
                defensive: "Defensivverhalten",
                intensity: "Intensität",
              },
              info: {},
            },
            "7.2": {
              title: "Kartierung emotionaler Muster im Verlauf einer Sitzung",
              subtitle:
                "Verfolgt die Intensität und Art von Emotionen im Laufe der Zeit, um wiederkehrende Muster, Eskalationspunkte und Momente der Erleichterung aufzudecken.",
            },
            "7.3": {
              title: "Langfristiges Feedback zu Emotionen und Vertrauen",
              subtitle:
                "Zeigt die Verteilung der Emotionen über die Sitzungen hinweg",
              view: "Weitere Details anzeigen",
              summary: "Sitzungszusammenfassung",
            },
            "7.4": {
              title:
                "Echtzeit-Avatar-Reaktionen während emotionaler Höhepunkte",
              table: {
                timestamp: "Zeitstempel",
                trigger: "Auslöser",
                intensity: "Intensität",
                response: "Reaktion",
              },
            },
            "7.0": {
              title: "Vorgeschlagene Prompts nach der Sitzung",
              table: {
                timestamp: "Zeitstempel",
                emotion: "Emotion",
                prompt: "Vorgeschlagener Prompt",
              },
            },
            "7.5": {
              title: "Gruppierung emotionaler Intensität nach Themen",
              topic: "Thema",
              emotions: {
                sad: "Traurig",
                excited: "Aufgeregt",
                confused: "Verwirrt",
                dissapointed: "Enttäuscht",
                scared: "Verängstigt",
              },
            },
          },
        },
      },
      breadcrumb: {
        backToDashboard: "Zurück zum Dashboard",
      },
      workflows: {
        conversationAnalysis: {
          title: "Analyse und Zusammenfassung der Konversation",
          sections: {
            "2.2": {
              title: "Emotionale Höhepunkte und Veränderungen",
              desc: "Verfolgt emotionale Veränderungen, um Schlüsselmomente des Engagements zu erkennen.",
              chart: {
                axes: {
                  vertical: "Intensität",
                  horizontal: "Zeitstempel",
                },
                dialog: {
                  title: "Emotionen verstehen",
                  description:
                    "Wir verfolgen deinen emotionalen und kognitiven Status in Echtzeit während Gesprächen.",
                  text: "Diese sind in fünf Kategorien unterteilt",
                  emotionalStatusTitle: {
                    title: "Emotionaler Status",
                    description:
                      "Wie du dich gerade fühlst (Gefühl im Bauch, Stimmung)",
                  },
                  cognitiveStatusTitle: {
                    title: "Kognitiver Status",
                    description:
                      "Was in deinem Kopf passiert (Gedanken, Aufmerksamkeit, innere Konflikte)",
                  },
                },

                filters: {
                  mood: {
                    title: "Stimmung",
                    emotions: [
                      "ruhe",
                      "entspannt",
                      "zufriedenheit",
                      "positiv",
                      "negativ",
                      "aufgeregt",
                      "frustriert",
                      "gereizt",
                      "wut",
                      "ekel",
                      "ängstlich",
                      "überraschung",
                      "freude",
                      "verachtung",
                      "mikro-überraschung",
                    ],
                  },
                  stress: {
                    title: "Stress & Energie",
                    emotions: [
                      "mikro-stress",
                      "stress",
                      "hoher stress",
                      "ermüdung",
                      "schläfrig",
                      "angespannt",
                    ],
                  },
                  engagement: {
                    title: "Engagement",
                    emotions: [
                      "fokussiert",
                      "aufmerksam",
                      "engagiert",
                      "kognitive belastung",
                      "kognitive belastung",
                      "problemlösung",
                      "evaluatives denken",
                      "reflektierendes denken",
                      "entscheidungsfindung",
                    ],
                  },
                  tension: {
                    title: "Spannung & Konflikt",
                    emotions: [
                      "verwirrung",
                      "überfordert",
                      "unsicher",
                      "neugierig",
                      "motiviert",
                      "entschlossen",
                      "zögerlich",
                      "disengagiert",
                      "gelangweilt",
                    ],
                  },
                  control: {
                    title: "Emotionale Kontrolle",
                    emotions: [
                      "emotionale unterdrückung",
                      "mikroexpression-leckage",
                    ],
                  },
                },
              },
            },

            "2.5": {
              title: "Automatisch generiertes Protokoll mit Anmerkungen",
              desc: "Schlägt nächste Schritte basierend auf dem Tonfall, den Reaktionen und Einwänden des Benutzers vor.",
              table: {
                headers: {
                  timestamp: "Zeitstempel",
                  emotion: "Emotion",
                  category: "Kategorie",
                  bodyPosture: "Körperhaltung",
                  highlight: "Kontextuelle Beobachtung",
                  recommendation: "Empfehlung",
                },
              },
              dialog: {
                title: "Verständnis der Protokollkategorien",
                description:
                  "Dies sind visuelle Hinweise, die genutzt werden können, um den emotionalen Zustand und die Absicht des Sprechers zu erkennen.",
                text: "Diese Kategorien sind",
                categories: {
                  titles: {
                    question: "Die Frage",
                    items: "Was gehört dazu",
                    example: "Beispiel",
                  },
                  authority: {
                    title: "Autorität",
                    exp: "Aufrechte Haltung, quadratische Schultern, stabile Kopfhaltung (kein seitliches Schwanken), raumeinnehmende Präsenz im Bild",
                    question: "Vermittelst du Stabilität durch den Bildschirm?",
                    points: "Haltung, Stabilität, Raumnutzung",
                    example:
                      "Die Schultern hängen lassen oder nervös im Stuhl wippen → Lücke in der Autorität",
                  },
                  engagement: {
                    title: "Engagement",
                    exp: "Beständiger Blickkontakt (in die Kameralinse schauen), authentisches Lächeln, lebendige Gesichtsausdrücke",
                    question:
                      "Verbindest du dich mit dem Zuschauer – oder schaltest du ab?",
                    points: "Blickkontakt, Lächeln, Ausdrucksanimation",
                    example:
                      "Streng auf die Notizen starren oder von der Kamera wegschauen → Lücke im Engagement",
                  },
                  congruence: {
                    title: "Kongruenz",
                    exp: "Widersprüche zwischen Text und Mikroexpressionen (z. B. Ironie, Sarkasmus oder versteckte Zweifel)",
                    question: "Passt dein Gesichtsausdruck zu deinen Worten?",
                    points:
                      "Übereinstimmung zwischen Gesicht/Körper und Worten",
                    example:
                      "„Das ist ein ernstes Thema“ sagen, dabei aber nervös lächeln → Lücke in der Kongruenz",
                  },
                  clarity: {
                    title: "Klarheit",
                    exp: "Satzstruktur, strategische Pausen (Stille) und das Fehlen von Füllwörtern („Ähm“, „Hm“, „Wie“)",
                    question:
                      "Ist deine Botschaft sofort klar – oder ein Rätsel?",
                    points: "Tempo, Pausen, Füllwörter im Text sichtbar",
                    example:
                      "In endlosen Schachtelsätzen ohne Pausen sprechen und viele „Ähms“ benutzen → Lücke in der Klarheit",
                  },
                  confidence: {
                    title: "Selbstvertrauen",
                    exp: "Kontrolle der Blinkrate, Ruhe und das Vermeiden von Selbstberührungen (Nacken/Gesicht/Haare)",
                    question: "Bist du innerlich nervös oder entspannt?",
                    points: "Nervöse Signale, Zappeln, Blinzeln",
                    example:
                      "Nervös mit den Haaren spielen oder ständig das Gesicht berühren → Lücke im Selbstvertrauen",
                  },
                },
              },
            },
          },
        },
        crm: {
          title: "CRM-Integration und Qualifizierung",
          sections: {
            "3.1": {
              title: "Lead-Scoring",
              desc: "Lead-Scoring basierend auf Emotionen und Inhalt",
              review: "Erfordert menschliche Überprüfung",
              table: {
                headers: {
                  bodyLanguage: "Körpersprache",
                  emotionalScore: "Emotionaler Score",
                  objectionPenalty: "Einwand-Malus",
                  verbalIntent: "Verbale Absicht",
                },
              },
            },
            "3.2": {
              title: "CRM-Tag-Zuweisung",
              desc: "CRM-Tag-Zuweisung basierend auf Gesten, Ton oder Schlüsselwörtern",
              empty: "Keine CRM-Tag-Daten für diese Sitzung verfügbar.",
            },
            "3.3": {
              title: "Persona-Mapping",
            },
            "3.4": {
              title: "Auslöser für Follow-up-Automatisierung",
              items: {
                trigger: "Auslöser",
                objection: "Einwand",
                persona: "Persona",
                action: "Aktion",
                status: "Status",
              },
            },
          },
        },
        training: {
          title: "Schulung und Lernen",
          header: "Intelligentes Feedback und Sitzungsoptimierung",
          sections: {
            "8.1": {
              title: "Körpersprachen-Coaching für Reden",
              desc: "Lead-Scoring basierend auf Emotionen und Inhalt",
              table: {
                headers: {
                  timestamp: "Zeitstempel",
                  gesture: "Geste",
                  severity: "Schweregrad",
                  tip: "Tipp",
                },
              },
            },
            "8.3": {
              title:
                "Erkennung von Unsicherheit, Aggression oder geringem Selbstvertrauen",
              table: {
                headers: {
                  time: "Zeitstempel",
                  score: "Score",
                  detection: "Erkennung",
                  suggestion: "Vorschlag",
                },
              },
              detection: {
                title: "Zusammenfassung der Erkennung",
              },
            },
            "8.4": {
              title: "Stimmungsbasierter personalisierter Lernpfad",
              table: {
                headers: {
                  time: "Zeitstempel",
                  mood: "Stimmung des Benutzers",
                  action: "Vorgeschlagene Aktion",
                },
              },
            },
            "8.5": {
              title: "Emotionale Vertriebskalibrierung",
              headers: {
                feedbackGiven: "Gegebenes Feedback",
                correctionTaken: "Vorgenommene Korrektur",
                total: "Gesamt",
              },
              table: {
                headers: {
                  Tone_adjustment: "Tonanpassung",
                  Eye_contact_fix: "Anpassung des Augenkontakts",
                  Expression_change: "Ausdrucksanpassung",
                },
              },
            },
          },
        },
        observation: {
          title: "Beobachtung und Transkription",
          sections: {
            "1.1": {
              title: "Live-Transkription von Körpersprache und Mimik",
              desc: "Identifiziert die Hauptanliegen und Vorschläge der Benutzer aus Transkriptionen.",
              table: {
                headers: {
                  timestamp: "Zeitstempel",
                  facialExpression: "Mimik",
                  bodyLanguage: "Körpersprache",
                },
              },
            },
            "1.2": {
              title: "Highlights und emotionale Veränderungen",
              desc: "Überwacht emotionale Veränderungen, um die wichtigsten Engagement-Momente zu identifizieren.",
              table: {
                headers: {
                  time: "Zeit",
                  emotion: "Emotionaler Zustand",
                  confidence: "Zuversicht",
                },
              },
            },
            "1.3": {
              title: "Objekterkennung zur Kontextanreicherung",
              desc: "Hebt Momente hervor, in denen Objekte erkannt werden.",
            },
            "1.4": {
              title: "Visuelle Zusammenfassungen",
              desc: "Erstellt eine kurze, lesbare Zusammenfassung aus Signalen.",
            },
            "1.5": {
              title: "Screenshot-Markierung",
            },
          },
        },
        "1.1.1": {
          title: "Tabelle der Körpersprache und Mimik",
          desc: "Analysiert Haltung, Gesten und Bewegungsmuster, um Rückschlüsse auf Engagement, Anspannung oder Offenheit zu ziehen.",
          table: {
            headers: {
              timestamp: "Zeitstempel",
              bodyLanguage: "Körpersprache",
              facialExpression: "Mimik",
            },
          },
        },
        sales: {
          title: "Vertrieb und Einwandbehandlung",
          sections: {
            "4.1": {
              title: "Echtzeit-Erkennung von Kaufsignalen",
              desc: "Überwacht Benutzerreaktionen live während der Sitzung und erkennt positive Kaufsignale",
              table: {
                headers: {
                  action: "Aktion",
                  timestamp: "Zeitstempel",
                  context: "Kontext-Anmerkung",
                  trigger: "Ausgelöst durch",
                },
              },
            },
            "4.3": {
              title: "Analyse von Einwänden nach dem Anruf",
              desc: "Hebt Momente hervor, in denen verbale und nonverbale Signale nicht übereinstimmen.",
              table: {
                headers: {
                  agreementType: "Signal",

                  confidencePercent: "Wahrscheinlichkeit",

                  reason: "Begründung",
                  followUpAction: "Follow-up",
                },
              },
            },
            "4.4": {
              title: "Personalisierte Follow-up-Workflows",
              table: {
                title: "Persona-Analyse",
                items: {
                  persona: "Persona",
                  engagement: "Engagement",
                },
                recommended: "Empfohlene Aktion",
                type: "Typ",
                template: "Vorlage",
                channel: "Kanal",
                notes: "Aktionsnotizen",
                emotional_state: "Emotionaler Zustand",
              },
            },
          },
        },
        strategicDecision: {
          title: "Strategische Entscheidungsunterstützung",
        },
        therapy: {
          title: "Emotionale Einblicke und Analyse",

          sections: {
            first: {
              title: "Erkennung von Stress, Angst oder Defensivverhalten",
              graph: {
                stress: "Stress",
                anxiety: "Angst",
                defensive: "Defensivverhalten",
                intensity: "Intensität",
              },
              insightBlock: {
                bodyLanguage: "Körpersprache",
                posture: "Haltung",
                presence: "Präsenz",
                wording: "Formulierung",
                summary: "Zusammenfassung",
              },
              emptyState:
                "Für diese Sitzung sind noch keine Stress-, Angst- oder Abwehrtrends verfügbar.",
              errorState: {
                title: "Wir konnten diese Erkenntnis nicht laden",
                details:
                  "Etwas hat die Stress- und Angst-Zeitleiste unterbrochen. Du kannst es erneut versuchen oder es in einem Moment wieder prüfen.",
              },
            },
            second: {
             title: "Themen- & Musterintelligenz (emotionale Verhaltensanalysen)",
dialog: {
  title: "Wie liest man diese Daten?",
  topicTitle: "Themenkategorien",
  description: "Unsere KI gruppiert deine Gespräche automatisch in Kernthemen (z. B. Finanzen, Team, Mindset, Vertrieb), um dir Kontext zu geben.",
  pattern: "Mustererkennung",
  patternDescription: "Anstatt nur „positiv“ oder „negativ“ zu zeigen, analysieren wir die Konsistenz.",
  patterns: {
    recurring: {
      title: "Wiederkehrend",
      description: "Eine starke emotionale Reaktion, die häufig auftritt (>3 Mal) in Bezug auf dieses Thema."
    },
    sporadic: {
      title: "Sporadisch",
      description: "Ein einzelner emotionaler Ausschlag (1–2 Mal)."
    },
    consistent: {
      title: "Konsistent",
      description: "Eine gleichmäßige emotionale Grundlinie während der gesamten Diskussion."
    }
  },
  footer: {
    title: "Warum das wichtig ist",
    description: "Dies hilft dir zu unterscheiden, ob es sich um einen vorübergehenden Stimmungsschwankung handelt oder um eine tief verwurzelte emotionale Haltung zu einem bestimmten Thema."
  }
},

              subtitle:
                "Verfolgt die Intensität und Art von Emotionen im Laufe der Zeit, um wiederkehrende Muster, Eskalationspunkte und Momente der Erleichterung aufzudecken.",
              chart: {
                switch: {
                  view: "Ansicht",
                  dominant: "Dominant",
                  recessive: "Rezessiv",
                  intensity: "Intensität",
                },
                topics: "Identifizierte Themen",
                patterns: {
                  positive: "positiv",
                  negative: "negativ",
                  Negative: "Negativ",
                  neutral: "neutral",
                },
              },
            },
            third: {
              title: "Langfristiges Feedback zur emotionalen Intensität",
              subtitle:
                "Verteilung der emotionalen Intensität über die Sitzungen hinweg",
              view: "Weitere Details anzeigen",
              summary: "Sitzungsübersicht",
              table: {
                sessions: "Sitzungen",
                date: "Datum",
                duration: "Dauer",
                peakEmotion: "Höchstemotion",
                avgConfidence: "Durchschnittliche emotionale Intensität",
                perSession:
                  "Durchschnittliche emotionale Intensität pro Sitzung",
                intensity: "Intensität",
              },
              filters: {
                allEmotions: "Alle Emotionen",
                lastSessions: "Letzte {{count}} Sitzungen",
                filterByEmotions: "Nach Emotionen filtern",
              },
              dialog: {
                title: "Verstehen deiner emotionalen Muster",
                description:
                  "Wir betrachten die emotionalen Muster, die während deiner Sitzungen auftreten, und trennen sie von deinen kognitiven Zuständen.",
                text: "Diese werden in fünf Kategorien unterteilt",
                emotionalStatusTitle: {
                  title: "Emotionale Muster",
                  description:
                    "Wie du dich im Moment fühlst (das Bauchgefühl, die Stimmung)",
                },
                cognitiveStatusTitle: {
                  title: "Kognitive Zustände",
                  description:
                    "Was in deinem Kopf passiert (Gedanken, Aufmerksamkeit, innere Konflikte)",
                },
              },
            },

            fourth: {
              title:
                "Echtzeit-Avatar-Reaktionen während emotionaler Höhepunkte",
              table: {
                timestamp: "Zeitstempel",
                trigger: "Auslöser",
                intensity: "Intensität",
                response: "Reaktion",
              },
            },
            fifth: {
              title: "Strategische Handlungspunkte",
              description:
                "Wir erstellen gezielte Punkte und umsetzbare Vorschläge basierend auf den in einer Sitzung erkannten emotionalen und verhaltensbezogenen Ereignissen.",
              table: {
                timestamp: "Zeitstempel",
                emotion: "Emotion",
                prompt: "Umsetzbarer Vorschlag",
                behavior: "Verhalten",
                persona: "Persona",
              },
            },
            sixth: {
              title: "Gruppierung emotionaler Intensität nach Themen",
              topic: "Thema",
              dominant: "Dominante Emotion",

              emotions: {
                sad: "Traurig",
                excited: "Aufgeregt",
                confused: "Verwirrt",
                disappointed: "Enttäuscht",
                scared: "Verängstigt",
              },

              dialog: {
                title: "Wie man den Intensitätswert liest",
                description:
                  "Der Prozentsatz zeigt an, wie stark und klar eine Emotion oder ein kognitiver Zustand gemessen wurde. Hohe Werte entstehen oft durch den {{text}}, bei dem die Textstimmung nonverbale Signale verstärkt.",
                zones: {
                  title: "Intensitätszonen",
                  low: {
                    title: "Niedrig",
                    presence: "Subliminale Präsenz",
                    description:
                      "Die Emotion ist nur schwach oder unterschwellig vorhanden. Dies entspricht dem normalen Gesprächsgrundwert.",
                  },
                  medium: {
                    title: "Mittel",
                    presence: "Moderate Präsenz",
                    description:
                      "Die Emotion ist moderat vorhanden. Dies entspricht dem normalen Gesprächsgrundwert.",
                  },
                  high: {
                    title: "Hoch",
                    presence: "Signifikante Aktivierung",
                    description:
                      "Starke Reaktionen, die eine bedeutende emotionale Aktivierung auslösen. Diese Themen sollten",
                    span: "besonders beachtet werden",
                  },
                },
              },
            },
            info: "Dieses Diagramm zeigt, wie sich Stress, Angst und Defensivverhalten über mehrere Sitzungen hinweg verändern. Ziel ist es, langfristige Fortschritte zu beobachten, nicht nur das, was in einem einzelnen Meeting passiert.",
          },
        },
        ux: {
          title: "UX und Produkt-Feedback",
        },
        manageSections: "Abschnitte verwalten",
        sessionLabel: "Sitzung",

        sessionTable: {
          status: {
            progress: "In Bearbeitung",
            completed: "Abgeschlossen",
            failed: "Fehlgeschlagen",
          },
          noAnalysis: "Keine Analyse verfügbar",
        },
        states: {
          error: {
            subtitle:
              "Klicke auf Aktualisieren, versuche es erneut oder aktiviere den Ereignisbeobachter erneut",
          },
        },
        intro: {
          welcome:
            "Willkommen auf der Sitzungsseite! Hier kannst du alle deine Sitzungen sehen und in jede einzelne navigieren, um sie anzusehen.",
          filter:
            "Verwende diese Filter, um bestimmte Sitzungen nach Datum, Status oder Dauer zu finden.",
          view: "Klicke auf eine Sitzung in der Tabelle, um ihre detaillierte Analyse anzusehen.",
        },
      },
      admin: {
        view: "Anzeigen",
        backToDashboard: "Zurück zum Dashboard",
        viewAria: "{{name}} anzeigen",
        selectValueAria: "Wählen Sie einen Wert",
        viewSelectedSections: "Ausgewählte Abschnitte anzeigen ({{count}})",
        keyInsights: "Wichtige Erkenntnisse",
        emotionalJourneyLabel: "Emotionale Reise",
        welcomeBack: "Willkommen zurück {{name}}",
        initializing: "SYSTEME WERDEN INITIALISIERT",
        testAdriAvatar: "Adri-Avatar testen",
        testSalesAvatar: "Verkaufs-Avatar testen",
        selectAvatars: "Einen Avatar auswählen",
        seeAvatars: "Avatare anzeigen",
        exportData: "Daten exportieren",
        exportCSV: "CSV exportieren",
        exporting: "Wird exportiert...",
        viewSessions: "Sitzungen anzeigen",
        viewStudents: "Studenten anzeigen",
        dateJoined: "Beitrittsdatum",
        lastSeen: "Zuletzt gesehen",
        viewActiveStudents: "Aktive Studenten anzeigen",
        activeStudentsDesc:
          "Dies sind Studenten, die in den letzten 7 Tagen Anrufe getätigt haben.",
        studentInsight: "Studenten-Einblick",
        reviewSubmittedTitle: "Bewertung eingereicht",
        reviewSubmittedDesc:
          "Ihre Bewertung wurde erfolgreich eingereicht. Vielen Dank für das Update.",
        callEndedTitle: "Ihr Anruf ist beendet.",
        callEndedDesc:
          "Bitte bewerten Sie die Qualität des Anrufs und geben Sie uns Ihr Feedback.",
        reviewPlaceholder: "Erzählen Sie uns von Ihrer Erfahrung...",
        reviewMaxChars: "Max. 500 Zeichen.",
        submit: "Senden",
        totalStudents: "Gesamtzahl Studenten",
        totalStudentsExplanation:
          "Gesamtzahl der registrierten Studenten im Laufe der Zeit. Dies hilft Ihnen, das Wachstum der Einschreibungen und die Bindung in den letzten Monaten zu verfolgen.",
        totalSessions: "Gesamtzahl Sitzungen",
        totalSessionsExplanation:
          "Gesamtzahl der von Studenten durchgeführten Übungssitzungen. Verwenden Sie dies, um das Engagement und die Nutzungstrends der Plattform zu bewerten.",
        activeStudents: "Aktive Studenten",
        activeStudentsExplanation:
          "Anzahl der Studenten, die sich im letzten Monat angemeldet und an Sitzungen teilgenommen haben. Dies hilft bei der Messung der Benutzerbindung und des Engagements.",
        studentsFound_one: "{{count}} Student gefunden",
        studentsFound_other: "{{count}} Studenten gefunden",
        studentActivityWeek: "Studentenaktivität über die Woche",
        weeklyEngagement: {
          note: "Gesamtminuten der Studentenaktivität pro Tag in der letzten Woche.",
          labels: {
            sessions: "Anzahl der Studenten-Anrufe",
            activity: "Gesamtaktivität",
          },
          title: "Wöchentliches Engagement",
          activity: "Aktivität",
          dialog: "Anzahl der in den letzten 7 Tagen getätigten Anrufe",
          table: {
            day: "Tag",
            session: "Sitzung",
            avgDuration: "Durchschn. Dauer",
            summary: "Zusammenfassung",
          },
        },
        occurrence: "Vorkommen",
        midCallLackFocus: "Mangelnde Konzentration mitten im Anruf",
        topicsDiscussed: "Diskutierte Themen",
        topTopicsDiscussed: "Top diskutierte Themen",
        viewDetails: "Details anzeigen",
        noEmotionData: "Keine Emotionsdaten gefunden.",
        frequency: "Häufigkeit",
        search: "Suchen",
        filters: {
          level: "Level",
          growthLevel: "Wachstums-Level",
          confidence: "Zuversicht",
          dateJoined: "Beitrittsdatum",
          lastSeen: "Zuletzt gesehen",
          last24Hours: "Letzte 24 Stunden",
          today: "Heute",
          yesterday: "Gestern",
          last7: "Letzte 7 Tage",
          last30: "Letzte 30 Tage",
          last90: "Letzte 90 Tage",
          last12mo: "Letzte 12 Monate",
          anyTime: "Jederzeit",
          moreThan12: "Vor mehr als 12 Monaten",
          custom: "Benutzerdefiniert",
          range0_19: "0 - 19",
          range20_39: "20 - 39",
          range40_59: "40 - 59",
          range60_79: "60 - 79",
          range80_100: "80 - 100",
        },
        proUser: "Pro-Benutzer",
        sessionsLabel: "Sitzungen:",
        lastCallLabel: "Letzter Anruf:",
        viewInsight: "Einblick anzeigen",
        breadcrumbs: {
          dashboard: "Dashboard",
        },
        emotionalStatesPageTitle: "Häufigste emotionale Zustände",
        emotionalStatesTableTitle: "Häufige emotionale Zustände",
        avgEmotionalTrend:
          "Durchschnittlicher emotionaler Trend im Zeitverlauf",
        allTime: "Gesamtzeit",
        trendLoadError: "Emotionaler Trend konnte nicht geladen werden.",
        noTrendData: "Keine Trenddaten verfügbar.",
        metrics: {
          confidence: "Zuversicht",
          focus: "Fokus",
          stress: "Stress",
          explanation: {
            confidence: "Zuversicht gemessen in den letzten Sitzungen.",
            focus: "Fokuslevel aggregiert aus Aufmerksamkeitssignalen.",
            stress: "Stressindikatoren aggregiert aus Stimme und Ausdrücken.",
          },
        },
        trendSuggestions: {
          studentsBreak: "20 Studenten in der Pause",
          peakConfidence: "Maximale Zuversicht freigeschaltet",
          topEmotion: "Top-Emotion: Angst",
        },
        table: {
          noResults: "Keine Ergebnisse für die ausgewählten Filter gefunden.",
          actions: "Aktionen",
          viewRow: "Zeile anzeigen",
          studentName: "Name des Studenten",
          studentEmail: "E-Mail des Studenten",
          dominantEmotion: "Dominierende Emotion",
          frequency: "Häufigkeit",
          topic: "Thema",
          topTopic: "Top-Thema",
          name: "Name",
          userType: "Benutzertyp",
          emotion: "Emotion",
          allLevels: "Alle",
          sessions: "Sitzungen",
          lastCall: "Letzter Anruf",
          userId: "Benutzer-ID",
          dateJoined: "Beitrittsdatum",
          lastSeen: "Zuletzt gesehen",
          totalCalls: "Gesamtzahl Anrufe",
          email: "E-Mail",
          percentStudents: "% Studenten",
          relatedEmotion: "Verwandte Emotion",
          lastDetected: "Zuletzt erkannt",
          studentLevel: "Studenten-Level",
          levelProgress: "Level-Fortschritt",
          lastSession: "Letzte Sitzung",
          viewStudent: "Student anzeigen",
          filters: {
            emotion: "Emotion",
            level: "Level",
            dateRange: "Datumsbereich",
            high: "Hoch",
            medium: "Mittel",
            low: "Niedrig",
            all: "Alle",
          },
        },
        deception: {
          loadError:
            "Fehler beim Laden der Daten zur Täuschungswahrscheinlichkeit",
          noData: "Keine Täuschungsereignisse gefunden.",
          matchTitle: "Übereinstimmungs-Vorkommen",
          matchDesc:
            "Die Worte des Sprechers wurden durch ständigen Augenkontakt, Nicken, aufrechte Haltung und einen festen Ton unterstützt, was eine Kohärenz zwischen verbalen und nonverbalen Signalen schuf und Glaubwürdigkeit bei relativ geringem Risiko suggerierte.",
          mismatchTitle: "Diskrepanz-Vorkommen",
          mismatchDesc:
            "Einige Momente zeigten leichte Anspannung, wie verschränkte Arme, aber es sind eher natürliche Gesten unter Konversationsdruck als Verheimlichung, wodurch das allgemeine Diskrepanz-Niveau relativ niedrig gehalten wird.",
          table: {
            type: "Typ",
            timestamp: "Zeitstempel",
            speech: "Sprache",
            facialExpression: "Mimik",
            bodyLanguage: "Körpersprache",
            confidenceGauge: "Zuversichtsanzeige",
          },
        },
        levels: {
          beginner: "Anfänger",
          intermediate: "Mittelstufe",
          advanced: "Fortgeschritten",
          pro: "Profi",
          beginnerPlural: "Anfänger",
        },
        progressDistribution: "Verteilung des Studentenfortschritts",
        progressBasedOnSessions:
          "Studentenfortschritt basierend auf abgeschlossenen Sitzungen",
        sessionsGt10: ">10 Sitzungen",
        sessionsGt100: ">100 Sitzungen",
        sessionsGt500: ">500 Sitzungen",
        deactivateDialog: {
          trigger: "Deaktivieren",
          title: "Bestätigen Sie die Deaktivierung",
          description:
            "Dies bedeutet, dass der Benutzer keinen Zugang zur Akademie oder zum Avatar hat, bis er reaktiviert wird",
          cancel: "Nein, Aktion abbrechen",
          confirm: "Ja, deaktivieren",
          success: "Benutzer deaktiviert",
          failed: "Fehler beim Deaktivieren des Benutzers",
        },
        deleteDialog: {
          trigger: "Löschen",
          title: "Bestätigen Sie das Löschen",
          description:
            "Dies bedeutet, dass alle Benutzerdaten dauerhaft gelöscht und nicht wiederhergestellt werden können.",
          cancel: "Nein, Aktion abbrechen",
          confirm: "Ja, löschen",
          success: "Benutzer gelöscht",
          failed: "Fehler beim Löschen des Benutzers",
        },
        xtm: {
          title: "Erweiterte Wahrheitsmatrix",
          flagsTitle: "Erweiterte Wahrheits-Flags",
          flagsDescription:
            "% der Übereinstimmungen und Diskrepanzen über Sitzungen hinweg",
          flagsNote:
            "Dieses Diagramm zeigt die Verteilung von Übereinstimmungen im Vergleich zu Diskrepanzen in den analysierten Sitzungen.",
          matches: "Übereinstimmungen",
          mismatches: "Diskrepanzen",
          date: "Datum",
          clearDates: "Daten löschen",
          filter: "Filter",
          filters: "Filter",
          time: "Zeit",
          clearAll: "Alles löschen",
          status: "Status",
          duration: "Dauer",
          statusOptions: {
            all: "Alle",
            completed: "Abgeschlossen",
            inProgress: "In Bearbeitung",
          },
          durationOptions: {
            all: "Alle",
            lt1: "< 1 Min.",
            m1_5: "1-5 Min.",
            m5_15: "5-15 Min.",
            gt15: "> 15 Min.",
          },
          searchPlaceholder: "Gespräche suchen...",
          applyFilters: "Filter anwenden",
          viewExtendedMatrix: "Erweiterte Wahrheitsmatrix anzeigen",
          errorLoading: "Fehler beim Laden der Sitzungen",
          sessionLabel: "Sitzung",
          insight: {
            viewInsight: "Einblick anzeigen",
            speechTranscript: "Sprachtranskription",
            insightTitle: "Titel des Einblicks",
            insight: "Beschreibung des Einblicks",
          },
          selectSections:
            "Wählen Sie Abschnitte zur Anzeige aus. Sie können später weitere hinzufügen",
          viewSelected: "Ausgewählte Abschnitte anzeigen ({{count}})",
          sales: {
            title: "Vertrieb und Einwandbehandlung",
            subtitle:
              "Wählen Sie Abschnitte zur Anzeige aus. Sie können später weitere hinzufügen",
          },
          selection: {
            title: "Analyse und Zusammenfassung der Konversation",
            subtitle:
              "Wählen Sie die anzuzeigenden Abschnitte aus, Sie können später weitere hinzufügen",
            confirmLabel: "Ausgewählte Abschnitte anzeigen ({{count}})",
            sections: {
              "1.1": {
                title: "Körpersprachen-Interpretation",
                description:
                  "Analysiert Haltung, Gesten und Bewegungsmuster, um Rückschlüsse auf Engagement, Anspannung oder Offenheit zu ziehen.",
              },
              "1.0": {
                title: "Tabelle der Körpersprache und Mimik",
                description:
                  "Verfolgt emotionale Intensität und Veränderungen im Zeitverlauf und signalisiert Schlüsselmomente wie Stressspitzen oder Stimmungswechsel.",
              },
              "1.2": {
                title: "Emotionserkennung",
                description:
                  "Erkennt emotionale Zustände anhand von Mimik wie Freude, Frustration oder Verwirrung im Zeitverlauf.",
              },
              "1.3": {
                title: "Objekt- und Umgebungsbewusstsein",
                description:
                  "Identifiziert Schlüsselobjekte, Werkzeuge oder Umgebungselemente, die während der Sitzung vorhanden oder verwendet wurden.",
              },
              "1.4": {
                title: "Visuelle Zusammenfassungen",
                description:
                  "Erstellt eine kurze, lesbare Zusammenfassung des nonverbalen Verhaltens des Benutzers anhand von Emotionen, Haltung und Objektsignalen aus der Sitzung.",
              },
              "1.5": {
                title: "Screenshot-basierte Feedback-Markierung",
                description:
                  "Speichert markierte Screenshots wichtiger emotionaler oder verhaltensbezogener Momente für eine schnelle Überprüfung oder Analyse.",
              },
              "2.2": {
                title: "Erkennung von Highlights und emotionalen Veränderungen",
                description:
                  "Verfolgt die emotionale Intensität und ihre Variationen im Zeitverlauf und markiert Schlüsselmomente wie Stressspitzen oder Stimmungswechsel.",
              },
              "2.3": {
                title: "Stärken, Lücken und Empfehlungen",
                description:
                  "Analysiert leistungsrelevantes Kommunikationsverhalten mit Bezug auf konkrete Momente im Gespräch.",
              },

              "2.4": {
                title: "Verhaltensbasierte Handlungsempfehlungen",
                description:
                  "Verwendet Verhaltens- und Emotionssignale, um umsetzbare Vorschläge zu generieren, die bei der Orientierung der nächsten Schritte oder Antworten helfen.",
              },
              "2.5": {
                title:
                  "PRO Extended Protocol mit visuellen und emotionalen Anmerkungen",
                description:
                  "Erstellt eine strukturierte Aufzeichnung der Sitzung mit Schichten von Emotionen, Verhalten, Highlights und Empfehlungen für eine detaillierte Überprüfung.",
              },
              "3.1": {
                title: "Lead-Scoring",
                description:
                  "Lead-Qualifizierung basierend auf Verhaltenshinweisen, Emotionen und Inhalt.",
              },
              "3.2": {
                title: "CRM-Tag-Zuweisung",
                description:
                  "Weist CRM-Tags basierend auf erkannten Gesten, Ton und Schlüsselwörtern zu.",
              },
              "3.3": {
                title: "Persona-Mapping",
                description:
                  "Ordnet Persona-Merkmale visuellen und verbalen Hinweisen zu.",
              },
              "3.4": {
                title: "Kontaktstatus-Aktualisierung",
                description:
                  "Aktualisiert den Kontaktstatus basierend auf dem Verhalten und den Ereignissen der Sitzung.",
              },
              "3.5": {
                title: "Auslöser für Follow-up-Automatisierung",
                description:
                  "Regeln und Auslöser für Follow-up-Automatisierungen basierend auf dem Verhalten.",
              },
              "4.1": {
                title: "Echtzeit-Erkennung von Kaufsignalen",
                description:
                  "Zeigt eine Zeitleiste von Signalen wie Lächeln, Nicken oder Tonwechseln an, die auf Kaufinteresse während der Konversation hinweisen.",
              },
              "4.3": {
                title: "Analyse von Einwänden nach dem Anruf",
                description:
                  "Erforscht Reibungspunkte durch den Vergleich dessen, was gesagt wurde, mit der Art und Weise, wie es gesagt wurde, unter Verwendung der Diskrepanzerkennung zwischen Ton und Mimik.",
              },
              "4.4": {
                title: "Personalisierte Follow-up-Workflows",
                description:
                  "Zeigt vorgeschlagene Follow-up-Sequenzen an, die auf die Persona, Einwände und das emotionale Profil jedes Kontakts zugeschnitten sind.",
              },
              "7.1": {
                title: "Erkennung von Stress, Angst oder Defensivverhalten",
                description:
                  "Identifiziert Anzeichen von Stress, Angst oder defensiven Reaktionen während einer Sitzung mithilfe von Haltung, Ausdruck, Tonfall und Sprachhinweisen.",
              },
              "7.2": {
                title: "Kartierung emotionaler Muster während der Sitzung",
                description:
                  "Verfolgt die Intensität und Art von Emotionen im Laufe der Zeit, um wiederkehrende Muster, Eskalationspunkte und Momente der Erleichterung aufzudecken.",
              },
              "7.3": {
                title: "Langfristiges visuell-emotionales Tracking",
                description:
                  "Analysiert Trends über mehrere Sitzungen hinweg, um Veränderungen der emotionalen Stabilität, Ausdruckskraft und Intensität in Bezug auf Themen zu messen.",
              },
              "7.4": {
                title: "Strategische Handlungspunkte",
                description:
                  "Erzeugt gezielte Punkte und Folgefragen für Therapeuten auf Grundlage der in einer Sitzung aufgezeichneten emotionalen und verhaltensbezogenen Ereignisse.",
              },

              "7.5": {
                title:
                  "Gruppierung emotionaler Intensität über verschiedene Themen hinweg",
                description:
                  "Berechnet die durchschnittliche emotionale Intensität für jedes Thema und hebt diejenigen hervor, die konsequent starke emotionale Reaktionen hervorrufen.",
              },
            },
          },
          sections: {
            deceptionProbability: "Täuschungswahrscheinlichkeit",
            deceptionProbabilityDesc:
              "Identifiziert Anzeichen von Stress, Angst oder defensiven Reaktionen während einer Sitzung mithilfe von Haltung, Ausdruck, Tonfall und Sprachhinweisen.",
            hiddenEmotions: {
              title: "Verborgene Emotionen",
              table: {
                type: "Typ",
                timestamp: "Zeitstempel",
                speech: "Sprache",
                facialExpression: "Mimik",
                bodyLanguage: "Körpersprache",
                note: "Beobachtung",
                highlightedWords: "Hervorgehobene Wörter",
                seeSpeech: "Sprache anzeigen",
                leakage: "Leckage (%)",
              },
              leakageScore: "Leckage-Score",
              peak: {
                title: "Peak-Diskrepanz-Karte",
                desc: "Hebt Momente hervor, in denen verbale und nonverbale Hinweise nicht übereinstimmen.",
              },
            },
            hiddenEmotionsDesc:
              "Verfolgt die Intensität und Art der Emotion im Laufe der Zeit, um wiederkehrende Muster, Eskalationspunkte und Momente der Erleichterung aufzudecken.",
            stressConfidence: "Stress/Zuversichts-Dynamik",
            stressConfidenceDesc:
              "Analysiert Trends über mehrere Sitzungen hinweg, um Veränderungen der emotionalen Stabilität, Ausdruckskraft und Intensität in Bezug auf Themen zu messen.",
            objectionAuthenticity: "Authentizität von Einwänden",
            objectionAuthenticityDesc:
              "Bewertet die Authentizität von Einwänden durch die Analyse verbaler und nonverbaler Hinweise während der gesamten Konversation.",
          },
          training: {
            title: "Schulung und Lernen",
            selectSections:
              "Wählen Sie Abschnitte zur Anzeige aus. Sie können später weitere hinzufügen",
            selection: {
              confirmLabel: "Ausgewählte Abschnitte anzeigen ({{count}})",
              sections: {
                "8.1": {
                  title: "Echtzeit-Erkennung von Kaufsignalen",
                  description:
                    "Erkennt subtile verbale und nonverbale Hinweise, die oft mit der Kaufabsicht einhergehen, damit Sie im Moment handeln können.",
                },
                "8.2": {
                  title: "Verstärkung positiver Signale",
                  description:
                    "Hebt positive Engagement-Signale hervor und verstärkt sie, um zu erkennen, wann die Beziehung am stärksten ist.",
                },
                "8.3": {
                  title: "Techniken zur Abschwächung von Einwänden",
                  description:
                    "Praktische Phrasen und Verhaltensanpassungen, um Widerstand zu reduzieren und Gespräche voranzutreiben.",
                },
                "8.4": {
                  title: "Abschlüsse und Test-Prompts",
                  description:
                    "Vorschläge für Prompts und Timing-Hinweise, die helfen, einen natürlichen Abschluss oder eine Zusage zu steuern.",
                },
                "8.5": {
                  title: "Verkaufsfokussierte emotionale Kalibrierung",
                  description:
                    "Empfehlungen zur Anpassung des Tonfalls und des Tempos, um den emotionalen Zuständen des Käufers zu entsprechen und die Ergebnisse zu verbessern.",
                },
              },
            },
          },
          objection: {
            loadError: "Fehler beim Laden der Einwand-Authentizität",
            table: {
              type: "Typ",
              timestamp: "Zeitstempel",
              speech: "Sprache",
              facialExpression: "Mimik",
              bodyLanguage: "Körpersprache",
              note: "Hinweis",
            },
          },
          stress: {
            title: "Tabelle zur Stress/Zuversichts-Erkennung",
            desc: "Hervorgehobene Momente der Unsicherheit beim Sprechen vs. Mimik-Unsicherheit",
            loadError: "Fehler beim Laden der Stressanalyse",
            legend: {
              stress: "Stress",
              confidence: "Zuversicht",
            },
            table: {
              type: "Typ",
              timestamp: "Zeitstempel",
              speech: "Sprache",
              facialExpression: "Mimik",
              bodyLanguage: "Körpersprache",
              intensity: "Intensität",
            },
            chartTitle: "Stress/Zuversichts-Erkennung",
          },
          deception: {
            loadError:
              "Fehler beim Laden der Daten zur Täuschungswahrscheinlichkeit",
            noData: "Keine Täuschungsereignisse gefunden.",
            matchTitle: "Übereinstimmungs-Vorkommen",
            highlightedWords: "Hervorgehobene Wörter",
            matchDesc:
              "Die Worte des Sprechers wurden durch ständigen Augenkontakt, Nicken, aufrechte Haltung und einen festen Ton unterstützt, was eine Kohärenz zwischen verbalen und nonverbalen Signalen schuf und Glaubwürdigkeit bei relativ geringem Risiko suggerierte.",
            mismatchTitle: "Diskrepanz-Vorkommen",
            mismatchDesc:
              "Einige Momente zeigten leichte Anspannung, wie verschränkte Arme, aber es sind eher natürliche Gesten unter Konversationsdruck als Verheimlichung, wodurch das allgemeine Diskrepanz-Niveau relativ niedrig gehalten wird.",
            mismatch: "Diskrepanz",
            table: {
              type: "Typ",
              note: "Hinweis",
              actions: "Aktionen",
              timestamp: "Zeitstempel",
              speech: "Sprache",
              reasoning: "Begründung",
              seeReasoning: "Begründung anzeigen",
              highlightedWords: "Hervorgehobene Wörter",
              seeSpeech: "Sprache anzeigen",
              facialExpression: "Mimik",
              bodyLanguage: "Körpersprache",
              confidenceGauge: "Zuversichtsanzeige",
            },
          },
          authenticity: {
            title: "Authentizität des Einwands",
            desc: "Hervorgehobene Momente des verbalen Einwands vs. Gesichts-/Körpersprache",
            loadError: "Fehler beim Laden der Authentizitätsdaten",
            noData: "Keine Authentizitätsereignisse gefunden.",
            table: {
              type: "Typ",
              timestamp: "Zeitstempel",
              speech: "Sprache",
              facialExpression: "Mimik",
              bodyLanguage: "Körpersprache",
              note: "Beobachtung",
            },
          },
          therapy: {
            title: "Therapie, Coaching und mentale Prozesse",
            subtitle:
              "Wählen Sie die anzuzeigenden Abschnitte aus, Sie können später weitere hinzufügen",
            sections: {
              "7.1": {
                title: "Erkennung von Stress, Angst oder Defensivverhalten",
                graph: {
                  stress: "Stress",
                  anxiety: "Angst",
                  defensive: "Defensivverhalten",
                  intensity: "Intensität",
                },
              },
              "7.2": {
                title: "Kartierung emotionaler Muster im Verlauf einer Sitzung",
                subtitle:
                  "Verfolgt die Intensität und Art von Emotionen im Laufe der Zeit, um wiederkehrende Muster, Eskalationspunkte und Momente der Erleichterung aufzudecken.",
              },
              "7.3": {
                title: "Langfristiges Feedback zu Emotionen und Zuversicht",
                subtitle:
                  "Zeigt die Verteilung der Emotionen über die Sitzungen hinweg",
                view: "Weitere Details anzeigen",
                summary: "Sitzungszusammenfassung",
              },
              "7.4": {
                title: "Echtzeit-Avatar-Reaktionen bei emotionalen Höhepunkten",
                table: {
                  timestamp: "Zeitstempel",
                  trigger: "Auslöser",
                  intensity: "Intensität",
                  response: "Reaktion",
                },
              },
              "7.0": {
                title: "Vorgeschlagene Prompts nach der Sitzung",
                table: {
                  timestamp: "Zeitstempel",
                  emotion: "Emotion",
                  prompt: "Vorgeschlagener Prompt",
                },
              },
              "7.5": {
                title: "Gruppierung emotionaler Intensität nach Themen",
                topic: "Thema",
                emotions: {
                  sad: "Traurig",
                  excited: "Aufgeregt",
                  confused: "Verwirrt",
                  dissapointed: "Enttäuscht",
                  scared: "Verängstigt",
                },
              },
            },
          },
        },
      },
      conversation: {
        detail: {
          emotional: {
            title: "2.2 Emotionale und kognitive Höhepunkte und Veränderungen",
            desc: "Verfolgt emotionale Veränderungen, um Schlüsselmomente des Engagements zu identifizieren.",
            error: "Fehler beim Laden der emotionalen Höhepunkte",
            noData: "Keine Daten zu emotionalen Höhepunkten verfügbar",
          },
          needs: {
            title: "2.3 Extraktion von Bedürfnissen, Einwänden, Ideen",
            desc: "Klassifiziert und priorisiert wichtige Punkte aus der Konversation.",
            loading: "Daten werden geladen...",
            error: "Fehler beim Laden der Daten",
            table: {
              needs: "Stärken",
              objections: "Lücken",
              ideas: "Empfehlungen",
            },

            noData: "Keine Daten verfügbar",
            mobile: {
              needs: "Bedürfnisse",
              noNeeds: "Keine Bedürfnisse identifiziert",
              objections: "Einwände",
              noObjections: "Keine Einwände identifiziert",
              ideas: "Ideen",
              noIdeas: "Keine Ideen identifiziert",
            },
          },
          followup: {
            title: "2.4 Empfehlungen für das Follow-up",
            loading: "Follow-up-Empfehlungen werden geladen...",
            error: "Fehler beim Laden der Follow-up-Empfehlungen",
            finalSentiment: "Endgültige Stimmung",
            bodyLanguage: "Zusammenfassung der Körpersprache",
            recommendedAction: "Empfohlene Aktion",
            detailedRecommendation: "Detaillierte Empfehlung",
          },
          protocol: {
            loading: "Protokolldaten werden geladen...",
            error: "Fehler beim Laden der Protokolldaten",
          },
        },
      },
      table: {
        summary: "Zusammenfassung",
        timestamp: "Zeitstempel",
        objectDetected: "Erkanntes Objekt",
        behaviorTag: "Verhaltens-Tag",
        loading: "Wird geladen...",
        failedToLoadBehavior: "Verhaltensdaten konnten nicht geladen werden",
        noBehaviorData: "Keine Verhaltensdaten verfügbar",
        insight: "Einblick",
      },
      pagination: {
        previous: "Zurück",
        next: "Weiter",
        showing: "Wird angezeigt",
        to: "bis",
        of: "von",
        result: "Ergebnis",
        results: "Ergebnissen",
        first: "Erste",
        last: "Letzte",
      },
      mobile: {
        page: "Seite",
      },
      student: {
        viewYourInsights: "Ihre Einblicke anzeigen",
        viewExtendedTruthMatrix: "Extended Truth Matrix anzeigen",
        endCall: {
          title: "Ihr Anruf ist beendet",
          subtitle:
            "Bitte bewerten Sie die Qualität des Anrufs und geben Sie uns Ihr Feedback",
          backToDashboard: "Zurück zum Dashboard",
          placeholder: "Erzählen Sie uns von Ihrer Erfahrung...",
          maxChars: "Max. 500 Zeichen.",
          submit: "Senden",
        },
        weeklyEngagement: {
          title: "Ihre Aktivität im Laufe der Woche",
          yAxisLabel: "Gesamtzahl der Sitzungen",
          chartArea: "Ihre Sitzungen an diesem Tag",
        },
        topTopics: {
          frequency: "Häufigkeit: {{count}}",
          mentions: "Dieses Thema wurde {{count}}-mal erwähnt",
          date: "Datum: {{value}}",
          topic: "Hauptthema: {{topic}}",
          title: "Am häufigsten diskutierte Themen",
          common: "Häufige Emotion",
          sessionHeading: "Sitzungen, in denen dieses Thema erwähnt wurde",
          summary: "Zusammenfassung",
          conversationAnalysis: "Gesprächsanalyse für die Sitzung anzeigen",
          emotionalAnalysis: "Emotionale Analyse für die Sitzung anzeigen",
        },
        topEmotions: {
          title: "Top-Emotionen",
          subtitle: "Häufigkeit",
          last7: "Letzte 7 Sitzungen",
          last14: "Letzte 14 Sitzungen",
          hover:
            "Fahren Sie mit der Maus über eine Sitzung, um Details anzuzeigen",
          emotions: "Erlebte Emotionen",
          data: "Daten der letzten {{count}} Sitzungen",
          noData: "Keine Sitzungen gefunden",
          chartSubtitle:
            "Hier finden Sie eine Reihe von 2 bis 5 Emotionen, die während der Sitzung erlebt wurden.",
          noSessionOption:
            "Nicht genügend Sitzungsdaten für die Anzeige dieses Zeitraums vorhanden.",
          lastCount: "Letzte {{count}} Sitzungen",
          default: {
            happy: "Glücklich",
            calm: "Ruhig",
            confused: "Verwirrt",
          },
        },
        topChallenges: {
          title: "Größte Herausforderungen",
          mentioned:
            "Sitzungen, in denen diese Herausforderungen festgestellt wurden",
        },

        deactivated: {
          title: "Ihr Konto wurde deaktiviert",
          subtitle:
            "Diese Aktion wurde vom Administrator Ihrer Akademie durchgeführt",
          list: {
            title: "Was Sie tun können:",
            contact:
              "Kontaktieren Sie den Administrator Ihrer Akademie für weitere Informationen",
            appeal:
              "Wenn Sie glauben, dass dies ein Fehler ist, können Sie beim Administrator Ihrer Akademie Berufung einlegen",
          },
          button: "Administrator kontaktieren",
          login: "Zum Login gehen",
        },
        viewWhistleBlower: "Extended Whistleblower Anzeigen",
        topTopicsSummary:
          "Dieser Abschnitt hebt Ihre am häufigsten diskutierten Themen hervor, jene, die mehr als einmal erscheinen.",
        viewSessions: "Sitzungen anzeigen",
        viewSession: "Sitzung anzeigen",
        testAvatar: "Avatar testen",
        close: "Schließen",
        moreInfo: "Verwirrt? Klicke hier",
        startSession: "Neue Sitzung starten",
        difficultyDeadlines: "Schwierigkeiten mit Fristen",
        focusTimeManagement: "Fokus: Zeitmanagement",
        highStressLevels: "Hohes Stresslevel",
        focusStressManagement: "Fokus: Stressbewältigung",
        avgConfidence: "Durchschnittliche Zuversicht",
        moreThan10Sessions: ">10 Sitzungen",
        avgFocus: "Durchschnittlicher Fokus",
        distracted: "Abgelenkt",
        milestoneBadges: "Meilenstein-Abzeichen",
        strongOpener: "Starker\nEröffner",
        confidenceThreshold: ">70% Zuversicht",
        effectiveNegotiator: "Effektiver\nVerhandler",
        negotiationThreshold: ">70% Verhandlungsgeschick",
        emotionalJourneyTitle: "Emotionale Reise über die Sitzungen hinweg",
        emotionalJourneyError:
          "Wir konnten die emotionale Reise nicht laden. Bitte überprüfen Sie Ihre Verbindung und versuchen Sie es erneut.",
        topChallengesError:
          "Wir konnten die größten Herausforderungen und Themen nicht laden. Bitte versuchen Sie es erneut.",
        weeklyEngagementError:
          "Wir konnten die wöchentliche Beteiligung nicht laden. Bitte versuchen Sie es erneut.",
        milestonesError:
          "Wir konnten die Meilenstein-Abzeichen nicht laden. Bitte versuchen Sie es erneut.",
        retry: "Erneut versuchen",
        noDataFound: "Keine Daten gefunden",
        focus: "Fokus",
        topChallengesData: {
          title: "Größte Herausforderungen",
          subtitle: "Vorkommen",
          suggestion: "Vorschlag",
        },
        topTopicsData: {
          title: "Top-Themen",
          subtitle: "Häufigkeit",
        },
        emotionalJourneySummary:
          "Dieses Diagramm zeigt, wie sich Ihr Fokus oder Engagement im Laufe der Sitzungen entwickelt hat.",
        milestonesSummary:
          "Abzeichen heben Meilensteine hervor, die durch konsequenten Fortschritt und Leistung erreicht wurden.",
        weeklyEngagementSummary:
          "Ihre wöchentliche Beteiligung fasst die Sitzungsaktivität und die Erfolgsserie zusammen, um Sie motiviert zu halten.",
        weeklyStreak: "Sie sind seit 7 Tagen in Folge aktiv",
        topChallengesSummary:
          "Ihre häufigsten Herausforderungen aus Ihren letzten Sitzungen, zusammen mit Vorschlägen, die Ihnen helfen, diese zu verbessern und zu überwinden.",
        averageEmotionsTitle: "Top-Emotionen",
        averageEmotionsSummary:
          "Diese Diagramme heben Ihre drei häufigsten Emotionen im Laufe der Sitzungen hervor.",
        mismatch: {
          title: "Inkongruenzen",
          headers: {
            deception: "Täuschungswahrscheinlichkeit",
            stress: "Stress / Zuversicht",
            authenticity: "Authentizität von Einwänden",
            hidden: "Verborgene Emotionen",
          },
          select: {
            five: "Letzte 5 Anrufe",
            ten: "Letzte 10 Anrufe",
            all: "Alle Anrufe",
            four: "Letzte 4 Anrufe",
            three: "Letzte 3 Anrufe",
            two: "Letzte 2 Anrufe",
            one: "Letzter Anruf",
          },
          footer:
            "Maximalwert = 50. Klicken Sie auf 'Mehr Informationen', um alle Details in der vollständigen Erweiterten Matrix anzuzeigen",
        },
      },
      auth: {
        creating: "Konto wird erstellt...",
        signup: "Registrieren",
        starting: "Wird gestartet...",
        login: {
          title: "Neural Link Login",
          signingIn: "Anmeldung läuft...",
          submit: "Anmelden",
          noAccount: "Sie haben noch kein Konto?",
        },
        forgotPassword: {
          title: "Passwort vergessen?",
          sending: "Wird gesendet...",
          sent: "Der Link zum Zurücksetzen des Passworts wurde an Ihre E-Mail gesendet",
          failed:
            "Anweisungen zum Zurücksetzen konnten nicht gesendet werden, bitte versuchen Sie es erneut",
        },
        signupPage: {
          title: "Neural Link erstellen",
          haveAccount: "Sie haben bereits ein Konto?",
        },
        verify: {
          title: "E-Mail verifizieren",
          titleVerified: "E-Mail verifiziert",
          verifiedRedirecting: "E-Mail verifiziert. Weiterleitung...",
          invalidLink:
            "Ungültiger oder abgelaufener Verifizierungslink. Bitte fordern Sie einen neuen an.",
          resent:
            "Verifizierungs-E-Mail gesendet. Bitte überprüfen Sie Ihren Posteingang.",
          resendFailed:
            "Verifizierungs-E-Mail konnte nicht gesendet werden. Bitte versuchen Sie es später erneut.",
          sentIntro: "Wir haben einen Verifizierungslink an",
          openToActivate: "Öffnen Sie ihn, um Ihr Konto zu aktivieren.",
          resend: "E-Mail erneut senden",
          refreshButton: "Bereits verifiziert – Aktualisieren",
          wrongEmailQuestion: "Falsche E-Mail?",
          createAgain: "Neu erstellen",
          signIn: "Anmelden",
          verifiedDesc: "Ihre E-Mail ist verifiziert. Sie können fortfahren.",
          goDashboard: "Zum Dashboard gehen",
        },
        redirect: {
          admin:
            "Hallo, es sieht so aus, als würden Sie versuchen, sich mit einer als Administrator registrierten E-Mail anzumelden. Sie befinden sich derzeit auf der für Studenten vorgesehenen Website. Bitte verwenden Sie das Admin-Dashboard, um auf Administratorfunktionen zuzugreifen.",
          student:
            "Hallo, es sieht so aus, als würden Sie versuchen, sich mit einer als Student registrierten E-Mail anzumelden. Sie befinden sich derzeit auf der für Administratoren vorgesehenen Website. Bitte verwenden Sie das Studentenportal, um auf Studentfunktionen zuzugreifen.",
          studentButton: "Zum Studentenportal gehen",
          adminButton: "Zum Admin-Dashboard gehen",
        },
        timezone: "Zeitzone",
      },
      common: {
        email: "E-Mail-Adresse",
        password: "Passwort",
        insight: "Einblick",
        displayName: "Anzeigename",
        confirmPassword: "Passwort bestätigen",
        showPassword: "Passwort anzeigen",
        hidePassword: "Passwort verbergen",
        placeholderEmail: "ihre@firma.de",
        loading: "Wird geladen...",
        noData: "Keine Daten verfügbar",
        save: "Speichern",
        cancel: "Abbrechen",
        close: "Schließen",
        delete: "Löschen",
        summary: "Zusammenfassung anzeigen",

        refresh: "Daten aktualisieren",
        refreshing: "Aktualisiere...",
        filterByCategory: "Nach Kategorie filtern",
        filterByEmotions: "Nach Emotionen filtern",
        filterButtons: {
          select: "Alle auswählen",
          clear: "Alle löschen",
        },
      },
      account: {
        tabs: {
          account: "Konto",
          security: "Sicherheit",
        },
        logout: "Abmelden",
        walkthrough: {
          start: "Dashboard-Tour starten",
          skip: "Tour überspringen",
          previous: "Zurück",
          next: "Weiter",
          finish: "Tour beenden",
          dashboard: {
            intro: {
              title: "Willkommen in deinem Dashboard",
              description:
                "Lass uns eine kurze Tour machen, um dir den Einstieg in all die großartigen Funktionen zu erleichtern, die dir zur Verfügung stehen",
            },
            header: {
              title: "Deine Nutzungsstatistiken",
              description:
                "Hier kannst du deine Testminuten verfolgen, sehen wie viel Zeit du genutzt hast und deinen Fortschritt überwachen. Behalte deine verbleibenden Minuten im Blick!",
            },
            startCall: {
              title: "Neue Sitzung starten",
              description:
                "Tippe, um deine Onioko-Umgebung zu betreten. Dein Stiller Beobachter enthüllt, was dir entgeht. Dein Performance Coach stellt deine Kommunikationsweise auf die Probe.",
              extra: "1 Sitzung = schärfere Wahrnehmung, stärkere Präsenz",
            },
            insights: {
              title: "Deine Insights",
              description:
                "Sieh dir deine tiefen Insights an — hier endet die Illusion.",
              extra:
                "Dein Whistle-blower und die Extended Truth Matrix enthüllen emotionale Brüche, Stärken und Muster hinter deiner Performance. Alles entschlüsselt durch dein Silent Oculus",
            },
            emotionalJourney: {
              title: "Emotionale Reise",
              description:
                "Verfolge deine emotionalen Muster während Gesprächen. Dieses Diagramm zeigt, wie sich deine Emotionen im Laufe der Zeit entwickeln und hilft dir, deinen Kommunikationsstil besser zu verstehen",
            },
            studentCard: {
              title: "Dein Wachstumslevel",
              description:
                "Überwache dein Wachstumslevel basierend auf deinen Sitzungen. Starte neue Sitzungen, um deine Fähigkeiten zu verbessern und höhere Level zu erreichen",
            },
            milestoneBadges: {
              title: "Meilenstein-Abzeichen",
              description:
                "Verdiene Abzeichen, wenn du wichtige Meilensteine auf deinem Lernweg erreichst. Diese Abzeichen würdigen deinen Fortschritt und deine Leistungen",
            },
            coreSkills: {
              title: "Mismatch-Analyse",
              description:
                "Greife schnell auf die wichtigsten Mismatch-Analysen zu, um Verbesserungsmöglichkeiten in deiner Kommunikation zu identifizieren",
            },
            weeklyEngagement: {
              title: "Wöchentliche Aktivität",
              description:
                "Verfolge deine wöchentliche Aktivität und bleibe motiviert, eine konstante Lernroutine aufrechtzuerhalten",
            },
            progressEngagement: {
              title: "Top-Themen & Herausforderungen",
              description:
                "Entdecke die am häufigsten besprochenen Themen und Herausforderungen aus deinen letzten Sitzungen, zusammen mit Vorschlägen zur Verbesserung",
            },
            end: {
              title: "Alles bereit!",
              description:
                "Du kannst diese Tour jederzeit neu starten, indem du oben in der Navigation auf die Hilfe-Schaltfläche klickst. Viel Erfolg beim Lernen!",
            },
          },
        },

        dialogTitle: "Konto",
        firstName: {
          label: "Vorname",
          placeholder: "Ihr Name",
        },
        email: {
          label: "E-Mail-Adresse",
          placeholder: "hans@beispiel.de",
        },
        timezone: {
          label: "Zeitzone",
          placeholder: "Wähle deine Zeitzone",
          description: "Deine aktuelle Zeitzone ist ",
          search: "Suche nach deiner Zeitzone...",
        },

        profilePicture: {
          title: "Profilbild",
          maxSize: "Maximal 5 MB",
          acceptedTypes: "Akzeptierte Typen: JPG, PNG, JPEG.",
          uploading: "Wird hochgeladen...",
          uploadProgress: "{{progress}}%",
          uploadSuccess: "Profilbild aktualisiert",
          uploadFailed: "Fehler beim Hochladen des Bildes",
          unsupportedTypeTitle: "Nicht unterstützter Dateityp",
          unsupportedTypeDesc: "Bitte laden Sie ein JPG- oder PNG-Bild hoch.",
          fileTooLargeTitle: "Datei zu groß",
          fileTooLargeDesc: "Die maximal zulässige Größe beträgt 5 MB.",
        },
        save: {
          saving: "Wird gespeichert...",
          uploading: "Wird hochgeladen {{progress}}%...",
          saveChanges: "Änderungen speichern",
          accountUpdated: "Konto aktualisiert",
          saveFailed: "Änderungen konnten nicht gespeichert werden",
        },
        security: {
          title: "Sicherheit",
          prevPasswordLabel: "Geben Sie Ihr altes Passwort ein",
          newPasswordLabel: "Geben Sie Ihr neues Passwort ein",
          confirmPasswordLabel: "Bestätigen Sie Ihr neues Passwort",
          showPassword: "Passwort anzeigen",
          hidePassword: "Passwort verbergen",
          passwordsMismatch: "Passwörter stimmen nicht überein.",
          enterPrevPasswordToast: "Geben Sie Ihr altes Passwort ein",
          fillNewConfirmToast:
            "Füllen Sie das neue Passwort und die Bestätigung aus",
          mismatchToast: "Neues Passwort und Bestätigung stimmen nicht überein",
          noEmailToast: "Der E-Mail-Adresse ist kein Konto zugeordnet",
          resetEmailSent: "E-Mail zum Zurücksetzen gesendet",
          resetEmailDesc:
            "Überprüfen Sie Ihren Posteingang, um die Änderung zu bestätigen.",
          resetFailed: "Fehler beim Senden der E-Mail",
          confirmButton: "Passwortänderung bestätigen",
        },
      },
      card: {
        title: "Wachstumslevel",
        session: "Neue Sitzung starten",
      },
      call: {
        meetingFailed: "Fehler beim Laden des Meetings",
        goHome: "Zur Startseite gehen",
        retry: "Erneut versuchen",
        ended: "Dein Anruf ist beendet, deine Sitzung wird verarbeitet",
        goXTM: "Zur Erweiterten Wahrheitsmatrix gehen",
        leaveConfirm:
          "Sie haben ein aktives Meeting. Möchten Sie wirklich gehen? Das Meeting wird beendet.",
        endErrorTitle: "Fehler beim Beenden des Gesprächs",
        endErrorDesc:
          "Es gab ein Problem beim Beenden des Gesprächs. Bitte versuchen Sie es erneut.",
        joiningAs: "Tritt bei als {{name}}",
        extendedAvatarAwaits: "ADRIS ERWEITERTER AVATAR WARTET",
        readyToJoin: "Bereit zum Beitreten?",
        joinNow: "Jetzt beitreten",
        changeLayout: "Layout ändern",
        layout: {
          spotlight: "Spotlight",
          sideBySide: "Nebeneinander",
          grid: "Raster",
        },
        linkCopiedTitle: "Link kopiert!",
        linkCopiedDesc:
          "Der Gesprächslink wurde in Ihre Zwischenablage kopiert.",
        failedToLoadDesc:
          "Das Gespräch konnte nicht geladen werden. Überprüfen Sie den Link und versuchen Sie es erneut.",
      },
      persona: {
        title: "Persona",
        description:
          "Diese Personas beeinflussen die generierten Erkenntnisse. Wähle diejenige, die am besten zu deinem Kontext passt.",
        options: {
          coach: "Coach",
          salesPerson: "Verkäufer",
          ceo: "CEO",
          speaker: "Redner",
        },
      },
    },
  },
} as const;

export function setupI18n() {
  if (!i18n.isInitialized) {
    i18n.use(initReactI18next).init({
      resources,
      lng: saved || fallbackLng,
      fallbackLng,
      interpolation: { escapeValue: false },
    });
  }
  return i18n;
}

export async function setLanguage(lng: string): Promise<void> {
  await i18n.changeLanguage(lng);
  try {
    localStorage.setItem(storageKey, lng);
  } catch {
    /* ignore */
  }
}

export default i18n;

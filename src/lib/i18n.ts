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
      avatar: {
        testAdriAvatar: "Test Adri's Avatar",
        testSalesAvatar: "Test Sales Avatar",
      },
      app: {
        brand: "KASTEL - XA",
        login: "Login",
        signup: "Sign Up",
        signout: "Sign out",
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
              t1: "Summary of spoken + observed behavior",
              t2: "Detection of emotional highlights and shifts",
              t3: "Extraction of needs, objections, ideas",
              t4: "Behavioral-based advice recommendations",
              t5: "Auto-generated protocol with visual/emotional annotations",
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
        exportData: "Export Data",
        hero: {
          badge: "Now: Extended Truth Matrix",
          title: "Meet Extended-Adri Avatar",
          subtitle:
            "An AI-powered avatar of Adri that coaches you in marketing, sales, and performance with extensive insights that make learning feel alive.",
          altInterface: "Adri AI Avatar Interface",
        },
        features: {
          title: "Why choose Adri Avatar",
          subtitle:
            "Students across Adri’s academy are already using the avatar to boost confidence, close more sales, and stay motivated. Here’s what they’re saying about their experience.",
          loveTitle: "Why Students Love It",
          testimonial1:
            "'The confidence and insights helped me land a client.'",
          testimonial2:
            "'I never thought I could achieve this level of success.'",
          items: {
            personalized: {
              title: "Personalized Sales Coaching",
              desc: "Negotiate, role-play, and practice closing deals.",
            },
            emotional: {
              title: "Emotional Awareness",
              desc: "Detects confidence dips, hesitation, and growth patterns",
            },
            dashboard: {
              title: "Growth Dashboard",
              desc: "Waveforms, progress rings, badges, and performance insights.",
            },
            always: {
              title: "Always Available",
              desc: "A 24/7 coach that never misses your questions.",
            },
            gamified: {
              title: "Gamified Learning",
              desc: "Earn badges, track levels, and stay motivated.",
            },
          },
        },
        how: {
          pill: "JOURNEY",
          title: "How it works",
          subtitle: "3 Key Steps",
          steps: {
            1: {
              step: "STEP 1",
              title: "Talk to Adri's Avatar",
              desc: "Ask about strategy, sales, or personal growth anytime, 24/7",
            },
            2: {
              step: "STEP 2",
              title: "Get Advanced Feedback",
              desc: "The Avatar analyzes your confidence, focus, and financialities",
            },
            3: {
              step: "STEP 3",
              title: "Track Your Growth",
              desc: "Visual dashboards show progress, insights, and new milestones",
            },
          },
        },
        newsletter: {
          title: "Join our newsletter",
          subtitle: "Keep up to date with everything from Adri",
          placeholder: "Enter your email",
          subscribe: "Subscribe",
        },
        footer: {
          privacy: "Privacy Policy",
          terms: "Terms and Conditions",
          copyright: "© {{year}} Exideus • All rights reserved",
        },
        academy: {
          pill: "Academy",
          title: "Learn how to make great sales at our academy",
          subtitle:
            "Join the pioneers of personalized relationship & AI-driven academy",
          cta: "JOIN ADRI'S ACADEMY",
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
        conversationAnalysis: { title: "Conversation Analysis and Summary", sections: {
            2.5: {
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
        } 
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
                title: "Detection summary"
            }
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
                  agreementType: "Agreement",
                  confidencePercent: "Confidence",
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
          title: "Therapy, Coaching & Mental Processes",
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
              }
            },
            second: {
              title: "Mapping Emotional Patterns Throughout a Session",
              subtitle:
                "Tracks emotional intensity and type over time to reveal recurring patterns, escalation points, and moments of relief.",
            },
            third: {
              title: "Long-Term Emotion & Confidence Feedback",
              subtitle: "Showing emotion distribution across sessions",
              view: "View more details",
              summary: "Session summary",
              table: {
                sessions: "Sessions",
                date: "Date",
                duration: "Duration",
                peakEmotion: "Peak Emotion",
                avgConfidence: "Avg Confidence",
                perSession: "Average confidence per session",
                intensity: "Intensity",
              },
              filters: {
                allEmotions: "All emotions",
                lastSessions: "Last {{count}} sessions",
                filterByEmotions: "Filter by emotions",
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
              title: "Post-Session Prompt Suggestions",
              table: {
                timestamp: "Timestamp",
                emotion: "Emotion",
                prompt: "Suggested Prompt",
              },
            },
            sixth: {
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
            info: "This chart shows how stress, anxiety, and defensive behaviour change over several sessions. The goal is to see long-term progress, not just what happens in one meeting.",
          },
        },
        ux: { title: "UX & Product Feedback" },
        manageSections: "Manage Sections",
        sessionLabel: "Session",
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
                title: "Extraction of Needs, Objections, Ideas",
                description:
                  "Analyzes the transcript to identify and categorize user needs, objections, and ideas, each linked to when they were expressed.",
              },
              "2.4": {
                title: "Behavioral-Based Action Recommendation",
                description:
                  "Uses behavioral and emotional signals to generate actionable suggestions, helping guide next steps or responses.",
              },
              "2.5": {
                title: "Auto-Generated Protocol with Annotations",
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
              "7.4.2": {
                title: "Post-Session Prompt Selection for Therapist",
                description:
                  "Generates targeted prompts and follow-up questions for therapists based on emotional and behavioral events recorded in a session.",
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
              "Identifies signs of stress, anxiety, or defensive reactions during a session using posture, expression, vocal tone, and speech cues.",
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
        therapy_and_coaching: "Therapy & Coaching",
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
        },
        viewSessions: "View Sessions",
        topTopicsSummary:
          "This section highlights your most discussed topics, those appearing more than once.",
        moreInfo: "More info",
        viewSession: "View Session",
        close: "Close",
        startSession: "Start a new session",
        testAvatar: "Test Avatar",
        viewWhistleBlower: "View extended whistleblower",
        topChallenges: "Top Challenges",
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
      },
      account: {
        tabs: {
          account: "Account",
          security: "Security",
        },
        logout: "Log out",
        dialogTitle: "Account",
        firstName: {
          label: "First name",
          placeholder: "Your name",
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
        ended: "Conversation Ended",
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
      overview: {
        title: "Resumen",
      },
      avatar: {
        testAdriAvatar: "Probar avatar de Adri",
        testSalesAvatar: "Probar avatar de Ventas",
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
        brand: "KASTEL - XA",
        login: "Iniciar sesión",
        signup: "Registrarse",
        signout: "Cerrar sesión",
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
              t1: "Resumen de comportamiento hablado + observado",
              t2: "Detección de puntos emocionales y cambios",
              t3: "Extracción de necesidades, objeciones, ideas",
              t4: "Recomendaciones basadas en el comportamiento",
              t5: "Protocolo autogenerado con anotaciones visuales/emocionales",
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
        exportData: "Exportar datos",
        hero: {
          badge: "Ahora: Matriz de Verdad Extendida",
          title: "Conoce el Avatar Extendido de Adri",
          subtitle:
            "Un avatar impulsado por IA de Adri que te entrena en marketing, ventas y rendimiento con ideas que hacen que el aprendizaje se sienta vivo.",
          altInterface: "Interfaz del Avatar de IA de Adri",
        },
        features: {
          title: "¿Por qué elegir el Avatar de Adri?",
          subtitle:
            "Los estudiantes de la academia de Adri ya están usando el avatar para aumentar la confianza, cerrar más ventas y mantenerse motivados. Esto es lo que dicen.",
          loveTitle: "Por qué les encanta a los estudiantes",
          testimonial1:
            "'La confianza y las ideas me ayudaron a conseguir un cliente.'",
          testimonial2: "'Nunca pensé que podría lograr este nivel de éxito.'",
          items: {
            personalized: {
              title: "Coaching de ventas personalizado",
              desc: "Negocia, haz role-play y practica el cierre de acuerdos.",
            },
            emotional: {
              title: "Conciencia emocional",
              desc: "Detecta caídas de confianza, dudas y patrones de crecimiento",
            },
            dashboard: {
              title: "Panel de crecimiento",
              desc: "Formas de onda, anillos de progreso, insignias y perspectivas de rendimiento.",
            },
            always: {
              title: "Siempre disponible",
              desc: "Un entrenador 24/7 que nunca pierde tus preguntas.",
            },
            gamified: {
              title: "Aprendizaje gamificado",
              desc: "Gana insignias, sigue niveles y mantente motivado.",
            },
          },
        },
        how: {
          pill: "TRAYECTORIA",
          title: "Cómo funciona",
          subtitle: "3 pasos clave",
          steps: {
            1: {
              step: "PASO 1",
              title: "Habla con el Avatar de Adri",
              desc: "Pregunta sobre estrategia, ventas o crecimiento personal en cualquier momento, 24/7",
            },
            2: {
              step: "PASO 2",
              title: "Obtén retroalimentación avanzada",
              desc: "El avatar analiza tu confianza, enfoque y aspectos financieros",
            },
            3: {
              step: "PASO 3",
              title: "Sigue tu crecimiento",
              desc: "Los paneles visuales muestran progreso, perspectivas y nuevos hitos",
            },
          },
        },
        newsletter: {
          title: "Únete a nuestro boletín",
          subtitle: "Mantente al día con todo de Adri",
          placeholder: "Ingresa tu correo electrónico",
          subscribe: "Suscribirse",
        },
        footer: {
          privacy: "Política de privacidad",
          terms: "Términos y condiciones",
          copyright: "© {{year}} Exideus • Todos los derechos reservados",
        },
        academy: {
          pill: "Academia",
          title: "Aprende a realizar grandes ventas en nuestra academia",
          subtitle:
            "Únete a los pioneros de la relación personalizada y la academia impulsada por IA",
          cta: "ÚNETE A LA ACADEMIA DE ADRI",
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
        therapy_and_coaching: "Terapia y Coaching",
        extended_truth_matrix: "Matriz de Verdad Extendida",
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
              title: "Extracción de Necesidades, Objeciones e Ideas",
              description:
                "Analiza la transcripción para identificar y categorizar necesidades, objeciones e ideas de los usuarios, vinculadas al momento en que fueron expresadas.",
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
            "7.4.2": {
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
            "Identifica signos de estrés, ansiedad o reacciones defensivas durante una sesión usando postura, expresión, tono de voz y señales del habla.",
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
        conversationAnalysis: { title: "Análisis y Resumen de Conversación",
          sections: {
            2.5: {
  title: "Protocolo autogenerado con anotaciones",
  desc: "Sugiere los siguientes pasos basándose en el tono del usuario, sus reacciones y objeciones.",
  table: {
    headers: {
      timestamp: "Marca de tiempo",
      emotion: "Emoción",
      bodyPosture: "Postura corporal",
      highlight: "Destacado",
      recommendation: "Recomendación",
    },
  },
}

        }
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
              }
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
                title: "Resumen de detección"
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
                  agreementType: "Tipo de acuerdo",
                  confidencePercent: "Confianza",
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
          title: "Terapia, Coaching y Procesos Mentales",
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
              }
            },
            second: {
              title: "Mapeo de patrones emocionales a lo largo de una sesión",
              subtitle:
                "Rastrea la intensidad y el tipo de emociones a lo largo del tiempo para revelar patrones recurrentes, puntos de escalada y momentos de alivio.",
            },
            third: {
              title:
                "Retroalimentación a largo plazo sobre emoción y confianza",
              subtitle:
                "Mostrando la distribución de emociones a lo largo de las sesiones",
              view: "Ver más detalles",
              summary: "Resumen de la sesión",
              table: {
                sessions: "Sesiones",
                date: "Fecha",
                duration: "Duración",
                peakEmotion: "Emoción Principal",
                avgConfidence: "Confianza Promedio",
                perSession: "Confianza promedio por sesión",
                intensity: "Intensidad",
              },
              filters: {
                lastSessions: "Últimas {{count}} sesiones",
                allEmotions: "Todas las emociones",
                filterByEmotions: "Filtrar por emociones",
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
              title: "Sugerencias de indicaciones posteriores a la sesión",
              table: {
                timestamp: "Marca de tiempo",
                emotion: "Emoción",
                prompt: "Indicación sugerida",
              },
            },
            sixth: {
              title: "Agrupamiento de intensidad emocional por temas",
              topic: "Tema",
              emotions: {
                sad: "Triste",
                excited: "Emocionado",
                confused: "Confundido",
                disappointed: "Decepcionado",
                scared: "Asustado",
              },
            },
            info: "Este gráfico muestra cómo cambian el estrés, la ansiedad y el comportamiento defensivo a lo largo de varias sesiones. El objetivo es observar el progreso a largo plazo, no solo lo que ocurre en una sola reunión.",
          },
        },
        ux: { title: "UX y Retroalimentación de Producto" },
        manageSections: "Administrar secciones",
        sessionLabel: "Sesión",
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
                title: "Extracción de Necesidades, Objeciones e Ideas",
                description:
                  "Analiza la transcripción para identificar y categorizar necesidades, objeciones e ideas de los usuarios, vinculadas al momento en que fueron expresadas.",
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
              "7.4.2": {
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
              "Identifica signos de estrés, ansiedad o reacciones defensivas durante una sesión usando postura, expresión, tono de voz y señales del habla.",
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
            title: "2.2 Puntos destacados emocionales y cambios",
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
              needs: "Necesidades",
              objections: "Objeciones",
              ideas: "Ideas",
            },
            noData: "No hay datos disponibles",
            mobile: {
              needs: "Necesidades",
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
        viewWhistleBlower: "Ver denunciante extendido",
        topTopicsSummary:
          "Esta sección destaca tus temas más discutidos, aquellos que aparecen más de una vez.",
        viewSessions: "Ver sesiones",
        viewSession: "Ver sesión",
        testAvatar: "Probar Avatar",
        close: "Cerrar",
        moreInfo: "Más información",
        startSession: "Iniciar una nueva sesión",
        topChallenges: "Principales desafíos",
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
      },
      common: {
        email: "Correo electrónico",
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
      },
      account: {
        tabs: {
          account: "Cuenta",
          security: "Seguridad",
        },
        logout: "Cerrar sesión",
        dialogTitle: "Cuenta",
        firstName: {
          label: "Nombre",
          placeholder: "Tu nombre",
        },
        email: {
          label: "Correo electrónico",
          placeholder: "juan@ejemplo.com",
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
        ended: "Conversación terminada",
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

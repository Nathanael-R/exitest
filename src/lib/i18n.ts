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
      crm: {
        persona: {
          cautiousEvaluator: "Cautious Evaluator",
        },
      },
      app: {
        brand: "KASTEL - XA",
        login: "Login",
        signup: "Sign Up",
        signout: "Sign out",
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
        observationTranscription: { title: "Observation & Transcription" },
        uxProductFeedback: { title: "UX Product Feedback" },
        trainingAndLearning: { title: "Training and Learning" },
        therapyAndCoaching: { title: "Therapy and Coaching" },
        strategicDecision: { title: "Strategic Decision" },
        salesAndObjection: { title: "Sales & Objection" },
        crmIntegration: { title: "CRM Integration" },
        conversationAnalysis: {
          title: "Conversation Analysis & Summarization",
        },
      },
      admin: {
        reviewSubmittedTitle: "Review submitted",
        reviewSubmittedDesc:
          "Thanks for submitting your review. We appreciate your feedback.",
        testAvatar: "Test Avatar",
        viewSessions: "View Sessions",
        viewStudents: "View Students",
        totalStudents: "Total Students",
        totalSessions: "Total Number of Sessions",
        activeStudents: "Active Students",
        studentsFound_one: "{{count}} Student found",
        studentsFound_other: "{{count}} Students found",
        weeklyEngagement: "Weekly Engagement",
        studentActivityWeek: "Student activity over the week",
        occurrence: "Occurrence",
        midCallLackFocus: "Lack of Focus in Mid-call",
        topicsDiscussed: "Topics Discussed",
        viewDetails: "View details",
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
        emotionalStatesTableTitle: "Most Common Emotional States In Students",
        avgEmotionalTrend: "Avg Emotional Trend over Time",
        allTime: "All time",
        trendLoadError: "Failed to load emotional trend.",
        noTrendData: "No trend data available.",
        metrics: { confidence: "Confidence", focus: "Focus", stress: "Stress" },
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
          topic: "Topic",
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
          advanced: "Advanced",
          pro: "Pro",
          beginnerPlural: "Beginners",
        },
        progressDistribution: "Student Progress Distribution",
        progressBasedOnSessions: "Student progress based on completed sessions",
        sessionsGt10: ">10 Sessions",
        sessionsGt100: ">100 Sessions",
        sessionsGt500: ">500 Sessions",
        // duplicates removed below
        xtm: {
          title: "Extended Truth Matrix",
          flagsTitle: "Extended Truth Flags",
          flagsDescription: "% Matches & mismatches across sessions",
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
          errorLoading: "Error loading sessions",
          sessionLabel: "Session",
          selectSections: "Select sections to display, You can add more later",
          viewSelected: "View Selected Sections({{count}})",
          sections: {
            deceptionProbability: "Deception Probability",
            deceptionProbabilityDesc:
              "Identifies signs of stress, anxiety, or defensive reactions during a session using posture, expression, vocal tone, and speech cues.",
            hiddenEmotions: "Hidden Emotions",
            hiddenEmotionsDesc:
              "Tracks emotional intensity and type over time to reveal recurring patterns, escalation points, and moments of relief.",
            stressConfidence: "Stress/Confidence Dynamics",
            stressConfidenceDesc:
              "Analyzes trends across multiple sessions to measure changes in emotional stability, expressiveness, and topic-related intensity.",
            objectionAuthenticity: "Objection Authenticity",
            objectionAuthenticityDesc:
              "Assesses the authenticity of objections by analyzing verbal and non-verbal cues across the conversation.",
          },
          labels: {
            type: "Type",
            timestamp: "Timestamp",
            speech: "Speech",
            facialExpression: "Facial Expression",
            bodyLanguage: "Body Language",
            confidenceGauge: "Confidence Gauge",
            noEvents: "No deception events found.",
            matchOccurrence: "Match Occurrence",
            mismatchOccurrence: "Mismatch Occurrence",
            leakagePercent: "Leakage (%)",
            hiddenEmotionsTitle: "Hidden Emotions & Intentions",
            hiddenEmotionsSubtitle: "Highlights moments for hidden emotions and intentions",
            peakMismatchCard: "Peak Mismatch Card",
            peakMismatchSubtitle: "Highlights moments where verbal and nonverbal signals don't align.",
          },
        },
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
        testAvatar: "Test Avatar",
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
          "Your most common challenges and topics help personalize coaching suggestions.",
        averageEmotionsTitle: "Top Emotions",
        averageEmotionsSummary:
          "These charts highlight your three most frequent emotions across sessions.",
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
        persona: {
          cautiousEvaluator: "Evaluador Cauteloso",
        },
      },
      overview: {
        title: "Resumen",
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
      breadcrumb: {
        backToDashboard: "Volver al panel",
      },
      workflows: {
        observationTranscription: { title: "Observación y Transcripción" },
        uxProductFeedback: { title: "Retroalimentación de Producto UX" },
        trainingAndLearning: { title: "Formación y Aprendizaje" },
        therapyAndCoaching: { title: "Terapia y Coaching" },
        strategicDecision: { title: "Decisión Estratégica" },
        salesAndObjection: { title: "Ventas y Objeciones" },
        crmIntegration: { title: "Integración CRM" },
        conversationAnalysis: {
          title: "Análisis y Resumen de Conversaciones",
        },
      },
      admin: {
        reviewSubmittedTitle: "Reseña enviada",
        reviewSubmittedDesc:
          "Gracias por enviar tu reseña. Apreciamos tus comentarios.",
        testAvatar: "Probar Avatar",
        viewSessions: "Ver sesiones",
        viewStudents: "Ver estudiantes",
        totalStudents: "Estudiantes totales",
        totalSessions: "Número total de sesiones",
        activeStudents: "Estudiantes activos",
        studentsFound_one: "{{count}} estudiante encontrado",
        studentsFound_other: "{{count}} estudiantes encontrados",
        weeklyEngagement: "Participación semanal",
        studentActivityWeek: "Actividad de los estudiantes durante la semana",
        occurrence: "Ocurrencia",
        midCallLackFocus: "Falta de enfoque a mitad de llamada",
        topicsDiscussed: "Temas discutidos",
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
        emotionalStatesTableTitle:
          "Estados emocionales más comunes en estudiantes",
        avgEmotionalTrend: "Tendencia emocional promedio a lo largo del tiempo",
        allTime: "Todo el tiempo",
        trendLoadError: "No se pudo cargar la tendencia emocional.",
        noTrendData: "No hay datos de tendencia disponibles.",
        metrics: {
          confidence: "Confianza",
          focus: "Enfoque",
          stress: "Estrés",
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
        levels: {
          beginner: "Principiante",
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
        // duplicates removed below
        xtm: {
          title: "Matriz de Verdad Extendida",
          flagsTitle: "Banderas de Verdad Extendida",
          flagsDescription: "% de coincidencias y discrepancias entre sesiones",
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
          errorLoading: "Error al cargar sesiones",
          sessionLabel: "Sesión",
          selectSections:
            "Seleccione secciones para mostrar. Puede agregar más después",
          viewSelected: "Ver secciones seleccionadas({{count}})",
          sections: {
            deceptionProbability: "Probabilidad de engaño",
            deceptionProbabilityDesc:
              "Identifica signos de estrés, ansiedad o reacciones defensivas durante una sesión usando postura, expresión, tono de voz y señales del habla.",
            hiddenEmotions: "Emociones ocultas",
            hiddenEmotionsDesc:
              "Rastrea la intensidad y el tipo de emoción a lo largo del tiempo para revelar patrones recurrentes, puntos de escalada y momentos de alivio.",
            stressConfidence: "Dinámicas de estrés/confianza",
            stressConfidenceDesc:
              "Analiza tendencias a través de múltiples sesiones para medir cambios en la estabilidad emocional, la expresividad y la intensidad relacionada con los temas.",
            objectionAuthenticity: "Autenticidad de objeciones",
            objectionAuthenticityDesc:
              "Evalúa la autenticidad de objeciones analizando pistas verbales y no verbales a lo largo de la conversación.",
          },
          labels: {
            type: "Tipo",
            timestamp: "Marca de tiempo",
            speech: "Discurso",
            facialExpression: "Expresión facial",
            bodyLanguage: "Lenguaje corporal",
            confidenceGauge: "Indicador de confianza",
            noEvents: "No se encontraron eventos de engaño.",
            matchOccurrence: "Ocurrencia de coincidencia",
            mismatchOccurrence: "Ocurrencia de desajuste",
            leakagePercent: "Fuga (%)",
            hiddenEmotionsTitle: "Emociones ocultas e intenciones",
            hiddenEmotionsSubtitle: "Destaca momentos de emociones e intenciones ocultas",
            peakMismatchCard: "Tarjeta de desajuste máximo",
            peakMismatchSubtitle: "Destaca momentos donde no se alinean señales verbales y no verbales.",
          },
        },
      },
      table: {
        summary: "Resumen",
        timestamp: "Marca de tiempo",
        objectDetected: "Objeto detectado",
        behaviorTag: "Etiqueta de comportamiento",
        loading: "Cargando...",
        failedToLoadBehavior: "No se pudieron cargar los datos de comportamiento",
        noBehaviorData: "No hay datos de comportamiento disponibles",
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

        testAvatar: "Probar Avatar",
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
          "Tus desafíos y temas más comunes ayudan a personalizar las sugerencias de coaching.",
        averageEmotionsTitle: "Emociones principales",
        averageEmotionsSummary:
          "Estos gráficos resaltan tus tres emociones más frecuentes a lo largo de las sesiones.",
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
        displayName: "Nombre para mostrar",
        confirmPassword: "Confirmar contraseña",
        showPassword: "Mostrar contraseña",
        hidePassword: "Ocultar contraseña",
        placeholderEmail: "tu@empresa.com",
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

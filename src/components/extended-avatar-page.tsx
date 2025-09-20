import { createConversation } from "@/api";
import adriPortal from "@/assets/adri-portal.jpg";
import coachingPortal from "@/assets/coaching-portal.jpg";
import heroPortal from "@/assets/hero-portal.jpg";
import medicalPortal from "@/assets/medical-portal.jpg";
import salesPortal from "@/assets/sales-portal.jpg";
import { PersonaCard } from "@/components/PersonaCard";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { portalsAgents } from "@/config";
import { useConversation } from "@/context/ConversationContext";
import { useBaffle } from "@/hooks/useBaffle";
import { useAuth } from "@/lib/useAuth";
import { createRipple, playPortalSound } from "@/utils/portalEffects";
import { onAuthStateChanged } from "firebase/auth";
import { Loader2 } from "lucide-react";
import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { toast } from "sonner";
import { auth, db } from "../lib/firebase";

const ExtendedAvatarPage = () => {
  const navigate = useNavigate();
  const { user } = useAuth();
  const { elementRef: titleRef } = useBaffle<HTMLHeadingElement>({
    characters: "█▓▒░/<>█▓▒░",
    speed: 100,
    duration: 2000,
    delay: 500,
  });

  const {
    conversation,
    setConversation,
    isInvited: isGuest,
    setIsInvited: setIsGuest,
    language,
    greenscreenEnabled,
    selectedAgents,
  } = useConversation();

  const [context, setContext] = useState<string>("");
  const [isCreatingConversation, setIsCreatingConversation] = useState(false);

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (user) => {
      const _context = `You are on voice call with: ${
        user?.displayName || "a user"
      }, never produce lists, bullet points, or special characters like ** or * - just read fluently, keep your responses very short not verbose`;
      setContext(_context);
    });
    return () => unsubscribe();
  }, []);

  const activatePortal = async (e: React.MouseEvent, portalType: string) => {
    const agent = portalsAgents[portalType];
    createRipple(e, portalType);

    try {
      if (!user) {
        toast("Authentication Required", {
          description:
            "To unlock this mystical portal, please sign in to continue",
        });
        return;
      }

      // Show loading dialog
      setIsCreatingConversation(true);

      const { doc, getDoc, setDoc, increment } = await import(
        "firebase/firestore"
      );
      const userRef = doc(db, "userLimits", user.uid);
      const userSnap = await getDoc(userRef);
      let count = 0;
      if (userSnap.exists()) {
        count = userSnap.data().count || 0;
      }
      if (count >= 50) {
        toast("Limit Reached", {
          description: "You have reached the limit of 50 mysteries",
        });
        return;
      }
      await setDoc(
        userRef,
        { count: increment(1), email: user.email },
        { merge: true }
      );

      // Play portal sound effect
      playPortalSound();

      try {
        // Create conversation before navigating to call page
        const conversation = await createConversation({
          context: context,
          agent,
          language,
          greenscreenEnabled,
        });

        setConversation({ ...conversation, selected_agent: agent });

        // Navigate to call screen
        // the query params are just for `copying` purposes
        navigate(
          `/call?portalType=${portalType}&conversation_id=${conversation.conversation_id}`
        );
      } finally {
        // Hide loading dialog in case of success or error
        setIsCreatingConversation(false);
      }
    } catch (err) {
      toast("Error", {
        description: "Error tracking usage or creating conversation",
      });
      console.error("Error tracking usage or creating conversation", err);
      return;
    }
    // --- END AUTH & LIMIT LOGIC ---
  };

  const allPersonas = [
    {
      portalType: "medical",
      title: "Medical Intelligence",
      subtitle: "Expert medical advice and support",
      description:
        "Connect with medical professionals for insights and guidance.",
      features: ["Support", "Advice", "Insights"],
      imageUrl: medicalPortal,
      imageAlt: "Medical Intelligence Portal",
    },
    {
      portalType: "sales",
      title: "Sales Competence",
      subtitle: "Boost your sales skills",
      description: "Learn value, psychology, and how to handle objections.",
      features: ["Value", "Psychology", "Objections"],
      imageUrl: salesPortal,
      imageAlt: "Sales Competence Portal",
    },
    {
      portalType: "coaching",
      title: "Transformation Coaching",
      subtitle: "Personal growth and resilience",
      description: "Reflect and grow with expert coaching.",
      features: ["Growth", "Resilience", "Reflection"],
      imageUrl: coachingPortal,
      imageAlt: "Transformation Coaching Portal",
    },
    {
      portalType: "adri",
      title: "Adri Growth Expert",
      subtitle: "Scale your business and strategy",
      description: "Get insights and strategies for growth.",
      features: ["Scaling", "Strategy", "Insights"],
      imageUrl: adriPortal,
      imageAlt: "Adri Growth Expert Portal",
    },
  ];

  // Filter personas based on user settings
  const personas = allPersonas.filter((persona) =>
    selectedAgents.includes(persona.portalType)
  );

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative min-h-screen flex items-center justify-center overflow-hidden pt-20">
        {/* Background */}
        <div className="absolute inset-0">
          <img
            src={heroPortal}
            alt="Exideus Academy Portal"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-background/60" />
        </div>

        {/* Content */}
        <div className="relative z-10 text-center px-4 sm:px-6 max-w-4xl mx-auto">
          <h1
            ref={titleRef}
            className="text-4xl sm:text-5xl md:text-7xl font-heading font-bold hero-text mb-6"
          >
            {"Welcome to Exideus Academy"}
          </h1>
          <p className="text-lg sm:text-xl md:text-2xl text-accent mb-8 font-medium">
            {"Unlock your potential with expert portals"}
          </p>
          <div className="gold-accent text-4xl mb-12">◆</div>
          <p className="text-base sm:text-lg text-muted-foreground max-w-3xl mx-auto leading-relaxed mb-12">
            {
              "Explore our portals to connect with experts and accelerate your growth."
            }
          </p>
        </div>
      </section>

      {/* Personas Section */}
      <section className="py-12 sm:py-24 bg-gradient-to-b from-background to-muted/20">
        <div className="container mx-auto px-4 sm:px-6">
          <div className="text-center mb-12 sm:mb-16">
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-heading font-semibold mb-4 text-primary">
              {"Choose Your Portal"}
            </h2>
            <p className="text-lg sm:text-xl text-muted-foreground max-w-2xl mx-auto">
              {"Select a portal to begin your journey."}
            </p>
          </div>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 sm:gap-12 max-w-7xl mx-auto">
            {personas.map((persona, index) => (
              <PersonaCard
                key={index}
                portalType={persona.portalType}
                title={persona.title}
                subtitle={persona.subtitle}
                description={persona.description}
                features={persona.features}
                imageUrl={persona.imageUrl}
                imageAlt={persona.imageAlt}
                onClick={activatePortal}
              />
            ))}
          </div>
        </div>
      </section>

      {/* Loading Dialog */}
      <Dialog open={isCreatingConversation}>
        <DialogContent className="sm:max-w-[425px]">
          <DialogHeader>
            <DialogTitle className="text-center">
              Preparing Your Portal
            </DialogTitle>
            <DialogDescription className="text-center">
              Setting up your conversation experience...
            </DialogDescription>
          </DialogHeader>
          <div className="flex justify-center py-4">
            <Loader2 className="h-8 w-8 animate-spin text-primary" />
          </div>
        </DialogContent>
      </Dialog>
    </div>
  );
};

export default ExtendedAvatarPage;

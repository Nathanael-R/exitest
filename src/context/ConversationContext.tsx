import React, {
  createContext,
  useContext,
  useState,
  ReactNode,
  useEffect,
} from "react";
import { IConversation } from "@/types";
import { useIsMobile } from "@/hooks/use-mobile";
import { auth } from "@/lib/firebase";
import { onAuthStateChanged, User } from "firebase/auth";

export type BackgroundType = "image";

export interface BackgroundConfig {
  type: BackgroundType;
  value: string; // Image URL
}

interface ConversationContextType {
  conversation: IConversation | null;
  setConversation: React.Dispatch<React.SetStateAction<IConversation | null>>;
  isInvited: boolean;
  setIsInvited: React.Dispatch<React.SetStateAction<boolean>>;
  language: string;
  setLanguage: React.Dispatch<React.SetStateAction<string>>;
  background: BackgroundConfig;
  setBackground: React.Dispatch<React.SetStateAction<BackgroundConfig>>;
  greenscreenEnabled: boolean;
  setGreenscreenEnabled: React.Dispatch<React.SetStateAction<boolean>>;
  isRecording: boolean;
  setIsRecording: React.Dispatch<React.SetStateAction<boolean>>;
  user: User | null;
  extendedTruthMatrix: boolean;
  setExtendedTruthMatrix: React.Dispatch<React.SetStateAction<boolean>>;
  selectedAgents: string[];
  setSelectedAgents: React.Dispatch<React.SetStateAction<string[]>>;
}

const ConversationContext = createContext<ConversationContextType | undefined>(
  undefined
);

export const ConversationProvider = ({ children }: { children: ReactNode }) => {
  const [conversation, setConversation] = useState<IConversation | null>(null);
  const [isGuest, setIsGuest] = useState<boolean>(false);
  const [language, setLanguage] = useState<string>(() => {
    const savedLanguage = localStorage.getItem("language");
    return savedLanguage || "english";
  }); // default to English
  const [greenscreenEnabled, setGreenscreenEnabled] = useState<boolean>(true);
  const isMobile = useIsMobile();

  const [isRecording, setIsRecording] = useState<boolean>(false);
  const [user, setUser] = useState<any>(null);

  const [background, setBackground] = useState<BackgroundConfig>(() => {
    const savedBackground = localStorage.getItem("background");
    if (savedBackground) {
      try {
        return JSON.parse(savedBackground);
      } catch (e) {
        console.error("Failed to parse background from localStorage", e);
      }
    }
    return {
      type: "image",
      value: "/assets/backgrounds/nature-view.jpeg",
    };
  });

  const [extendedTruthMatrix, setExtendedTruthMatrix] = useState<boolean>(() => {
    const savedSetting = localStorage.getItem("extendedTruthMatrix");
    return savedSetting === "true";
  });

  const [selectedAgents, setSelectedAgents] = useState<string[]>(() => {
    const savedAgents = localStorage.getItem("selectedAgents");
    if (savedAgents) {
      try {
        return JSON.parse(savedAgents);
      } catch (e) {
        console.error("Failed to parse selectedAgents from localStorage", e);
      }
    }
    return ["medical", "sales", "coaching", "adri"];
  });

  useEffect(() => {
    // if(isMobile){
    //   setGreenscreenEnabled(false)
    // }
    // for now, disable greenscreen
    setGreenscreenEnabled(false);
  }, [isMobile]);

  useEffect(() => {
    localStorage.setItem("background", JSON.stringify(background));
  }, [background]);

  useEffect(() => {
    localStorage.setItem("language", language);
  }, [language]);

  useEffect(() => {
    localStorage.setItem("extendedTruthMatrix", extendedTruthMatrix.toString());
  }, [extendedTruthMatrix]);

  useEffect(() => {
    localStorage.setItem("selectedAgents", JSON.stringify(selectedAgents));
  }, [selectedAgents]);

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (user) => {
      setUser(user);
    });
    return () => unsubscribe();
  }, [setUser]);

  // Load user settings from Firestore when user is authenticated
  useEffect(() => {
    const loadUserSettings = async () => {
      if (user) {
        try {
          const { doc, getDoc } = await import("firebase/firestore");
          const db = (await import("@/lib/firebase")).db;
          const userSettingsRef = doc(db, "userSettings", user.uid);
          const userSettingsSnap = await getDoc(userSettingsRef);
          
          if (userSettingsSnap.exists()) {
            const settings = userSettingsSnap.data();
            setExtendedTruthMatrix(settings.extendedTruthMatrix || false);
            setSelectedAgents(settings.selectedAgents || ["medical", "sales", "coaching", "adri"]);
          }
        } catch (error) {
          console.error("Error loading user settings:", error);
        }
      }
    };

    loadUserSettings();
  }, [user]);

  // Save user settings to Firestore when they change
  useEffect(() => {
    const saveUserSettings = async () => {
      if (user) {
        try {
          const { doc, setDoc } = await import("firebase/firestore");
          const db = (await import("@/lib/firebase")).db;
          const userSettingsRef = doc(db, "userSettings", user.uid);
          await setDoc(userSettingsRef, {
            extendedTruthMatrix,
            selectedAgents,
            updatedAt: new Date(),
          }, { merge: true });
        } catch (error) {
          console.error("Error saving user settings:", error);
        }
      }
    };

    saveUserSettings();
  }, [extendedTruthMatrix, selectedAgents, user]);

  return (
    <ConversationContext.Provider
      value={{
        conversation,
        setConversation,
        isInvited: isGuest,
        setIsInvited: setIsGuest,
        language,
        setLanguage,
        background,
        setBackground,
        greenscreenEnabled,
        setGreenscreenEnabled,
        isRecording,
        setIsRecording,
        user,
        extendedTruthMatrix,
        setExtendedTruthMatrix,
        selectedAgents,
        setSelectedAgents,
      }}
    >
      {children}
    </ConversationContext.Provider>
  );
};

export const useConversation = () => {
  const context = useContext(ConversationContext);
  if (!context) {
    throw new Error(
      "useConversation must be used within a ConversationProvider"
    );
  }
  return context;
};

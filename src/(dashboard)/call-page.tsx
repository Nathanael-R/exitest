import { endConversation } from "@/api";
import { cacheMeetingEndMetadata } from "@/api/sendMeetingEndMetadata";
import LanguageSwitcher from "@/components/language-switcher";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { WORKFLOW_END_CONVERSATION_ENDPOINT } from "@/config";
import { useConversation } from "@/context/ConversationContext";
import { useAuthStore } from "@/lib/authStore";
import { auth } from "@/lib/firebase";
import { onAuthStateChanged, User } from "firebase/auth";
import React, { useCallback, useEffect, useState } from "react";
import { useTranslation } from "react-i18next";
import { toast } from "sonner";

const CALL_DOMAIN = "https://awaken.exideus.de/portal";
const CODE_TO_LANGUAGE: Record<string, string> = {
  en: "english",
  es: "spanish",
};

const navigate = (to: string) => {
  window.location.href = to;
};

function NewCallPage() {
  const { t } = useTranslation();
  const [user, setUser] = useState<User | null>(null);

  const [language, setLanguage] = useState("spanish");
  const [showEndDialog, setShowEndDialog] = useState(false);

  const role = useAuthStore.getState()?.role || "unknown";

    const {
    conversation,
    isInvited,
    setIsInvited,
    setConversation,
    language,
    greenscreenEnabled,
    user,
  } = useConversation();
  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (user) => {
      setUser({
        ...user,
        displayName: user?.displayName || "Unnamed User",
      } as User);
    });
    return () => unsubscribe();
  }, []);

  useEffect(() => {
    const handlePostMessage = (event: MessageEvent) => {
      if (event.data?.type === "conversation_ended") {
          navigate("/call/end");
              try {

      // Call both Tavus API and webhook endpoint together

      // Prepare metadata for webhook
      const metadata = {
        conversation_id: conversation?.conversation_id,
        end_time: new Date().toISOString(),
        end_strategy: "button_clicked" as const,
        user_id: user?.uid,
        user_agent: navigator.userAgent,
        language: language, // Add language code to the metadata
      };

      try {
        await endConversation(conversation.conversation_id);
      } catch (error) {
        console.error("Error ending conversation with Tavus API:", error);
      }

      // Call webhook endpoint
      try {
        await fetch(WORKFLOW_END_CONVERSATION_ENDPOINT, {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify(metadata),
        });
      } catch (error) {
        console.error("Error calling webhook endpoint:", error);
        // If sending metadata fails, cache it for later
        await cacheMeetingEndMetadata(metadata);
        console.warn("Failed to send meeting end metadata, cached for later");
      }
    } catch (error) {
      console.error("Error ending conversation:", error);
      toast({
        variant: "destructive",
        title: "Error ending conversation",
        description:
          "There was an issue ending the conversation. Please try again.",
      });
    }
      }
    };

    window.addEventListener("message", handlePostMessage);
    return () => window.removeEventListener("message", handlePostMessage);
  }, []);

  const handleLanguageChange = useCallback((code: string) => {
    const language = CODE_TO_LANGUAGE[code];
    setLanguage(language);
  }, []);

  if (!user) {
    return <div>Loading...</div>;
  }

  return (
    <div className="min-h-screen w-full">
      {/* header */}
      <div className="flex flex-col md:flex-row items-center justify-between mb-5">
        <div className="text-lg font-semibold tracking-wider font-orbitron">
          {t("app.brand")}
        </div>
        <div className="flex flex-wrap gap-3">
          <LanguageSwitcher
            forceReload={false}
            onChange={handleLanguageChange}
          />
        </div>
      </div>

      <iframe
        id="portal-iframe"
        src={`${CALL_DOMAIN}?domain=${window.location.origin}&user_id=${user.uid}&user_email=${user.email}&language=${language}&portalType=adri&role=${role}`}
        title="Adri Portal Iframe"
        className="min-h-screen"
        style={{ width: "100%", height: "100%", border: "none" }}
        allow="camera; microphone; display-capture;"
      ></iframe>

      <Dialog open={showEndDialog}>
        <DialogContent
          className="sm:max-w-md bg-background border-border/30"
          onOpenAutoFocus={(e) => e.preventDefault()}
          onInteractOutside={(e) => e.preventDefault()}
          onEscapeKeyDown={(e) => e.preventDefault()}
        >
          <DialogHeader>
            <DialogTitle className="text-xl font-bold text-foreground">
              Your
            </DialogTitle>
          </DialogHeader>
          <div className="flex flex-col gap-4 py-4">
            {role === "admin" ? (
              <div className="flex gap-2 justify-end">
                <Button
                  variant="outline"
                  onClick={() => {
                    setShowEndDialog(false);
                    navigate(
                      "/admin-dashboard/workflows/extended-truth-matrix"
                    );
                  }}
                >
                  {t("call.goXTM")}
                </Button>
                <Button
                  onClick={() => {
                    setShowEndDialog(false);
                    navigate("/admin-dashboard");
                  }}
                >
                  {t("call.goHome")}
                </Button>
              </div>
            ) : (
              <div className="flex gap-2 justify-end">
                <Button
                  onClick={() => {
                    setShowEndDialog(false);
                    navigate("/student-dashboard");
                  }}
                >
                  {t("call.goHome")}
                </Button>
              </div>
            )}
          </div>
        </DialogContent>
      </Dialog>
    </div>
  );
}

export default React.memo(NewCallPage);

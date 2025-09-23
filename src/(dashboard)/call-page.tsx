import LanguageSwitcher from "@/components/language-switcher";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { useAuthStore } from "@/lib/authStore";
import { auth } from "@/lib/firebase";
import { onAuthStateChanged, User } from "firebase/auth";
import React, { useCallback, useEffect, useState } from "react";
import { useTranslation } from "react-i18next";

const CALL_DOMAIN = "https://awaken.exideus.de/portal";
const CODE_TO_LANGUAGE: Record<string, string> = {
  en: "english",
  es: "spanish",
};

// we don't care about the navigate function from react-router-dom
// we just want to perform a full page navigation
const navigate = (to: string) => {
  window.location.href = to;
};

function NewCallPage() {
  const { t } = useTranslation();
  const [user, setUser] = useState<User | null>(null);

  // Adris portal language must be spanish by default
  const [language, setLanguage] = useState("spanish");
  const [showEndDialog, setShowEndDialog] = useState(false);

  const role = useAuthStore.getState()?.role || "unknown";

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
      console.debug("Received message:", event.data);
      if (event.data?.type === "conversation_ended") {
        if (role === "admin") {
          setShowEndDialog(true);
        } else {
          navigate("/student-dashboard");
        }
      }
    };

    window.addEventListener("message", handlePostMessage);
    return () => window.removeEventListener("message", handlePostMessage);
  }, [navigate]);

  const handleLanguageChange = useCallback((code: string) => {
    // tavus needs the full language code for this to work, so we map the code to the language
    const language = CODE_TO_LANGUAGE[code];
    setLanguage(language);
    console.debug(`Language changed to ${language}`);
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

      {/* End dialog */}
      <Dialog open={showEndDialog}>
        <DialogContent
          className="sm:max-w-md bg-background border-border/30"
          onOpenAutoFocus={(e) => e.preventDefault()}
          onInteractOutside={(e) => e.preventDefault()}
          onEscapeKeyDown={(e) => e.preventDefault()}
        >
          <DialogHeader>
            <DialogTitle className="text-xl font-bold text-foreground">
              {t("call.ended")}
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

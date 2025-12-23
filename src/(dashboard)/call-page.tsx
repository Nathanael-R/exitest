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
import { toast } from "sonner";

const CALL_DOMAIN = "https://oculus-recorder.vercel.app";
//const CALL_DOMAIN = "https://awaken.exideus.de/portal";
const CODE_TO_LANGUAGE: Record<string, string> = {
  en: "en",
  es: "es",
  de: "de",
};

const navigate = (to: string) => {
  window.location.href = to;
};

const resolveLanguage = (code?: string | null) => {
  const normalizedCode = code?.split("-")[0] ?? "";
  return CODE_TO_LANGUAGE[normalizedCode] ?? CODE_TO_LANGUAGE.en;
};

function NewCallPage() {
  const { t, i18n } = useTranslation();
  const [user, setUser] = useState<User | null>(null);

  const [language, setLanguage] = useState(() =>
    resolveLanguage(i18n.language)
  );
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
      if (event.data?.type === "conversation_ended") {
        toast.success(
          t(
            "call.ended",
            "Your call has ended, your session is being processed."
          ),
          { duration: 5000 }
        );
        navigate("/student-dashboard");
      }
    };

    window.addEventListener("message", handlePostMessage);
    return () => window.removeEventListener("message", handlePostMessage);
  }, []);

  useEffect(() => {
    const resolvedLanguage = resolveLanguage(i18n.language);
    setLanguage(resolvedLanguage);
  }, [i18n.language, user?.displayName]);

  const handleLanguageChange = useCallback((code: string) => {
    setLanguage(resolveLanguage(code));
  }, []);

  if (!user) {
    return <div>Loading...</div>;
  }

  const iframeUrl = `${CALL_DOMAIN}?domain=${window.location.origin}&user_id=${user.uid}&user_email=${user.email}&user_name=${user.displayName}&language=${language}&portalType=adri&role=${role}&use_silent_observer=true`;

  console.log("Iframe URL Parameters:", {
    domain: window.location.origin,
    user_id: user.uid,
    user_email: user.email,
    user_name: user.displayName,
    language: language,
    portalType: "adri",
    role: role,
    use_silent_observer: true,
    fullUrl: iframeUrl,
  });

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
        key={`iframe-${language}`}
        id="portal-iframe"
        src={iframeUrl}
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

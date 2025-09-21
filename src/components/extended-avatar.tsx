import { endConversation, getConversation } from "@/api";
import {
  cacheMeetingEndMetadata,
  sendMeetingEndMetadata,
} from "@/api/sendMeetingEndMetadata";
import { Conversation as TavusConversation } from "@/components/cvi/components/conversation";
import { HairCheck } from "@/components/cvi/components/hair-check";
import TavusConversationWithTranscription from "@/components/Transcription";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { WORKFLOW_END_CONVERSATION_ENDPOINT } from "@/config";
import { useConversation } from "@/context/ConversationContext";
import { useIsMobile } from "@/hooks/use-mobile";
import { useAuth } from "@/lib/useAuth";
import { useAuthStore } from "@/lib/authStore";
import { Copy } from "lucide-react";
import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { useTranslation } from "react-i18next";

import { toast } from "sonner";

const CallScreen = () => {
  // const location = useLocation();
  const [loading, setLoading] = useState(false); // Loading state for join button
  const [layout, setLayout] = useState<"spotlight" | "side-by-side" | "grid">(
    "grid"
  );
  const [meetingStartTime, setMeetingStartTime] = useState<number | null>(null);
  const [elapsedTime, setElapsedTime] = useState(0);
  const [showFailureModal, setShowFailureModal] = useState(false);
  const [showEndDialog, setShowEndDialog] = useState(false);
  const isMobile = useIsMobile();
  const navigate = useNavigate();
  const { conversation, isInvited, setIsInvited, setConversation, language } =
    useConversation();

  const { t } = useTranslation();
  const { user } = useAuth();
  const name =
    user?.displayName?.trim() ||
    (user?.email ? user.email.split("@")[0] : "User");
  const [screen, setScreen] = useState<"hairCheck" | "call">("hairCheck");

  // Check for conversation ID and portal type in URL on component mount
  // used for mounting the sharing feature
  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const conversationIdFromUrl = params.get("conversation_id");
    const sharing = params.get("sharing");

    if (conversationIdFromUrl && user && sharing === "true") {
      setIsInvited(true);
      getConversation(conversationIdFromUrl)
        .then((fetchedConversation) => {
          setConversation(fetchedConversation);
          setScreen("call");
        })
        .catch((error) => {
          console.error("Failed to fetch conversation:", error);
          setShowFailureModal(true);
        });
    } else {
      setIsInvited(false);
    }
  }, [user, setIsInvited, setConversation]);


  const handleJoin = () => {
    setLoading(true);
    setScreen("call");
    setTimeout(() => setLoading(false), 300);
  };

  useEffect(() => {
    const handleBeforeUnload = (e: BeforeUnloadEvent) => {
      if (conversation && !isInvited) {
        sessionStorage.setItem("beforeUnloadTriggered", "true");
        endConversation(conversation.conversation_id);
        sendMeetingEndMetadata({
          conversation_id: conversation.conversation_id,
          end_time: new Date().toISOString(),
          end_strategy: "page_reload" as const,
          user_id: user?.uid,
          user_agent: navigator.userAgent,
          language: language,
        });

        // Set flag to show banner when user returns to page
        sessionStorage.setItem("showEndBanner", "true");

        const confirmationMessage = t("call.leaveConfirm", "You have an active meeting. Are you sure you want to leave? The meeting will end.");
        e.preventDefault();
        e.returnValue = confirmationMessage; // For older browsers
        return confirmationMessage;
      }
    };

    window.addEventListener("beforeunload", handleBeforeUnload);
    return () => {
      window.removeEventListener("beforeunload", handleBeforeUnload);
    };
  }, [conversation, isInvited, user, language, t]);

  const handleEndCall = async () => {
    // Check if beforeunload was already triggered
    if (sessionStorage.getItem("beforeUnloadTriggered") === "true") {
      // Clear the flag and return early to prevent duplicate execution
      sessionStorage.removeItem("beforeUnloadTriggered");
      setConversation(null);
      navigate(-1);
      return;
    }

    try {
      // if the user is a guest, just close his ui without actually ending the call
      if (!conversation || isInvited) {
        setConversation(null);
        navigate(-1);
        return;
      }

      // Call both Tavus API and webhook endpoint together

      // Prepare metadata for webhook
      const metadata = {
        conversation_id: conversation.conversation_id,
        end_time: new Date().toISOString(),
        end_strategy: "button_clicked" as const,
        user_id: user?.uid,
        user_agent: navigator.userAgent,
        language: language, // Add language code to the metadata
      };

      // Call Tavus API using the existing function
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
      toast(t("call.endErrorTitle", "Error ending conversation"), {
        description: t("call.endErrorDesc", "There was an issue ending the conversation. Please try again."),
      });
    } finally {
      setConversation(null);
      const role = useAuthStore.getState().role;
      if (role === "admin") {
        setShowEndDialog(true);
      } else {
        setShowEndDialog(true);
      }
    }
  };
  const formatTime = (seconds: number): string => {
    const hrs = Math.floor(seconds / 3600);
    const mins = Math.floor((seconds % 3600) / 60);
    const secs = seconds % 60;

    return `${hrs.toString().padStart(2, "0")}:${mins
      .toString()
      .padStart(2, "0")}:${secs.toString().padStart(2, "0")}`;
  };

  // Timer effect - update every second when in call screen
  useEffect(() => {
    let interval: ReturnType<typeof setInterval> | undefined;

    if (screen === "call" && conversation) {
      // Set the meeting start time if not already set
      if (meetingStartTime === null) {
        setMeetingStartTime(Date.now());
      }

      // Update elapsed time every second
      interval = setInterval(() => {
        if (meetingStartTime !== null) {
          setElapsedTime(Math.floor((Date.now() - meetingStartTime) / 1000));
        }
      }, 1000);
    } else {
      // Reset timer when not in call
      setMeetingStartTime(null);
      setElapsedTime(0);
    }

    return () => {
      if (interval !== undefined)
        clearInterval(interval as ReturnType<typeof setInterval>);
    };
  }, [screen, conversation, meetingStartTime]);

  return (
    <>
      {screen === "hairCheck" && (
        <div className="w-full min-h-[80vh] md:min-h-[86vh] p-4 md:p-6">
          <div className="h-full w-full rounded-3xl bg-gradient-to-br from-slate-900/40 to-slate-800/30 backdrop-blur-sm p-3 md:p-4">
            <div className="grid gap-4 md:gap-6 md:grid-cols-[2fr_1fr] items-stretch">
              <div className="relative rounded-2xl bg-black/70 p-2 md:p-3">
                <div className="absolute left-1/2 -translate-x-1/2 top-3 text-white text-sm md:text-base font-semibold z-20 capitalize">
                  {t("call.joiningAs", { name: String(user?.displayName || name) })}
                </div>
                <HairCheck
                  isJoinBtnLoading={loading}
                  onJoin={handleJoin}
                  onCancel={handleEndCall}
                  hideSidebar
                />
              </div>
              <div className="rounded-2xl bg-white/5 border border-white/10 p-6 md:p-8 flex flex-col justify-center items-center text-center text-white">
                <div className="space-y-2 md:space-y-3">
                  <div className="text-2xl md:text-3xl font-extrabold tracking-widest font-zendot uppercase">
                    {t("header.welcome", { name: String(user?.displayName || name) })}
                  </div>
                  <div className="text-xs md:text-sm opacity-70 tracking-widest font-orbitron">
                    {t("call.extendedAvatarAwaits", "ADRI'S EXTENDED AVATAR AWAITS")}
                  </div>
                </div>
                <div className="mt-6 md:mt-8 text-sm md:text-base opacity-90">
                  {t("call.readyToJoin", "Ready to join?")}
                </div>
                <Button
                  onClick={handleJoin}
                  className="mt-4 md:mt-6 rounded-full bg-white text-black hover:bg-white/90 px-8 md:px-10 py-6 md:py-6 h-auto text-base md:text-lg font-semibold"
                >
                  {t("call.joinNow", "Join Now")}
                </Button>
              </div>
            </div>
          </div>
        </div>
      )}

      {screen === "call" && conversation && (
        <>
          <div className="w-full md:flex md:space-x-4 p-3">
            <div className="md:flex-initial md:w-3/4 w-full">
              <div className="flex justify-between items-center mb-2 gap-2">
                <Badge className="text-lg">{formatTime(elapsedTime)}</Badge>
                <div className="flex gap-2">
                  <select
                    aria-label={t("call.changeLayout", "Change layout")}
                    value={layout}
                    onChange={(e) =>
                      setLayout(
                        e.target.value as "spotlight" | "side-by-side" | "grid"
                      )
                    }
                    className="h-8 px-2 rounded border border-white/20 bg-transparent text-white text-sm focus:outline-none"
                  >
                    <option className="text-black" value="spotlight">
                      {t("call.layout.spotlight", "Spotlight")}
                    </option>

                    {!isMobile && (
                      <option className="text-black" value="side-by-side">
                        {t("call.layout.sideBySide", "Side by side")}
                      </option>
                    )}
                    <option className="text-black" value="grid">
                      {t("call.layout.grid", "Grid")}
                    </option>
                  </select>
                  <Button
                    onClick={() => {
                      const shareUrl = `${window.location.origin}/call?conversation_id=${conversation.conversation_id}&sharing=true`;
                      navigator.clipboard.writeText(shareUrl);
                      toast(t("call.linkCopiedTitle", "Link Copied!"), {
                        description: t("call.linkCopiedDesc", "The conversation link has been copied to your clipboard."),
                      });
                    }}
                    variant="outline"
                    size="sm"
                    className="gap-2"
                  >
                    <Copy className="size-4" />
                    {t("call.shareLink", "Share Link")}
                  </Button>
                </div>
              </div>
              <TavusConversation
                conversationUrl={conversation.conversation_url}
                onLeave={handleEndCall}
                layout={layout}
              />
            </div>
            <div className="md:flex-initial md:w-1/4 w-full md:mt-0 mt-4">
              <div className="flex flex-col gap-4">
                <TavusConversationWithTranscription />
                {/* {greenscreenEnabled && (
                      <BackgroundCustomization />
                    )} */}
              </div>
            </div>
          </div>
        </>
      )}

      {/* Failure Modal */}
      <Dialog open={showFailureModal} onOpenChange={setShowFailureModal}>
        <DialogContent className="sm:max-w-md bg-background border-border/30">
          <DialogHeader>
            <DialogTitle className="text-xl font-bold text-foreground">
              {t("call.meetingFailed")}
            </DialogTitle>
          </DialogHeader>
          <div className="flex flex-col gap-4 py-4">
            <p className="text-muted-foreground">
              {t("call.failedToLoadDesc", "Failed to load the conversation. Please check the link and try again.")}
            </p>
            <div className="flex gap-2 justify-end">
              <Button
                variant="outline"
                onClick={() => {
                  setShowFailureModal(false);
                  window.location.href = "/";
                }}
              >
                {t("call.goHome")}
              </Button>
              <Button
                onClick={() => {
                  // Retry fetching the conversation
                  const params = new URLSearchParams(window.location.search);
                  const conversationIdFromUrl = params.get("conversation_id");
                  if (conversationIdFromUrl && user) {
                    getConversation(conversationIdFromUrl)
                      .then((fetchedConversation) => {
                        setConversation(fetchedConversation);
                        setScreen("call");
                        setShowFailureModal(false);
                      })
                      .catch((error) => {
                        console.error("Failed to fetch conversation:", error);
                        setShowFailureModal(true);
                      });
                  }
                }}
                >
                  {t("call.retry")}
              </Button>
            </div>
          </div>
        </DialogContent>
      </Dialog>

      {/* End-of-call Modal */}
      <Dialog open={showEndDialog} onOpenChange={setShowEndDialog}>
        <DialogContent className="sm:max-w-md bg-background border-border/30">
          <DialogHeader>
            <DialogTitle className="text-xl font-bold text-foreground">
              {t("call.ended")}
            </DialogTitle>
          </DialogHeader>
          <div className="flex flex-col gap-4 py-4">
            {useAuthStore.getState().role === "admin" ? (
              <div className="flex gap-2 justify-end">
                <Button
                  variant="outline"
                  onClick={() => {
                    setShowEndDialog(false);
                    navigate("/admin-dashboard/workflows/extended-truth-matrix");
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
    </>
  );
};

export default CallScreen;

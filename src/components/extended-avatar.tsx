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
import { Copy } from "lucide-react";
import { useEffect, useState } from "react";
import { useLocation } from "react-router-dom";
import { toast } from "sonner";

const CallScreen = () => {
  const location = useLocation();
  const { portalType } = location.state || {};
  const [loading, setLoading] = useState(false);
  const [layout, setLayout] = useState<"spotlight" | "side-by-side" | "grid">(
    "grid"
  );
  const [meetingStartTime, setMeetingStartTime] = useState<number | null>(null);
  const [elapsedTime, setElapsedTime] = useState(0);
  const [showFailureModal, setShowFailureModal] = useState(false);
  const isMobile = useIsMobile();

  const {
    conversation,
    isInvited,
    setIsInvited,
    setConversation,
    language,
    greenscreenEnabled,
    user,
  } = useConversation();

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
  }, [user, setIsInvited]);

  // Portal-specific information
  const portalInfo = {
    medical: {
      title: "Medical Intelligence Portal",
      color: "from-blue-500/20 to-blue-700/20",
      accent: "blue",
      description: "Access advanced medical insights and diagnostic support",
    },
    sales: {
      title: "Sales Intelligence Portal",
      color: "from-green-500/20 to-green-700/20",
      accent: "green",
      description: "Unlock sales strategies and customer insights",
    },
    coaching: {
      title: "Executive Coaching Portal",
      color: "from-purple-500/20 to-purple-700/20",
      accent: "purple",
      description: "Develop leadership skills and business acumen",
    },
    adri: {
      title: "ADRI Portal",
      color: "from-amber-500/20 to-amber-700/20",
      accent: "amber",
      description: "Advanced Data Research and Intelligence",
    },
  };

  const currentPortal = portalType ? portalInfo[portalType] : null;

  useEffect(() => {
    if (currentPortal) {
      console.log({ currentPortal });
    }
  }, [currentPortal]);

  const handleJoin = () => {
    setScreen("call");
  };

  // Handle page reload/close events
  useEffect(() => {
    // Create a debounced version of the end conversation function
    const handleBeforeUnload = (e: BeforeUnloadEvent) => {
      if (conversation && !isInvited) {
        // Set flag to prevent handleEnd from running
        sessionStorage.setItem("beforeUnloadTriggered", "true");

        // Directly call the end conversation and webhook functions.
        // Note: These are async fetch calls and may not complete reliably on page unload.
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

        const confirmationMessage =
          "You have an active meeting. Are you sure you want to leave? The meeting will end.";
        e.preventDefault();
        e.returnValue = confirmationMessage; // For older browsers
        return confirmationMessage;
      }
    };

    window.addEventListener("beforeunload", handleBeforeUnload);
    return () => {
      window.removeEventListener("beforeunload", handleBeforeUnload);
    };
  }, [conversation, isInvited, user]);

  const handleEndCall = async () => {
    // Check if beforeunload was already triggered
    if (sessionStorage.getItem("beforeUnloadTriggered") === "true") {
      // Clear the flag and return early to prevent duplicate execution
      sessionStorage.removeItem("beforeUnloadTriggered");
      setConversation(null);
      window.location.href = "/";
      console.warn("handleEnd called from beforeunload");
      return;
    }

    try {
      // if the user is a guest, just close his ui without actually ending the call
      if (!conversation || isInvited) {
        setConversation(null);
        window.location.href = "/";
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
      toast("Error ending conversation", {
        description:
          "There was an issue ending the conversation. Please try again.",
      });
    } finally {
      setConversation(null);

      window.location.href = "/";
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
    let interval: number | any = null;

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
      if (interval) {
        clearInterval(interval);
      }
    };
  }, [screen, conversation, meetingStartTime]);

  return (
    <>
      {screen === "hairCheck" && (
        <HairCheck
          isJoinBtnLoading={loading}
          onJoin={handleJoin}
          onCancel={handleEndCall}
        />
      )}

      {screen === "call" && conversation && (
        <>
          <div className="w-full md:flex md:space-x-4 p-3">
            <div className="md:flex-initial md:w-3/4 w-full">
              <div className="flex justify-between items-center mb-2 gap-2">
                <Badge className="text-lg">{formatTime(elapsedTime)}</Badge>
                <div className="flex gap-2">
                  <select
                    aria-label="Change layout"
                    value={layout}
                    onChange={(e) =>
                      setLayout(
                        e.target.value as "spotlight" | "side-by-side" | "grid"
                      )
                    }
                    className="h-8 px-2 rounded border border-white/20 bg-transparent text-white text-sm focus:outline-none"
                  >
                    <option className="text-black" value="spotlight">
                      Spotlight
                    </option>
                    {/* side-by-side is not available on mobile */}
                    {!isMobile && (
                      <option className="text-black" value="side-by-side">
                        Side by side
                      </option>
                    )}
                    <option className="text-black" value="grid">
                      Grid
                    </option>
                  </select>
                  <Button
                    onClick={() => {
                      const shareUrl = `${window.location.origin}/call?conversation_id=${conversation.conversation_id}&sharing=true`;
                      navigator.clipboard.writeText(shareUrl);
                      toast("Link Copied!", {
                        description:
                          "The conversation link has been copied to your clipboard.",
                      });
                    }}
                    variant="outline"
                    size="sm"
                    className="gap-2"
                  >
                    <Copy className="size-4" />
                    Share Link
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
              Meeting Failed to Load
            </DialogTitle>
          </DialogHeader>
          <div className="flex flex-col gap-4 py-4">
            <p className="text-muted-foreground">
              Failed to load the conversation. Please check the link and try
              again.
            </p>
            <div className="flex gap-2 justify-end">
              <Button
                variant="outline"
                onClick={() => {
                  setShowFailureModal(false);
                  window.location.href = "/";
                }}
              >
                Go to Homepage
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
                Retry
              </Button>
            </div>
          </div>
        </DialogContent>
      </Dialog>
    </>
  );
};

export default CallScreen;

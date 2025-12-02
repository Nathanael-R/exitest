import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Sparkles, Send, ThumbsUp, Eye } from "lucide-react";
import { toast } from "sonner";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";
import { db } from "@/lib/firebase";
import {
  collection,
  addDoc,
  updateDoc,
  doc,
  arrayUnion,
  arrayRemove,
  increment,
  serverTimestamp,
  query,
  orderBy,
  onSnapshot,
  limit,
} from "firebase/firestore";
import { useAuthStore } from "@/lib/authStore";
import { useNavigate } from "react-router-dom";
import { useTranslation } from "react-i18next";

interface FeatureRequest {
  id: string;
  title: string;
  description: string;
  votes: number;
  votedBy: string[];
  status: "under-review" | "planned" | "in-progress" | "completed";
  createdAt: string;
}

export function FeatureRequestTab() {
  const { user } = useAuthStore();
  const navigate = useNavigate();
  const [featureTitle, setFeatureTitle] = useState("");
  const [featureDesc, setFeatureDesc] = useState("");
  const [isSubmittingFeature, setIsSubmittingFeature] = useState(false);
  const [topRequests, setTopRequests] = useState<FeatureRequest[]>([]);
  const { t } = useTranslation();
  useEffect(() => {
    const q = query(
      collection(db, "feature_requests"),
      orderBy("votes", "desc"),
      limit(5)
    );

    const unsubscribe = onSnapshot(q, (snapshot) => {
      const requests = snapshot.docs.map((doc) => ({
        id: doc.id,
        ...doc.data(),
      })) as FeatureRequest[];
      setTopRequests(requests);
    });

    return () => unsubscribe();
  }, []);

  const handleFeatureSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!user) return;

    setIsSubmittingFeature(true);

    try {
      await addDoc(collection(db, "feature_requests"), {
        title: featureTitle,
        description: featureDesc,
        votes: 1,
        votedBy: [user.uid],
        status: "under-review",
        userId: user.uid,
        createdAt: serverTimestamp(),
      });

      toast.success("Feature request submitted!", {
        description: "Thanks for your idea. We'll look into it.",
      });

      setFeatureTitle("");
      setFeatureDesc("");
    } catch (error) {
      console.error("Error submitting feature:", error);
      toast.error("Failed to submit request. Please try again.");
    } finally {
      setIsSubmittingFeature(false);
    }
  };

  const handleVote = async (request: FeatureRequest) => {
    if (!user) return;

    const hasVoted = request.votedBy.includes(user.uid);
    const ref = doc(db, "feature_requests", request.id);

    try {
      if (hasVoted) {
        await updateDoc(ref, {
          votes: increment(-1),
          votedBy: arrayRemove(user.uid),
        });
      } else {
        await updateDoc(ref, {
          votes: increment(1),
          votedBy: arrayUnion(user.uid),
        });
      }
    } catch (error) {
      console.error("Error voting:", error);
      toast.error("Failed to update vote");
    }
  };

  return (
    <>
      <div className="mb-6 p-4 rounded-xl bg-white/5 border border-white/10 flex items-start gap-4 shadow-[inset_0_0_30px_rgba(0,0,0,0.5)]">
        <div className="mt-1 p-2 rounded-full bg-white/5 border border-white/5">
          <Sparkles className="w-4 h-4 text-white/70" />
        </div>
        <div className="space-y-2">
          <div className="flex-1">
            <p className="text-sm text-white font-medium">
              {t("exploreTab.feedback.tabs.featureRequest.items.title")}
            </p>
            <p className="text-xs text-white/50 mt-1 leading-relaxed">
              {t("exploreTab.feedback.tabs.featureRequest.items.desc")}
            </p>
          </div>
          <div className="flex gap-2">
            <Button
              variant="outline"
              size="sm"
              onClick={() => navigate("/feature-requests")}
              className="h-8 text-xs bg-blue-500/10 border-blue-500/30 text-blue-300 hover:bg-blue-500/20 hover:border-blue-500/50 transition-all duration-300"
            >
              <Eye className="w-3 h-3 mr-1.5" />
              {t("exploreTab.feedback.tabs.featureRequest.items.all")}
            </Button>
            <Popover>
              <PopoverTrigger asChild>
                <Button
                  variant="outline"
                  size="sm"
                  className="h-8 text-xs bg-white/5 border-white/10 text-white/70 hover:bg-white/10 hover:text-white hover:border-white/20 transition-all duration-300"
                >
                  {t("exploreTab.feedback.tabs.featureRequest.items.top5")}
                </Button>
              </PopoverTrigger>
              <PopoverContent
                className="w-80 bg-black/90 border-white/10 text-white backdrop-blur-xl p-0 shadow-[0_20px_60px_-10px_rgba(0,0,0,0.8)]"
                align="end"
              >
                <div className="p-4 border-b border-white/10 bg-white/5">
                  <h4 className="font-medium text-sm text-white">
                    Top Requested Features
                  </h4>
                </div>
                <div className="p-2 space-y-1">
                  {topRequests.length === 0 ? (
                    <div className="p-4 text-center text-xs text-white/40">
                      No requests yet. Be the first!
                    </div>
                  ) : (
                    topRequests.map((req, i) => (
                      <div
                        key={req.id}
                        className="flex items-center gap-3 p-3 rounded-lg hover:bg-white/5 transition-colors group cursor-default border border-transparent hover:border-white/5"
                      >
                        <span className="text-xs font-mono text-white/30 w-5 group-hover:text-white/60 transition-colors">
                          #{i + 1}
                        </span>
                        <div className="flex-1 min-w-0">
                          <p className="text-sm font-medium truncate text-white/80 group-hover:text-white transition-colors">
                            {req.title}
                          </p>
                          <div className="flex items-center gap-3 mt-1">
                            <span
                              className={`text-[10px] px-1.5 py-0.5 rounded bg-white/5 border border-white/5 text-white/50 capitalize ${
                                req.status === "in-progress"
                                  ? "border-emerald-500/20 text-emerald-400/80"
                                  : req.status === "planned"
                                  ? "border-blue-500/20 text-blue-400/80"
                                  : ""
                              }`}
                            >
                              {req.status.replace("-", " ")}
                            </span>
                            <button
                              onClick={(e) => {
                                e.stopPropagation();
                                handleVote(req);
                              }}
                              className={`flex items-center gap-1.5 text-[10px] transition-all ${
                                user && req.votedBy.includes(user.uid)
                                  ? "text-white font-bold drop-shadow-[0_0_5px_rgba(255,255,255,0.5)]"
                                  : "text-white/30 hover:text-white/70"
                              }`}
                            >
                              <ThumbsUp className="w-3 h-3" />
                              {req.votes}
                            </button>
                          </div>
                        </div>
                      </div>
                    ))
                  )}
                </div>
              </PopoverContent>
            </Popover>
          </div>
        </div>
      </div>

      <form onSubmit={handleFeatureSubmit} className="space-y-5">
        <div className="space-y-2">
          <Label
            htmlFor="title"
            className="text-white/60 text-xs uppercase tracking-wider"
          >
            {t("exploreTab.feedback.tabs.featureRequest.items.featureTitle")}
          </Label>
          <Input
            id="title"
            placeholder="e.g., Dark Mode Toggle"
            value={featureTitle}
            onChange={(e) => setFeatureTitle(e.target.value)}
            className="bg-black/40 border-white/10 focus:border-white/30 focus:ring-0 focus:bg-black/60 placeholder:text-white/20 transition-all duration-300 h-11"
            required
          />
        </div>
        <div className="space-y-2">
          <Label
            htmlFor="desc"
            className="text-white/60 text-xs uppercase tracking-wider"
          >
            {t("exploreTab.feedback.tabs.featureRequest.items.featureDesc")}
          </Label>
          <Textarea
            id="desc"
            placeholder="Describe how this feature would help you..."
            value={featureDesc}
            onChange={(e) => setFeatureDesc(e.target.value)}
            className="bg-black/40 border-white/10 focus:border-white/30 focus:ring-0 focus:bg-black/60 min-h-[120px] placeholder:text-white/20 transition-all duration-300 resize-none"
            required
          />
        </div>
        <Button
          type="submit"
          className="w-full bg-white text-black hover:bg-white/90 shadow-[0_0_20px_rgba(255,255,255,0.1)] hover:shadow-[0_0_30px_rgba(255,255,255,0.2)] transition-all duration-300 font-medium h-11"
          disabled={isSubmittingFeature}
        >
          {isSubmittingFeature ? "Submitting..." : "Submit Request"}
          {!isSubmittingFeature && <Send className="w-4 h-4 ml-2" />}
        </Button>
      </form>
    </>
  );
}

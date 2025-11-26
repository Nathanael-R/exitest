import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { ScrollArea } from "@/components/ui/scroll-area";
import {
  MessageSquarePlus,
  Send,
  Sparkles,
  History,
  Star,
  ThumbsUp,
} from "lucide-react";
import { changelogData } from "@/data/changelog";
import { toast } from "sonner";
import { Badge } from "@/components/ui/badge";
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

interface FeatureRequest {
  id: string;
  title: string;
  description: string;
  votes: number;
  votedBy: string[];
  status: "under-review" | "planned" | "in-progress" | "completed";
  createdAt: any;
}

export default function FeedbackWidget() {
  const [open, setOpen] = useState(false);
  const [activeTab, setActiveTab] = useState("changelog");
  const { user } = useAuthStore();

  // Feature Request State
  const [featureTitle, setFeatureTitle] = useState("");
  const [featureDesc, setFeatureDesc] = useState("");
  const [isSubmittingFeature, setIsSubmittingFeature] = useState(false);
  const [topRequests, setTopRequests] = useState<FeatureRequest[]>([]);

  // Feedback State
  const [rating, setRating] = useState(0);
  const [feedbackText, setFeedbackText] = useState("");
  const [isSubmittingFeedback, setIsSubmittingFeedback] = useState(false);

  // Fetch Top Requests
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
        votes: 1, // Auto-vote for own request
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

  const handleFeedbackSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!user) return;

    if (rating === 0) {
      toast.error("Please select a rating");
      return;
    }
    setIsSubmittingFeedback(true);

    try {
      await addDoc(collection(db, "surveys"), {
        rating,
        feedback: feedbackText,
        userId: user.uid,
        createdAt: serverTimestamp(),
      });

      toast.success("Feedback received!", {
        description: "Thank you for helping us improve.",
      });

      setRating(0);
      setFeedbackText("");
    } catch (error) {
      console.error("Error submitting feedback:", error);
      toast.error("Failed to submit feedback. Please try again.");
    } finally {
      setIsSubmittingFeedback(false);
    }
  };

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>
        <Button
          className="fixed bottom-6 right-6 z-50 h-14 w-14 rounded-full bg-gradient-to-br from-violet-600 to-indigo-600 text-white shadow-[0_0_20px_rgba(124,58,237,0.5)] hover:shadow-[0_0_35px_rgba(124,58,237,0.8)] border border-white/20 hover:scale-110 transition-all duration-300 group"
          size="icon"
        >
          <MessageSquarePlus className="h-6 w-6 text-white group-hover:rotate-12 transition-transform duration-300" />
        </Button>
      </DialogTrigger>
      <DialogContent className="sm:max-w-[500px] bg-black/80 border-white/10 text-white backdrop-blur-2xl shadow-[0_0_50px_rgba(0,0,0,0.5),inset_0_0_20px_rgba(255,255,255,0.02)]">
        <DialogHeader>
          <DialogTitle className="text-xl font-bold text-white drop-shadow-[0_0_10px_rgba(255,255,255,0.3)]">
            Feedback & Updates
          </DialogTitle>
        </DialogHeader>

        <Tabs
          value={activeTab}
          onValueChange={setActiveTab}
          className="w-full mt-4"
        >
          <TabsList className="w-full grid grid-cols-3 bg-black/40 border border-white/5 rounded-lg p-1 backdrop-blur-md">
            <TabsTrigger
              value="changelog"
              className="data-[state=active]:bg-white/10 data-[state=active]:text-white data-[state=active]:border-white/10 data-[state=active]:shadow-[0_0_15px_rgba(255,255,255,0.05)] transition-all duration-300 rounded-md border border-transparent"
            >
              <History className="w-4 h-4 mr-2" />
              Updates
            </TabsTrigger>
            <TabsTrigger
              value="feature"
              className="data-[state=active]:bg-white/10 data-[state=active]:text-white data-[state=active]:border-white/10 data-[state=active]:shadow-[0_0_15px_rgba(255,255,255,0.05)] transition-all duration-300 rounded-md border border-transparent"
            >
              <Sparkles className="w-4 h-4 mr-2" />
              Request
            </TabsTrigger>
            <TabsTrigger
              value="feedback"
              className="data-[state=active]:bg-white/10 data-[state=active]:text-white data-[state=active]:border-white/10 data-[state=active]:shadow-[0_0_15px_rgba(255,255,255,0.05)] transition-all duration-300 rounded-md border border-transparent"
            >
              <Star className="w-4 h-4 mr-2" />
              Survey
            </TabsTrigger>
          </TabsList>

          {/* Changelog Tab */}
          <TabsContent value="changelog" className="mt-6">
            <ScrollArea className="h-[400px] pr-4">
              <div className="space-y-6">
                {changelogData.map((entry, index) => (
                  <div
                    key={index}
                    className="relative pl-6 border-l border-white/10 pb-8 last:pb-0 group"
                  >
                    <div className="absolute -left-[5px] top-0 h-2.5 w-2.5 rounded-full bg-white/20 ring-4 ring-black group-hover:bg-white group-hover:shadow-[0_0_10px_rgba(255,255,255,0.5)] transition-all duration-500" />
                    <div className="flex items-center gap-3 mb-2">
                      <span className="text-sm font-mono text-white/50 group-hover:text-white/80 transition-colors">
                        {entry.version}
                      </span>
                      <span className="text-xs text-white/30">
                        • {entry.date}
                      </span>
                      <Badge
                        variant="outline"
                        className="ml-auto border-white/10 text-[10px] uppercase tracking-wider bg-white/5 text-white/60"
                      >
                        {entry.type}
                      </Badge>
                    </div>
                    <h3 className="text-lg font-medium text-white mb-3 group-hover:text-white transition-colors group-hover:drop-shadow-[0_0_8px_rgba(255,255,255,0.3)]">
                      {entry.title}
                    </h3>
                    <ul className="space-y-2">
                      {entry.changes.map((change, i) => (
                        <li
                          key={i}
                          className="text-sm text-white/60 flex items-start gap-3 group-hover:text-white/80 transition-colors"
                        >
                          <span className="block mt-1.5 h-1 w-1 rounded-full bg-white/20 shrink-0" />
                          {change}
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            </ScrollArea>
          </TabsContent>

          {/* Feature Request Tab */}
          <TabsContent value="feature" className="mt-6">
            <div className="mb-6 p-4 rounded-xl bg-white/5 border border-white/10 flex items-start gap-4 shadow-[inset_0_0_30px_rgba(0,0,0,0.5)]">
              <div className="mt-1 p-2 rounded-full bg-white/5 border border-white/5">
                <Sparkles className="w-4 h-4 text-white/70" />
              </div>
              <div className="flex-1">
                <p className="text-sm text-white font-medium">Have an idea?</p>
                <p className="text-xs text-white/50 mt-1 leading-relaxed">
                  Check if it's already requested before submitting.
                </p>
              </div>
              <Popover>
                <PopoverTrigger asChild>
                  <Button
                    variant="outline"
                    size="sm"
                    className="h-8 text-xs bg-white/5 border-white/10 text-white/70 hover:bg-white/10 hover:text-white hover:border-white/20 transition-all duration-300"
                  >
                    View Top 5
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

            <form onSubmit={handleFeatureSubmit} className="space-y-5">
              <div className="space-y-2">
                <Label
                  htmlFor="title"
                  className="text-white/60 text-xs uppercase tracking-wider"
                >
                  Feature Title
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
                  Description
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
          </TabsContent>

          {/* Feedback/Survey Tab */}
          <TabsContent value="feedback" className="mt-6">
            <form onSubmit={handleFeedbackSubmit} className="space-y-6">
              <div className="space-y-3 text-center py-6 bg-white/5 rounded-xl border border-white/5 shadow-[inset_0_0_30px_rgba(0,0,0,0.5)]">
                <Label className="text-sm text-white/80 font-medium">
                  How would you rate your experience?
                </Label>
                <div className="flex justify-center gap-3 mt-4">
                  {[1, 2, 3, 4, 5].map((star) => (
                    <button
                      key={star}
                      type="button"
                      onClick={() => setRating(star)}
                      className={`p-2 transition-all duration-300 hover:scale-110 ${
                        rating >= star
                          ? "text-white drop-shadow-[0_0_10px_rgba(255,255,255,0.8)]"
                          : "text-white/10 hover:text-white/30"
                      }`}
                    >
                      <Star
                        className={`w-8 h-8 ${
                          rating >= star ? "fill-current" : ""
                        }`}
                      />
                    </button>
                  ))}
                </div>
              </div>

              <div className="space-y-2">
                <Label
                  htmlFor="feedback"
                  className="text-white/60 text-xs uppercase tracking-wider"
                >
                  Tell us more (optional)
                </Label>
                <Textarea
                  id="feedback"
                  placeholder="What do you like? What can we improve?"
                  value={feedbackText}
                  onChange={(e) => setFeedbackText(e.target.value)}
                  className="bg-black/40 border-white/10 focus:border-white/30 focus:ring-0 focus:bg-black/60 min-h-[120px] placeholder:text-white/20 transition-all duration-300 resize-none"
                />
              </div>

              <Button
                type="submit"
                className="w-full bg-white text-black hover:bg-white/90 shadow-[0_0_20px_rgba(255,255,255,0.1)] hover:shadow-[0_0_30px_rgba(255,255,255,0.2)] transition-all duration-300 font-medium h-11"
                disabled={isSubmittingFeedback}
              >
                {isSubmittingFeedback ? "Sending..." : "Send Feedback"}
                {!isSubmittingFeedback && <Send className="w-4 h-4 ml-2" />}
              </Button>
            </form>
          </TabsContent>
        </Tabs>
      </DialogContent>
    </Dialog>
  );
}

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Star, Send } from "lucide-react";
import { toast } from "sonner";
import { db } from "@/lib/firebase";
import { collection, addDoc, serverTimestamp } from "firebase/firestore";
import { useAuthStore } from "@/lib/authStore";
import { useTranslation } from "react-i18next";

export function SurveyTab() {
  const { user } = useAuthStore();
  const [rating, setRating] = useState(0);
  const [feedbackText, setFeedbackText] = useState("");
  const [isSubmittingFeedback, setIsSubmittingFeedback] = useState(false);
  const { t } = useTranslation();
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
    <form onSubmit={handleFeedbackSubmit} className="space-y-6">
      <div className="space-y-3 text-center py-6 bg-white/5 rounded-xl border border-white/5 shadow-[inset_0_0_30px_rgba(0,0,0,0.5)]">
        <Label className="text-sm text-white/80 font-medium">
          {t("exploreTab.feedback.tabs.survey.items.rating")}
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
                className={`w-8 h-8 ${rating >= star ? "fill-current" : ""}`}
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
          {t("exploreTab.feedback.tabs.survey.items.desc")}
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
        {isSubmittingFeedback ? t("exploreTab.feedback.tabs.survey.items.sending") : t("exploreTab.feedback.tabs.survey.items.send")}
        {!isSubmittingFeedback && <Send className="w-4 h-4 ml-2" />}
      </Button>
    </form>
  );
}

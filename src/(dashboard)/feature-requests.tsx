import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  ThumbsUp,
  Search,
  Filter,
  ArrowLeft,
  Sparkles,
  Zap,
} from "lucide-react";
import { toast } from "sonner";
import {
  collection,
  updateDoc,
  doc,
  arrayUnion,
  arrayRemove,
  increment,
  query,
  orderBy,
  onSnapshot,
} from "firebase/firestore";
import { db } from "@/lib/firebase";
import { useAuthStore } from "@/lib/authStore";
import { useNavigate } from "react-router-dom";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import BackToDashboardButton from "@/components/BackToDashboardButton";

interface FeatureRequest {
  id: string;
  title: string;
  description: string;
  votes: number;
  votedBy: string[];
  status: "under-review" | "planned" | "in-progress" | "completed";
  createdAt: any;
  userId: string;
}

type SortOption = "votes" | "recent";
type StatusFilter =
  | "all"
  | "under-review"
  | "planned"
  | "in-progress"
  | "completed";

export default function FeatureRequestsPage() {
  const { user } = useAuthStore();
  const navigate = useNavigate();
  const [searchQuery, setSearchQuery] = useState("");
  const [allRequests, setAllRequests] = useState<FeatureRequest[]>([]);
  const [sortBy, setSortBy] = useState<SortOption>("votes");
  const [statusFilter, setStatusFilter] = useState<StatusFilter>("all");
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const q = query(
      collection(db, "feature_requests"),
      orderBy(sortBy === "votes" ? "votes" : "createdAt", "desc")
    );

    const unsubscribe = onSnapshot(
      q,
      (snapshot) => {
        const requests = snapshot.docs.map((doc) => ({
          id: doc.id,
          ...doc.data(),
        })) as FeatureRequest[];
        setAllRequests(requests);
        setIsLoading(false);
      },
      (error) => {
        console.error("Error fetching requests:", error);
        setIsLoading(false);
        toast.error("Failed to load feature requests");
      }
    );

    return () => unsubscribe();
  }, [sortBy]);

  const handleVote = async (request: FeatureRequest) => {
    if (!user) {
      toast.error("Please login to vote");
      return;
    }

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

  const filteredRequests = allRequests.filter((req) => {
    const matchesSearch =
      req.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      req.description.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesStatus = statusFilter === "all" || req.status === statusFilter;
    return matchesSearch && matchesStatus;
  });

  const getStatusColor = (status: string) => {
    switch (status) {
      case "completed":
        return "border-green-500/30 bg-green-500/10 text-green-400 shadow-[0_0_10px_rgba(74,222,128,0.1)]";
      case "in-progress":
        return "border-emerald-500/30 bg-emerald-500/10 text-emerald-400 shadow-[0_0_10px_rgba(52,211,153,0.1)]";
      case "planned":
        return "border-blue-500/30 bg-blue-500/10 text-blue-400 shadow-[0_0_10px_rgba(96,165,250,0.1)]";
      default:
        return "border-white/10 bg-white/5 text-white/50";
    }
  };

  return (
    <div className="min-h-screen bg-black text-white p-4 sm:p-6 lg:p-8 relative w-full">
      <div className="max-w-7xl mx-auto relative z-10">
        <div className="mb-12">
          <BackToDashboardButton />
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
            <div>
              <h1 className="text-4xl sm:text-5xl font-bold mb-4 bg-gradient-to-r from-white via-white/90 to-white/50 bg-clip-text text-transparent tracking-tight">
                Feature Requests
              </h1>
              <p className="text-white/50 text-lg max-w-2xl leading-relaxed">
                Help shape the future of our platform. Vote on features you want
                to see next or submit your own innovative ideas.
              </p>
            </div>

            <div className="flex items-center gap-3 px-4 py-2 rounded-full bg-white/5 border border-white/10 backdrop-blur-md">
              <Zap className="w-4 h-4 text-yellow-400 fill-yellow-400" />
              <span className="text-sm font-medium text-white/80">
                {allRequests.reduce((acc, req) => acc + req.votes, 0)} Total
                Votes
              </span>
            </div>
          </div>
        </div>

        <div className="sticky top-4 z-50 mb-8">
          <div className="bg-black/60 backdrop-blur-xl border border-white/10 rounded-2xl p-2 shadow-[0_8px_32px_rgba(0,0,0,0.5)] ring-1 ring-white/5">
            <div className="flex flex-col sm:flex-row gap-2">
              <div className="flex-1 relative group">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-white/30 group-focus-within:text-white/70 transition-colors" />
                <Input
                  type="text"
                  placeholder="Search ideas..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="pl-10 h-10 bg-transparent border-transparent focus:bg-white/5 focus:border-white/10 focus:ring-0 text-white placeholder:text-white/30 transition-all rounded-xl"
                />
              </div>

              <div className="h-px sm:h-10 w-full sm:w-px bg-white/10 mx-2 hidden sm:block" />

              <div className="flex gap-2">
                <Select
                  value={sortBy}
                  onValueChange={(v) => setSortBy(v as SortOption)}
                >
                  <SelectTrigger className="w-full sm:w-[160px] h-10 bg-transparent border-transparent hover:bg-white/5 focus:bg-white/5 text-white/80 rounded-xl transition-colors">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent className="bg-black/90 backdrop-blur-xl border-white/10 text-white rounded-xl shadow-2xl">
                    <SelectItem value="votes">Most Popular</SelectItem>
                    <SelectItem value="recent">Newest First</SelectItem>
                  </SelectContent>
                </Select>

                <Select
                  value={statusFilter}
                  onValueChange={(v) => setStatusFilter(v as StatusFilter)}
                >
                  <SelectTrigger className="w-full sm:w-[160px] h-10 bg-transparent border-transparent hover:bg-white/5 focus:bg-white/5 text-white/80 rounded-xl transition-colors">
                    <Filter className="w-4 h-4 mr-2 opacity-50" />
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent className="bg-black/90 backdrop-blur-xl border-white/10 text-white rounded-xl shadow-2xl">
                    <SelectItem value="all">All Status</SelectItem>
                    <SelectItem value="under-review">Under Review</SelectItem>
                    <SelectItem value="planned">Planned</SelectItem>
                    <SelectItem value="in-progress">In Progress</SelectItem>
                    <SelectItem value="completed">Completed</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>
          </div>
        </div>

        <div className="mb-6 flex items-center justify-between px-2">
          <span className="text-sm text-white/40 font-medium tracking-wide uppercase">
            {isLoading
              ? "Loading..."
              : `${filteredRequests.length} Ideas Found`}
          </span>
        </div>

        {isLoading ? (
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {[1, 2, 3, 4, 5, 6].map((i) => (
              <div
                key={i}
                className="h-64 rounded-2xl bg-white/5 animate-pulse border border-white/5"
              />
            ))}
          </div>
        ) : filteredRequests.length === 0 ? (
          <div className="flex flex-col items-center justify-center py-32 text-center">
            <div className="w-20 h-20 rounded-full bg-white/5 flex items-center justify-center mb-6 border border-white/10">
              <Sparkles className="w-8 h-8 text-white/20" />
            </div>
            <h3 className="text-xl font-semibold text-white mb-2">
              No ideas found
            </h3>
            <p className="text-white/40 max-w-sm">
              We couldn't find any feature requests matching your search. Try
              adjusting your filters or search terms.
            </p>
          </div>
        ) : (
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3 pb-20">
            {filteredRequests.map((request, index) => {
              const hasVoted = user && request.votedBy.includes(user.uid);
              return (
                <div
                  key={request.id}
                  className="group relative bg-white/[0.02] hover:bg-white/[0.04] backdrop-blur-sm border border-white/5 hover:border-white/10 rounded-2xl p-6 transition-all duration-500 hover:shadow-[0_0_50px_rgba(0,0,0,0.5)] hover:-translate-y-1 flex flex-col"
                  style={{ animationDelay: `${index * 50}ms` }}
                >
                  <div className="mb-4 flex items-start justify-between">
                    <span
                      className={`text-[10px] font-medium px-2.5 py-1 rounded-full border tracking-wide uppercase ${getStatusColor(
                        request.status
                      )}`}
                    >
                      {request.status.replace("-", " ")}
                    </span>
                    {request.createdAt && (
                      <span className="text-xs text-white/20 font-mono">
                        {new Date(
                          request.createdAt.toDate()
                        ).toLocaleDateString(undefined, {
                          month: "short",
                          day: "numeric",
                        })}
                      </span>
                    )}
                  </div>

                  <h3 className="text-xl font-semibold mb-3 text-white/90 group-hover:text-white transition-colors line-clamp-2 leading-tight">
                    {request.title}
                  </h3>

                  <p className="text-sm text-white/50 mb-6 flex-1 line-clamp-4 leading-relaxed group-hover:text-white/60 transition-colors">
                    {request.description}
                  </p>

                  <div className="pt-4 border-t border-white/5 flex items-center justify-between">
                    <div className="flex -space-x-2">
                      {request.votes > 0 && (
                        <div className="w-6 h-6 rounded-full bg-white/10 border border-black flex items-center justify-center text-[10px] text-white/60">
                          {Math.min(request.votes, 3)}
                        </div>
                      )}
                    </div>

                    <button
                      onClick={() => handleVote(request)}
                      className={`flex items-center gap-2 px-4 py-2 rounded-xl transition-all duration-300 ${
                        hasVoted
                          ? "bg-white text-black shadow-[0_0_20px_rgba(255,255,255,0.3)] hover:bg-white/90 scale-105"
                          : "bg-white/5 text-white/40 hover:bg-white/10 hover:text-white hover:scale-105"
                      }`}
                    >
                      <ThumbsUp
                        className={`w-4 h-4 ${hasVoted ? "fill-current" : ""}`}
                      />
                      <span className="font-bold text-sm">{request.votes}</span>
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
}

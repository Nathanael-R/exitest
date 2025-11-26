import { useAuth } from "@/lib/useAuth";
import { useQuery } from "@tanstack/react-query";
import { useTranslation } from "react-i18next";
import { Card, CardDescription, CardHeader, CardTitle } from "../ui/card";
import { Progress } from "@/components/ui/progress";

interface UserLimits {
  // Only field from Firestore: remaining seconds of trial calls
  remainingSeconds: number;
}

const fetchUserLimits = async (userId: string): Promise<UserLimits> => {
  const { doc, getDoc } = await import("firebase/firestore");
  const { db } = await import("@/lib/firebase");
  const userSettingsRef = doc(db, "userSettings", userId);
  const userSettingsSnap = await getDoc(userSettingsRef);

  const TRIAL_MINUTES = 45;
  const TRIAL_SECONDS = TRIAL_MINUTES * 60; // 2700 seconds

  if (userSettingsSnap.exists()) {
    const settings = userSettingsSnap.data();
    // callRemaining is stored in seconds
    // If callRemaining doesn't exist (new user), default to full trial amount
    const remainingSeconds =
      settings.callRemaining !== undefined
        ? Number(settings.callRemaining)
        : TRIAL_SECONDS;

    return { remainingSeconds };
  }

  // New user without settings document gets full trial
  return { remainingSeconds: TRIAL_SECONDS };
};

function WelcomeHeader() {
  const { user } = useAuth();
  const { t } = useTranslation();
  const userId = user?.uid || "";

  const { data: userLimits, isLoading } = useQuery<UserLimits>({
    queryKey: ["user-limits", userId],
    queryFn: () => fetchUserLimits(userId),
    enabled: !!userId,
    staleTime: 5 * 60 * 1000, // 5 minutes
  });

  const name =
    user?.displayName?.trim() ||
    (user?.email ? user.email.split("@")[0] : "User");

  // callRemaining is in seconds; convert to minutes for display
  const remainingMinutes = Math.floor((userLimits?.remainingSeconds || 0) / 60);
  const totalMinutes = 45; // do not change per requirements
  const usedMinutes = Math.max(0, totalMinutes - remainingMinutes);
  const progressPct =
    totalMinutes > 0 ? Math.round((usedMinutes / totalMinutes) * 100) : 0;
  return (
    <Card className="mt-5 border-white/10 backdrop-blur-xl bg-transparent">
      <CardHeader className="flex flex-col items-center">
        <CardTitle className="font-zendot text-2xl tracking-[0.2em] text-white mb-2">
          {t("header.welcome", { name: name?.toUpperCase?.() || name })}
        </CardTitle>
        <CardDescription className="w-full text-white/70">
          {isLoading ? (
            "Loading usage data..."
          ) : (
            <div className="max-w-6xl mx-auto space-y-7">
              <p className="text-white text-xl mt-3 text-center">
                {t("avatar.userStats.heading")}
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
                <div className="text-center">
                  <div className="text-xs uppercase tracking-wider text-white/60 mb-1">
                    {t("avatar.userStats.items.used.label")}
                  </div>
                  <div className="text-4xl font-semibold text-white">
                    {usedMinutes}
                  </div>
                  <div className="text-xs text-white/60 mt-1">
                    {t("avatar.userStats.items.used.unit")}
                  </div>
                </div>
                <div className="text-center">
                  <div className="text-xs uppercase tracking-wider text-white/60 mb-1">
                    {t("avatar.userStats.items.remaining.label")}
                  </div>
                  <div className="text-4xl font-semibold text-white">
                    {Math.max(0, remainingMinutes)}
                  </div>
                  <div className="text-xs text-white/60 mt-1">
                    {t("avatar.userStats.items.remaining.unit")}
                  </div>
                </div>
                <div className="text-center">
                  <div className="text-xs uppercase tracking-wider text-white/60 mb-1">
                    {t("avatar.userStats.items.progress.label")}
                  </div>
                  <div className="text-4xl font-semibold text-white">
                    {Math.max(0, Math.min(100, progressPct))}%
                  </div>
                  <div className="text-xs text-white/60 mt-1">
                    {t("avatar.userStats.items.progress.complete")}
                  </div>
                </div>
              </div>

              <div className="flex items-center justify-between">
                <span className="text-sm text-white/80">
                  {t("avatar.userStats.trial.progress")}
                </span>
                <span className="text-xs text-white/60">
                  {usedMinutes} / {totalMinutes} minutes
                </span>
              </div>

              <Progress
                value={Math.max(0, Math.min(100, progressPct))}
                className="bg-white/10 h-2"
              />

              {remainingMinutes > 0 ? (
                <p className="text-sm text-white/80">
                  {t("avatar.userStats.remaining.title", {
                    minutes: remainingMinutes,
                  })}
                </p>
              ) : (
                <p className="text-sm text-white/80">
                  {t("avatar.userStats.expired.title", {
                    used: usedMinutes,
                    total: totalMinutes,
                  })}
                </p>
              )}
            </div>
          )}
        </CardDescription>
      </CardHeader>
    </Card>
  );
}

export default WelcomeHeader;

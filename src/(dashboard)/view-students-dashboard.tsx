import PopupUI from "@/components/admin-dashboard/popup-ui";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuLabel,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Input } from "@/components/ui/input";
import { Separator } from "@/components/ui/separator";
import { useAllStudents } from "@/data/hooks/admin-dashboard/useAllStudents";
import { CirclePlus, Crown, Search } from "lucide-react";
import { useTranslation } from "react-i18next";
import LanguageSwitcher from "@/components/language-switcher";
import { useMemo, useState } from "react";

export default function ViewStudentsDashboard() {
  const { t } = useTranslation();
  const { data } = useAllStudents();
  const [searchTerm, setSearchTerm] = useState("");
  const [level, setLevel] = useState<"all" | "pro" | "free">("all");
  const [lastSeen, setLastSeen] = useState<
    | "any"
    | "24h"
    | "7d"
    | "30d"
    | "90d"
    | "12m"
    | ">12m"
  >("any");

  function parseLastCall(val?: string): Date | null {
    if (!val) return null;
    const trimmed = val.trim();
    if (!trimmed || trimmed === "—" || trimmed.toLowerCase() === "n/a") return null;
    // Try native parse, then a loose fallback
    const first = new Date(trimmed);
    if (!Number.isNaN(first.getTime())) return first;
    const fallback = new Date(trimmed.replace(" - ", " "));
    return Number.isNaN(fallback.getTime()) ? null : fallback;
  }

  const filtered = useMemo(() => {
    const list = data ?? [];
    const now = new Date();
    let threshold: Date | null = null;
    switch (lastSeen) {
      case "24h":
        threshold = new Date(now.getTime() - 24 * 60 * 60 * 1000);
        break;
      case "7d":
        threshold = new Date(now.getTime() - 7 * 24 * 60 * 60 * 1000);
        break;
      case "30d":
        threshold = new Date(now.getTime() - 30 * 24 * 60 * 60 * 1000);
        break;
      case "90d":
        threshold = new Date(now.getTime() - 90 * 24 * 60 * 60 * 1000);
        break;
      case "12m":
        threshold = new Date(now.getTime() - 365 * 24 * 60 * 60 * 1000);
        break;
      case ">12m":
        threshold = new Date(now.getTime() - 365 * 24 * 60 * 60 * 1000);
        break;
      default:
        threshold = null;
    }

    return list.filter((s) => {
      if (searchTerm) {
        const q = searchTerm.toLowerCase();
        const name = (s.displayName || "").toLowerCase();
        if (!name.includes(q)) return false;
      }

      if (level !== "all") {
        const isPro = (s.userType || "").toLowerCase() === "pro";
        if (level === "pro" && !isPro) return false;
        if (level === "free" && isPro) return false;
      }

      if (lastSeen !== "any") {
        const d = parseLastCall(s.lastCall);
        if (!d) return false; // if we can't parse, exclude when a lastSeen filter is active
        if (lastSeen === ">12m") {
          // Include only if older than 12 months
          if (d >= (threshold as Date)) return false;
        } else {
          // Include only if within the threshold
          if (threshold && d < threshold) return false;
        }
      }

      return true;
    });
  }, [data, searchTerm, level, lastSeen]);

  const rows = filtered.map((s) => ({
    displayName: s.displayName,
    userType: s.userType,
    sessionCount: s.sessionCount,
    lastCall: s.lastCall,
    user_id: s.user_id,
  }));
  return (
    <div className="w-full bg-black/70  bg-blend-overlay text-white bg-[url('/admin-dash-bg.png')] bg-cover bg-center bg-no-repeat">
      <div className="mx-auto w-full max-w-8xl border border-white/30 rounded-4xl px-4 py-6 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between">
          <div className="text-lg font-semibold tracking-wider font-orbitron">
            {t("app.brand")}
          </div>
          <div className="flex gap-3 items-center">
            <div className="relative">
              <Input
                type="text"
                placeholder={t("admin.search")}
                className="peer block w-full rounded-full border py-[9px] pr-5 text-sm"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
              />
              <Search className="pointer-events-none absolute right-3 top-1/2 h-[18px] w-[18px] -translate-y-1/2" />
            </div>
            <LanguageSwitcher />
            <PopupUI rows={rows} filename="students.csv" />
          </div>
        </div>
        <Card className="mt-5 border-white/10 bg-transparent backdrop-blur-xl px-5 flex-row justify-between items-center">
          <div className="">
            <p className="text-white text-3xl font-zendot">
              {t("admin.totalStudents")}
            </p>
            <p className="text-white">
              {t("admin.studentsFound", { count: data?.length ?? 0 })}
            </p>
          </div>
          <div className="flex flex-wrap md:flex-nowrap items-center gap-3">
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button className="bg-white/5 border border-white/20 text-white rounded-full px-6">
                  <CirclePlus />
                  {t("admin.filters.level")}
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent
                className="py-2 px-4 bg-black border-0 rounded-xl max-w-56 flex flex-col *:bg-black"
                align="end"
              >
                <DropdownMenuLabel className="text-white px-0 py-3">
                  {t("admin.filters.level")}
                </DropdownMenuLabel>
                <Separator className="h-1 w-full !bg-white/30" />
                <Button
                  className="rounded-none w-full flex justify-start px-0"
                  onClick={() => setLevel("all")}
                >
                  {t("admin.table.filters.all")}
                </Button>
                <Button
                  className="rounded-none w-full flex justify-start px-0"
                  onClick={() => setLevel("pro")}
                >
                  Pro
                </Button>
                <Button
                  className="rounded-none w-full flex justify-start px-0"
                  onClick={() => setLevel("free")}
                >
                  Free
                </Button>
              </DropdownMenuContent>
            </DropdownMenu>
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button className="bg-white/5 border border-white/20 text-white rounded-full px-6">
                  <CirclePlus />
                  {t("admin.filters.confidence")}
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent
                className="py-2 px-4 bg-black border-0 rounded-xl w-56 flex flex-col *:bg-black"
                align="end"
              >
                <DropdownMenuLabel className="text-white px-0 py-3">
                  {t("admin.filters.confidence")}
                </DropdownMenuLabel>
                <Separator className="h-1 w-full !bg-white/30" />
                <Button className="rounded-none w-full flex justify-start px-0" disabled>
                  {t("admin.filters.range0_19")}
                </Button>
                <Button className="rounded-none w-full flex justify-start px-0" disabled>
                  {t("admin.filters.range20_39")}
                </Button>
                <Button className="rounded-none w-full flex justify-start px-0" disabled>
                  {t("admin.filters.range40_59")}
                </Button>
                <Button className="rounded-none w-full flex justify-start px-0" disabled>
                  {t("admin.filters.range60_79")}
                </Button>
                <Button className="rounded-none w-full flex justify-start px-0" disabled>
                  {t("admin.filters.range80_100")}
                </Button>
              </DropdownMenuContent>
            </DropdownMenu>
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button className="bg-white/5 border border-white/20 text-white rounded-full px-6">
                  <CirclePlus />
                  {t("admin.filters.dateJoined")}
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent
                className="py-2 px-4 bg-black border-0 rounded-xl w-56 flex flex-col *:bg-black"
                align="end"
              >
                <DropdownMenuLabel className="text-white px-0 py-3">
                  {t("admin.filters.dateJoined")}
                </DropdownMenuLabel>
                <Separator className="h-1 w-full !bg-white/30" />
                <Button className="rounded-none w-full flex justify-start px-0" disabled>
                  {t("admin.filters.today")}
                </Button>
                <Button className="rounded-none w-full flex justify-start px-0" disabled>
                  {t("admin.filters.yesterday")}
                </Button>
                <Button className="rounded-none w-full flex justify-start px-0" disabled>
                  {t("admin.filters.last7")}
                </Button>
                <Button className="rounded-none w-full flex justify-start px-0" disabled>
                  {t("admin.filters.last30")}
                </Button>
                <Button className="rounded-none w-full flex justify-start px-0" disabled>
                  {t("admin.filters.last90")}
                </Button>
                <Button className="rounded-none w-full flex justify-start px-0" disabled>
                  {t("admin.filters.last12mo")}
                </Button>
                <Separator className="h-1 w-full !bg-white/30 my-3" />
                <Button className="rounded-none w-full flex justify-start px-0" disabled>
                  {t("admin.filters.custom")}
                </Button>
              </DropdownMenuContent>
            </DropdownMenu>
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button className="bg-white/5 border border-white/20 text-white rounded-full px-6">
                  <CirclePlus />
                  {t("admin.filters.lastSeen")}
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent
                className="py-2 px-4 bg-black border-0 rounded-xl w-56 flex flex-col *:bg-black"
                align="end"
              >
                <DropdownMenuLabel className="text-white px-0 py-3">
                  {t("admin.filters.lastSeen")}
                </DropdownMenuLabel>
                <Separator className="h-1 w-full !bg-white/30" />
                <Button className="rounded-none w-full flex justify-start px-0" onClick={() => setLastSeen("any")}>
                  {t("admin.filters.anyTime")}
                </Button>
                <Button className="rounded-none w-full flex justify-start px-0" onClick={() => setLastSeen("24h")}>
                  {t("admin.filters.last24Hours")}
                </Button>
                <Button className="rounded-none w-full flex justify-start px-0" onClick={() => setLastSeen("7d")}>
                  {t("admin.filters.last7")}
                </Button>
                <Button className="rounded-none w-full flex justify-start px-0" onClick={() => setLastSeen("30d")}>
                  {t("admin.filters.last30")}
                </Button>
                <Button className="rounded-none w-full flex justify-start px-0" onClick={() => setLastSeen("90d")}>
                  {t("admin.filters.last90")}
                </Button>
                <Button className="rounded-none w-full flex justify-start px-0" onClick={() => setLastSeen("12m")}>
                  {t("admin.filters.last12mo")}
                </Button>
                <Button className="rounded-none w-full flex justify-start px-0" onClick={() => setLastSeen(">12m")}>
                  {t("admin.filters.moreThan12")}
                </Button>
              </DropdownMenuContent>
            </DropdownMenu>
          </div>
        </Card>

        <div className="grid grid-cols-2 lg:grid-cols-4 gap-10 mt-6">
          {filtered.length ? (
            filtered.map((student, index) => (
              <Card
                key={index}
                className="border-white/10 bg-white/5 backdrop-blur-md rounded-xl"
              >
                <div className="w-full bg-blue-400 min-h-60" />
                <div className="w-full space-y-3 px-4">
                  <div className="flex items-center justify-between">
                    <div className="text-xl font-semibold text-white">
                      {student.displayName}
                    </div>
                    {student.userType === "Pro" && (
                      <div className="text-xs text-amber-500 p-2 rounded-md font-medium flex items-center gap-2 border bg-black/30 border-amber-500">
                        <Crown size={17} />
                        <p>{t("admin.proUser")}</p>
                      </div>
                    )}
                  </div>
                  <div className="text-sm text-white flex justify-between">
                    <p>{t("admin.sessionsLabel")}</p>
                    <p>{student.sessionCount}</p>
                  </div>
                  <div className="text-sm text-white flex justify-between">
                    <p>{t("admin.lastCallLabel")}</p>
                    <p>{student.lastCall}</p>
                  </div>
                  <button
                    type="button"
                    className="btn-chamfer btn-theme-cyan w-full"
                  >
                    <span className="btn-chamfer-inner">
                      {t("admin.viewInsight")}
                    </span>
                  </button>
                </div>
              </Card>
            ))
          ) : (
            <div className="text-white">{t("student.noDataFound")}</div>
          )}
        </div>
      </div>
    </div>
  );
}

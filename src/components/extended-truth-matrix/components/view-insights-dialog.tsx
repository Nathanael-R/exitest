import { useEffect, useState } from "react";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { cn } from "@/lib/utils";
import {
  ChevronLeft,
  ChevronRight,
  ChevronsLeft,
  ChevronsRight,
  FileText,
  Sparkles,
} from "lucide-react";

export type InsightDialogRecord = {
  id: string | number;
  title?: string;
  timestamp?: string;
  speechHtml?: string;
  speechText?: string;
  reasoning?: string;
  typeLabel?: string;
};

export type InsightDialogLabels = {
  trigger: string;
  speechTitle: string;
  insightTitle: string;
  noSpeech: string;
  noInsight: string;
  indexLabel: (
    current: number,
    total: number,
    record: InsightDialogRecord
  ) => string;
};

export type InsightDialogTriggerProps = {
  records: InsightDialogRecord[];
  currentIndex: number;
  labels: InsightDialogLabels;
  triggerClassName?: string;
  triggerVariant?:
    | "default"
    | "secondary"
    | "outline"
    | "ghost"
    | "link"
    | "destructive";
};

export function InsightDialogTrigger({
  records,
  currentIndex,
  labels,
  triggerClassName,
  triggerVariant = "outline",
}: InsightDialogTriggerProps) {
  const [open, setOpen] = useState(false);
  const [activeIndex, setActiveIndex] = useState(currentIndex);

  useEffect(() => {
    if (open) {
      setActiveIndex(currentIndex);
    }
  }, [open, currentIndex]);

  if (!records.length) {
    return null;
  }

  const record = records[Math.min(activeIndex, records.length - 1)];
  const total = records.length;

  const goTo = (index: number) => {
    setActiveIndex((prev) => {
      const clamped = Math.max(0, Math.min(index, total - 1));
      return prev === clamped ? prev : clamped;
    });
  };

  const speechHtml = record.speechHtml?.trim();
  const speechFallback = record.speechText?.trim();
  const insightFallback = record.reasoning?.trim();

  const navDisabled = total <= 1;

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>
        <Button
          variant={triggerVariant}
          className={cn("text-sm rounded-lg", triggerClassName)}
        >
          {labels.trigger}
        </Button>
      </DialogTrigger>
      <DialogContent className="max-w-3xl bg-[#121212] text-white border border-white/10 rounded-3xl shadow-2xl">
        <DialogHeader className="items-start space-y-1">
          <DialogTitle className="text-lg font-semibold">
            {record.title || labels.trigger}
          </DialogTitle>
          {record.timestamp && (
            <p className="text-sm text-gray-400">@ {record.timestamp}</p>
          )}
        </DialogHeader>

        <div className="space-y-4">
          <section className="rounded-2xl border border-white/10 bg-white/5 p-5">
            <header className="flex items-center gap-2 text-xs font-medium uppercase tracking-wide text-gray-300">
              <FileText className="h-4 w-4" />
              <span>{labels.speechTitle}</span>
            </header>
            <div className="mt-3 rounded-xl bg-black/30 p-4 text-sm leading-relaxed text-white/90">
              {speechHtml ? (
                <div
                  className="whitespace-pre-wrap break-words [&>mark]:rounded [&>mark]:px-1 overflow-auto max-h-[80px] md:overflow-none md:max-h-none"
                  dangerouslySetInnerHTML={{ __html: speechHtml }}
                />
              ) : speechFallback ? (
                <p className="whitespace-pre-wrap break-words">
                  {speechFallback}
                </p>
              ) : (
                <p className="text-gray-400">{labels.noSpeech}</p>
              )}
            </div>
          </section>

          <section className="rounded-2xl border border-white/10 bg-white/5 p-5">
            <header className="flex items-center gap-2 text-xs font-medium uppercase tracking-wide text-gray-300">
              <Sparkles className="h-4 w-4" />
              <span>{labels.insightTitle}</span>
            </header>
            <div className="mt-3 rounded-xl bg-black/30 p-4 text-sm leading-relaxed text-white/90">
              {insightFallback ? (
                <div className="overflow-auto max-h-20 md:max-h-none md:overflow-none">
                  <p className="whitespace-pre-wrap break-words">
                    {insightFallback}
                  </p>
                </div>
              ) : (
                <p className="text-gray-400">{labels.noInsight}</p>
              )}
            </div>
          </section>
        </div>

        <footer className="mt-6 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <span className="text-xs text-gray-400">
            {labels.indexLabel(activeIndex, total, record)}
          </span>
          <div className="flex items-center gap-2 self-end sm:self-auto">
            <Button
              variant="ghost"
              size="icon"
              className="h-8 w-8 rounded-full bg-white/5 text-white hover:bg-white/10"
              onClick={() => goTo(0)}
              disabled={navDisabled || activeIndex === 0}
            >
              <ChevronsLeft className="h-4 w-4" />
            </Button>
            <Button
              variant="ghost"
              size="icon"
              className="h-8 w-8 rounded-full bg-white/5 text-white hover:bg-white/10"
              onClick={() => goTo(activeIndex - 1)}
              disabled={navDisabled || activeIndex === 0}
            >
              <ChevronLeft className="h-4 w-4" />
            </Button>
            <Button
              variant="ghost"
              size="icon"
              className="h-8 w-8 rounded-full bg-white/5 text-white hover:bg-white/10"
              onClick={() => goTo(activeIndex + 1)}
              disabled={navDisabled || activeIndex >= total - 1}
            >
              <ChevronRight className="h-4 w-4" />
            </Button>
            <Button
              variant="ghost"
              size="icon"
              className="h-8 w-8 rounded-full bg-white/5 text-white hover:bg-white/10"
              onClick={() => goTo(total - 1)}
              disabled={navDisabled || activeIndex >= total - 1}
            >
              <ChevronsRight className="h-4 w-4" />
            </Button>
          </div>
        </footer>
      </DialogContent>
    </Dialog>
  );
}

export default InsightDialogTrigger;

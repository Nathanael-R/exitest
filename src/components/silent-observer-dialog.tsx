import { Button } from "@/components/ui/button";
import {
  AlertDialog,
  AlertDialogContent,
} from "@/components/ui/alert-dialog";
import { cn } from "@/lib/utils";
import { useEffect, useState } from "react";

type SilentObserverDialogProps = {
  open: boolean;
  onConfirm: () => void;
  seconds?: number; // default 10
  className?: string;
};

export default function SilentObserverDialog({
  open,
  onConfirm,
  seconds = 10,
  className,
}: SilentObserverDialogProps) {
  const [remaining, setRemaining] = useState(seconds);

  // Single effect: when opened, reset and start countdown; auto-confirm at 0.
  useEffect(() => {
    if (!open) return;

    // Reset countdown at open
    setRemaining(seconds);

    const id = window.setInterval(() => {
      setRemaining((prev) => {
        if (prev <= 1) {
          window.clearInterval(id);
          // Navigate to call page when countdown ends
          onConfirm();
          return 0;
        }
        return prev - 1;
      });
    }, 1000);

    return () => window.clearInterval(id);
  }, [open, seconds, onConfirm]);

  return (
    <AlertDialog open={open}>
      <AlertDialogContent
        // Keep it non-dismissible by controlling `open`; also block Escape
        onEscapeKeyDown={(e) => e.preventDefault()}
        className={cn(
          "fixed left-[50%] top-[50%] z-50 grid w-full max-w-lg translate-x-[-50%] translate-y-[-50%] gap-5",
          "border border-white/20 bg-[#151515] text-white p-6 shadow-2xl sm:rounded-2xl backdrop-blur-xl",
          "duration-200 data-[state=open]:animate-in data-[state=closed]:animate-out",
          "data-[state=closed]:fade-out-0 data-[state=open]:fade-in-0",
          "data-[state=closed]:zoom-out-95 data-[state=open]:zoom-in-95",
          className
        )}
      >
        <div className="space-y-2">
          <h2 className="text-2xl font-semibold">Silent Observer</h2>
          <p className="text-sm text-white/70 leading-relaxed">
            {"You're about to use the Silent Observer. Just speak naturally — you won't see visual feedback during the call, but your audio is being recorded. After you end the call, your insights, data, and details will appear in your dashboard."}
          </p>
        </div>

        <div className="flex items-center justify-between rounded-lg border border-white/15 bg-white/5 px-4 py-3">
          <div className="text-sm text-white/80">Starting in</div>
          <div className="font-mono text-xl tabular-nums">{remaining}s</div>
        </div>

        <div className="flex gap-3 justify-end">
          <Button
            onClick={onConfirm}
            className="bg-white text-black hover:bg-white/90 min-w-32"
          >
            Call now
          </Button>
        </div>
      </AlertDialogContent>
    </AlertDialog>
  );
}

import { Button } from "@/components/ui/button";
import {
    Dialog,
    DialogClose,
    DialogContent,
    DialogDescription,
    DialogFooter,
    DialogHeader,
    DialogTitle
} from "@/components/ui/dialog";
import { cn } from "@/lib/utils";
import { useTranslation } from "react-i18next";

type SilentObserverDialogProps = {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  onConfirm: () => void;
  className?: string;
};

export default function SilentObserverDialog({
  open,
  onOpenChange,
  onConfirm,
  className,
}: SilentObserverDialogProps) {
  const { t } = useTranslation();
  const description = t("avatar.silentDialog.description", {
    defaultValue:
      "You're about to speak with the silent observer avatar. Just talk naturally—there won't be any visual reactions, but the session is being recorded. Once you finish and end the call, your insights and recordings will appear here.",
  });

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent
        className={cn(
          "border border-white/20 bg-[#151515] text-white p-6 shadow-2xl backdrop-blur-xl sm:rounded-2xl",
          "duration-200 data-[state=open]:animate-in data-[state=closed]:animate-out",
          "data-[state=closed]:fade-out-0 data-[state=open]:fade-in-0",
          "data-[state=closed]:zoom-out-95 data-[state=open]:zoom-in-95",
          className
        )}
      >
        <DialogHeader className="space-y-2">
          <DialogTitle className="text-2xl font-semibold">
            {t("avatar.silentDialog.title")}
          </DialogTitle>
          <DialogDescription className="text-sm text-white/70 leading-relaxed">
            {description}
          </DialogDescription>
        </DialogHeader>

        <DialogFooter className="">
          <DialogClose asChild>
            <Button
              variant="outline"
              className="border-white/30 bg-transparent text-white/80 hover:bg-white/10 mt-3 sm:mt-0"
            >
              {t("common.cancel", { defaultValue: "Maybe later" })}
            </Button>
          </DialogClose>
          <Button
            onClick={() => {
              onOpenChange(false);
              onConfirm();
            }}
            className="flex-grow bg-white text-black hover:bg-white/90"
          >
            {t("avatar.silentDialog.confirmButton", {
              defaultValue: "Start call",
            })}
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}

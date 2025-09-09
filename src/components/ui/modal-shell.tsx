"use client";

import React from "react";
import {
  Dialog,
  DialogContent,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

type ModalShellProps = {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  title?: React.ReactNode;
  subtitle?: React.ReactNode;
  children: React.ReactNode;
  className?: string; // extra classes for DialogContent
  headerClassName?: string;
  contentWrapperClassName?: string; // inner wrapper between header and footer
  footerClassName?: string;
  // Footer controls (optional). If footer is provided, it overrides default footer.
  footer?: React.ReactNode;
  onCancel?: () => void;
  onConfirm?: () => void;
  cancelLabel?: string;
  confirmLabel?: string;
  confirmDisabled?: boolean;
};

export default function ModalShell({
  open,
  onOpenChange,
  title,
  subtitle,
  children,
  className,
  headerClassName,
  contentWrapperClassName,
  footerClassName,
  footer,
  onCancel,
  onConfirm,
  cancelLabel = "Cancel",
  confirmLabel = "Confirm",
  confirmDisabled,
}: ModalShellProps) {
  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent
        className={cn(
          "sm:max-w-[1200px] max-h-[90vh] overflow-y-auto",
          "text-white border border-white/20 mx-2 my-4 md:my-0 w-[calc(100%-1rem)] max-w-full",
          "backdrop-blur-xl shadow-2xl rounded-xl",
          "bg-[#151515]",
          className
        )}
      >
        <DialogHeader
          className={cn(
            "sticky top-0 z-10 pt-6 pb-4 px-6 rounded-t-xl",
            headerClassName
          )}
        >
          {(title || subtitle) && (
            <div className="flex justify-between items-start mb-2">
              <div>
                {title && (
                  <DialogTitle className="text-xl font-semibold text-white mb-2">
                    {title}
                  </DialogTitle>
                )}
                {subtitle && (
                  <p className="text-sm text-gray-400">{subtitle}</p>
                )}
              </div>
            </div>
          )}
        </DialogHeader>

        <div className={cn("px-6 py-4", contentWrapperClassName)}>{children}</div>

        <DialogFooter className={cn(footerClassName)}>
          {footer ?? (
            <>
              {onCancel && (
                <Button
                  variant="ghost"
                  onClick={onCancel}
                  className="border border-gray-500 flex-1 sm:flex-none"
                >
                  {cancelLabel}
                </Button>
              )}
              {onConfirm && (
                <Button
                  onClick={onConfirm}
                  disabled={!!confirmDisabled}
                  className="bg-white text-gray-900 hover:bg-gray-300 flex-1 sm:flex-none"
                >
                  {confirmLabel}
                </Button>
              )}
            </>
          )}
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}

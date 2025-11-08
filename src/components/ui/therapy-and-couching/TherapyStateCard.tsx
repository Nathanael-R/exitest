import SilentObserverDialog from "@/components/silent-observer-dialog";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { cn } from "@/lib/utils";
import { AlertTriangle, Info, Loader } from "lucide-react";
import { ReactNode, useCallback, useState } from "react";
import { useTranslation } from "react-i18next";
import { useNavigate } from "react-router-dom";
import { Button } from "../button";

export type TherapyStateVariant = "loading" | "error" | "empty";

export interface TherapyStateCardProps {
  title: string;
  subtitle?: string;
  variant: TherapyStateVariant;
  message?: ReactNode;
  details?: ReactNode;
  actionLabel?: string;
  onAction?: () => void;
  actionIcon?: ReactNode;
  disableAction?: boolean;
  footer?: ReactNode;
  className?: string;
  contentClassName?: string;
  icon?: ReactNode;
  /**
   * When provided, a compact header layout is used (no CardHeader wrapper)
   * and the title will be rendered as plain text at the top of the CardContent.
   */
  compact?: boolean;
}

export function TherapyStateCard({
  title,
  subtitle,
  variant,
  message,
  actionLabel,
  onAction,
  actionIcon,
  disableAction,
  footer,
  className,
  contentClassName,
  icon,
  compact,
}: TherapyStateCardProps) {
  const iconToRender =
    icon ??
    (() => {
      switch (variant) {
        case "loading":
          return <Loader className="h-6 w-6 animate-spin" aria-hidden="true" />;
        case "error":
          return <AlertTriangle className="h-6 w-6" aria-hidden="true" />;
        case "empty":
          return <Info className="h-6 w-6" aria-hidden="true" />;
        default:
          return null;
      }
    })();
  const { t } = useTranslation();
  const [showSilentDialog, setShowSilentDialog] = useState(false);
  const startSilentObserver = () => setShowSilentDialog(true);
  const navigate = useNavigate();
  const goToSilentCall = useCallback(() => {
    navigate("/call/new?use_silent_observer=true");
  }, [navigate]);
  const handleSilentConfirm = useCallback(() => {
    setShowSilentDialog(false);
    goToSilentCall();
  }, [goToSilentCall]);
  const shouldRenderAction =
    typeof onAction === "function" && Boolean(actionLabel);

  const content = (
    <div
      className={cn(
        "flex flex-col items-center justify-center text-center gap-3 py-12 px-6 text-white/80",
        variant === "loading" && "text-white/70",
        variant === "error" && "text-red-100",
        variant === "empty" && "text-white/70",
        contentClassName
      )}
    >
      {iconToRender ? (
        <div
          className={cn(
            "flex h-14 w-14 items-center justify-center rounded-full border",
            variant === "loading" && "border-white/20 bg-white/5",
            variant === "error" &&
              "border-red-500/40 bg-red-500/15 text-red-200",
            variant === "empty" && "border-white/15 bg-white/5"
          )}
        >
          {iconToRender}
        </div>
      ) : null}

      <div className="space-y-1">
        {message ? <p className="font-medium text-white">{message}</p> : null}

        <p className="text-sm leading-relaxed text-inherit/80">
          {t("workflows.states.error.subtitle")}
        </p>
      </div>

      {shouldRenderAction ? (
        <div className="flex items-center gap-3 flex-col md:flex-row">
          <Button
            type="button"
            variant="outline"
            onClick={onAction}
            disabled={disableAction}
            className={cn(
              "gap-2 border-white/20 bg-transparent text-white hover:bg-white/10",
              variant === "error" && "border-red-400/40 hover:bg-red-500/10"
            )}
          >
            {actionIcon}
            <span>{actionLabel}</span>
          </Button>
          <Button
            variant="outline"
            className="bg-white/5 border-white/20 text-white px-6 "
            onClick={startSilentObserver}
          >
            {t("avatar.oculus.testSilentObserver")}
            <img src="/test-logo.png" alt="" className="h-6 animate-pulse" />
          </Button>
        </div>
      ) : null}

      {footer ? (
        <div className="pt-2 text-xs text-white/50">{footer}</div>
      ) : null}
    </div>
  );

  if (compact) {
    return (
      <Card
        className={cn(
          "rounded-2xl border border-white/15 bg-white/5 backdrop-blur-md",
          variant === "error" && "border-red-500/40 bg-red-500/10",
          variant === "loading" && "border-white/20 bg-white/5",
          className
        )}
        data-state={variant}
      >
        <CardContent className="p-0">
          <div className="border-b border-white/10 p-4">
            <p className="text-sm font-semibold text-white">{title}</p>
            {subtitle ? (
              <p className="text-xs text-white/70">{subtitle}</p>
            ) : null}
          </div>
          {content}
        </CardContent>
      </Card>
    );
  }

  return (
    <Card
      className={cn(
        "rounded-2xl border border-white/15 bg-white/10 backdrop-blur-md",
        variant === "error" && "border-red-500/40 bg-red-500/10",
        variant === "loading" && "border-white/20 bg-white/5",
        className
      )}
      data-state={variant}
    >
      <CardHeader className="space-y-1">
        <CardTitle className="text-lg font-semibold text-white">
          {title}
        </CardTitle>
        {subtitle ? <p className="text-sm text-white/70">{subtitle}</p> : null}
      </CardHeader>
      <CardContent className="p-0">{content}</CardContent>
      <SilentObserverDialog
        open={showSilentDialog}
        onOpenChange={(next) => setShowSilentDialog(next)}
        onConfirm={handleSilentConfirm}
      />
    </Card>
  );
}

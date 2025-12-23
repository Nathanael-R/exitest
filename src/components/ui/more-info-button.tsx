import { Button, ButtonProps } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { forwardRef } from "react";
import { useTranslation } from "react-i18next";

export interface MoreInfoButtonProps extends Omit<ButtonProps, "children"> {
  
  label?: string;
  animated?: boolean;
}

export const MoreInfoButton = forwardRef<
  HTMLButtonElement,
  MoreInfoButtonProps
>(({ className, label, animated = true, ...props }, ref) => {
  const { t } = useTranslation();

  return (
    <Button
      ref={ref}
      variant="outline"
      className={cn(
        "border-white/20 bg-transparent text-white",
        animated && "animate-pulse-subtle hover:animate-none",
        className
      )}
      {...props}
    >
      {label ?? t("student.moreInfo", "More Inf")}
    </Button>
  );
});

MoreInfoButton.displayName = "MoreInfoButton";

import React from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { useTranslation } from "react-i18next";

export default function MilestoneBadges() {
  const { t } = useTranslation();
  return (
    <Card className="border-white/10 bg-transparent backdrop-blur-xl">
      <CardHeader>
        <CardTitle className="text-white text-center font-orbitron text-lg">
          {t("student.milestoneBadges")}
        </CardTitle>
      </CardHeader>
      <CardContent className="text-white/70 space-y-4 flex justify-between">
        <div className="space-y-3">
          <div className="relative size-36 flex items-center justify-center">
            {([0, 3, 6, 9] as const).map((inset, i) => (
              <div
                key={inset}
                className={
                  "absolute rounded-full bg-[conic-gradient(red,_orange,_yellow,_green,_cyan,_blue,_violet,_red,_red)]"
                }
                style={{
                  inset,
                  mask: "radial-gradient(closest-side, transparent calc(100% - 6px), black calc(100% - 5px))",
                  WebkitMask:
                    "radial-gradient(closest-side, transparent calc(100% - 2px), black calc(100% - 1px))",
                  opacity: 1 - i * 0.08,
                  filter: "drop-shadow(0 0 8px rgba(255,255,255,0.6))",
                }}
              />
            ))}
            <span className=" text-white font-orbitron text-center whitespace-pre-line">
              {t("student.strongOpener")}
            </span>
          </div>
          <p>{t("student.confidenceThreshold")}</p>
        </div>
        <div className="space-y-3">
          <div className="relative size-36 flex items-center justify-center">
            {([0, 3, 6, 9] as const).map((inset, i) => (
              <div
                key={inset}
                className={
                  "absolute rounded-full bg-[conic-gradient(blue,_pink,_pink,_orange,_blue,_blue,_blue,_blue)]"
                }
                style={{
                  inset,
                  mask: "radial-gradient(closest-side, transparent calc(100% - 6px), black calc(100% - 5px))",
                  WebkitMask:
                    "radial-gradient(closest-side, transparent calc(100% - 2px), black calc(100% - 1px))",
                  opacity: 1 - i * 0.08,
                  filter: "drop-shadow(0 0 8px rgba(255,255,255,0.6))",
                }}
              />
            ))}
            <span className=" text-white font-orbitron text-center whitespace-pre-line">
              {t("student.effectiveNegotiator")}
            </span>
          </div>
          <p>{t("student.negotiationThreshold")}</p>
        </div>
      </CardContent>
    </Card>
  );
}

import React, { useId, useMemo } from "react";
import { PieChart, Pie, Cell, ResponsiveContainer } from "recharts";
import type { SemiCircularGaugeProps as BaseGaugeProps, GaugeGradientStop } from "./gauge";

/**
 * RechartsSemiCircularGauge
 * A Recharts-based alternative to the pure-SVG `SemiCircularGauge`.
 *
 * Trade‑offs vs the pure SVG version:
 * + Inherits theming / animation from Recharts ecosystem
 * + Easier to compose with other charts (tooltips, legends, etc.)
 * - Slightly heavier bundle (Recharts dependency) for a simple gauge
 * - Less fine-grained pixel control vs custom SVG path math
 */
export interface RechartsSemiCircularGaugeProps extends Omit<BaseGaugeProps,
  | "roundedCaps"
  | "animate" // handled via Recharts built-in animation
  | "animationDuration"
> {
  /** Override gauge thickness. Defaults to strokeWidth from base props (28) */
  arcThickness?: number;
  /** Background (remaining) arc color */
  remainderColor?: string;
  /** Enable animation (default true) */
  animate?: boolean;
  /** Animation duration ms (default 800) */
  animationDuration?: number;
}

export const RechartsSemiCircularGauge: React.FC<RechartsSemiCircularGaugeProps> = ({
  value,
  min = 0,
  max = 100,
  size = 240,
  strokeWidth = 28, // kept for parity; we map to arcThickness if not provided
  arcThickness,
  label,
  showValue = true,
  formatValue,
  gradientStops = [
    { offset: 0, color: "#ef4444" },
    { offset: 30, color: "#f97316" },
    { offset: 60, color: "#eab308" },
    { offset: 100, color: "#22c55e" },
  ],
  remainderColor = "rgba(255,255,255,0.25)",
  animate = true,
  animationDuration = 800,
  ariaLabel,
  className = "",
  "data-testid": dataTestId,
  showClassification = true,
  classificationThreshold = 50,
  lowClassificationLabel = "Low",
  highClassificationLabel = "High",
}) => {
  const id = useId();
  const safeMax = max === min ? min + 1 : Math.max(min, max);
  const safeMin = Math.min(min, safeMax - 1);
  const rawClamped = Math.min(safeMax, Math.max(safeMin, value));
  const percent = ((rawClamped - safeMin) / (safeMax - safeMin)) * 100; // 0-100

  const displayNode = formatValue
    ? formatValue(percent, rawClamped)
    : `${Math.round(percent)}%`;

  const gradientId = useMemo(() => `rechartsGaugeGradient-${id}`,[id]);

  const data = useMemo(() => [
    { name: "value", value: percent, kind: "value" as const },
    { name: "remainder", value: Math.max(0, 100 - percent), kind: "remainder" as const },
  ], [percent]);

  const thickness = arcThickness ?? strokeWidth;
  const outerRadius = size / 2; // full width
  const innerRadius = Math.max(outerRadius - thickness, 0);

  const aria = ariaLabel || `Gauge value ${rawClamped} ( ${Math.round(percent)}% of range ${safeMin}–${safeMax} )`;
  const classification = percent > classificationThreshold
    ? highClassificationLabel
    : lowClassificationLabel;

  return (
    <div
      className={`relative mx-auto ${className}`}
      style={{ width: size, height: size / 2 + 20 }}
      role="img"
      aria-label={aria}
      data-testid={dataTestId}
    >
      <ResponsiveContainer width="100%" >
        <PieChart>
          <defs>
            <linearGradient id={gradientId} x1="0%" y1="0%" x2="100%" y2="0%">
              {gradientStops
                .slice() // copy before sort
                .sort((a, b) => a.offset - b.offset)
                .map((s: GaugeGradientStop) => (
                  <stop
                    key={s.offset}
                    offset={`${Math.min(100, Math.max(0, s.offset))}%`}
                    stopColor={s.color}
                  />
                ))}
            </linearGradient>
          </defs>
          <Pie
            startAngle={180}
            endAngle={0}
            data={data}
            dataKey="value"
            nameKey="name"
            innerRadius={innerRadius}
            outerRadius={outerRadius}
            isAnimationActive={animate}
            animationDuration={animationDuration}
            stroke="none"
            cornerRadius={20}
          >
            {data.map((entry, i) => {
              if (entry.kind === "value") {
                return <Cell key={i} fill={`url(#${gradientId})`} />;
              }
              return <Cell key={i} fill={remainderColor} />;
            })}
          </Pie>
        </PieChart>
      </ResponsiveContainer>
      {(showValue || label || showClassification) && (
        <div className="absolute inset-0 flex flex-col items-center justify-center translate-y-1 pointer-events-none">
          {showValue && (
            <div className="text-3xl font-bold text-white leading-none">{displayNode}</div>
          )}
          {showClassification && (
            <div className="text-xs font-medium tracking-wide mt-1 text-white/80 ">
              {classification}
            </div>
          )}
          {label && (
            <div className="text-xs text-gray-300 mt-1 text-center px-2">{label}</div>
          )}
        </div>
      )}
    </div>
  );
};

export default RechartsSemiCircularGauge;

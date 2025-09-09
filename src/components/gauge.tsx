import React, { useId, useMemo } from "react";

/**
 * SemiCircularGauge (accessible, customizable, animated)
 *
 * Improvements over the prior version:
 * - Proper file/component spelling (gauge)
 * - Supports arbitrary min/max ranges (not just 0–100)
 * - Customizable size, stroke, colors, gradient stops
 * - Optional animation and value formatting
 * - Accessible (role, aria-label + <title>)
 * - Defensive clamping & edge‑case handling (min >= max)
 * - Lightweight & pure (no internal state; driven by props)
 */
export interface GaugeGradientStop {
  /** Percentage 0–100 where this color stop occurs */
  offset: number; // 0 – 100
  color: string;
}

export interface SemiCircularGaugeProps {
  /** Raw value within [min, max] */
  value: number;
  /** Minimum of the domain. Default 0 */
  min?: number;
  /** Maximum of the domain. Default 100 */
  max?: number;
  /** Outside diameter (width of full circle were it complete). Default 240 */
  size?: number;
  /** Width of the arc stroke. Default 28 */
  strokeWidth?: number;
  /** Central label below the numeric value. (renamed from scoreLabel) */
  label?: string;
  /** Whether to display the numeric value. Default true */
  showValue?: boolean;
  /** Format the displayed value (percentage and raw). */
  formatValue?: (percent: number, raw: number) => React.ReactNode;
  /** Provide custom gradient stops; defaults to red → orange → yellow → green */
  gradientStops?: GaugeGradientStop[];
  /** Track/background arc color. Default #ffffff (can use currentColor) */
  trackColor?: string;
  /** Apply rounded end caps. Default true */
  roundedCaps?: boolean;
  /** Enable CSS transition animation of the fill. Default true */
  animate?: boolean;
  /** Animation duration ms (when animate). Default 800 */
  animationDuration?: number;
  /** Optional aria-label override. If omitted, one is auto-generated. */
  ariaLabel?: string;
  /** Additional container class names */
  className?: string;
  /** Optional test id */
  'data-testid'?: string;
  /** Show automatic Low/High classification label under the numeric value. Default true */
  showClassification?: boolean;
  /** Threshold (percent) below which classification is low. Default 50 */
  classificationThreshold?: number;
  /** Label text when below (or equal to) threshold. Default 'Low' */
  lowClassificationLabel?: string;
  /** Label text when above threshold. Default 'High' */
  highClassificationLabel?: string;
}

export const SemiCircularGauge: React.FC<SemiCircularGaugeProps> = ({
  value,
  min = 0,
  max = 100,
  size = 240,
  strokeWidth = 28,
  label,
  showValue = true,
  formatValue,
  gradientStops = [
    { offset: 0, color: "#ef4444" }, // red
    { offset: 30, color: "#f97316" }, // orange
    { offset: 60, color: "#eab308" }, // amber
    { offset: 100, color: "#22c55e" }, // green
  ],
  trackColor = "#ffffff",
  roundedCaps = true,
  animate = true,
  animationDuration = 800,
  ariaLabel,
  className = "",
  'data-testid': dataTestId,
  showClassification = true,
  classificationThreshold = 50,
  lowClassificationLabel = "Low",
  highClassificationLabel = "High",
}) => {
  const id = useId();

  // Guard against inverted or collapsed ranges.
  const safeMax = max === min ? min + 1 : Math.max(min, max);
  const safeMin = Math.min(min, safeMax - 1);

  const rawClamped = Math.min(safeMax, Math.max(safeMin, value));
  const percent = ((rawClamped - safeMin) / (safeMax - safeMin)) * 100; // 0 – 100

  const gradientId = useMemo(() => `gaugeGradient-${id}`, [id]);

  // Geometry calculations
  const capPadding = 8; // Keep ends inside SVG edge so round caps aren't clipped
  const radius = (size - strokeWidth - capPadding * 2) / 2;
  const centerY = radius + strokeWidth / 2;
  const startX = strokeWidth / 2 + capPadding;
  const endX = size - strokeWidth / 2 - capPadding;
  const pathD = `M ${startX} ${centerY} A ${radius} ${radius} 0 0 1 ${endX} ${centerY}`;

  // Provided formatter or default to integer percent.
  const displayNode = formatValue
    ? formatValue(percent, rawClamped)
    : `${Math.round(percent)}%`;

  const svgHalfHeight = size / 2;
  const strokeLinecap = roundedCaps ? "round" : "butt";

  const aria = ariaLabel || `Gauge value ${rawClamped} ( ${Math.round(percent)}% of range ${safeMin}–${safeMax} )`;

  // Classification logic (percent relative to min/max range)
  const classification = percent > classificationThreshold
    ? highClassificationLabel
    : lowClassificationLabel;

  return (
    <div
      className={`relative mx-auto select-none ${className}`}
      style={{ width: size, height: svgHalfHeight + 20 }}
      role="img"
      aria-label={aria}
      data-testid={dataTestId}
    >
      <svg
        width={size}
        height={svgHalfHeight}
        viewBox={`0 0 ${size} ${svgHalfHeight}`}
        overflow="visible"
      >
        <title>{aria}</title>
        <defs>
          <linearGradient id={gradientId} x1="0%" y1="0%" x2="100%" y2="0%">
            {gradientStops
              .sort((a, b) => a.offset - b.offset)
              .map((stop) => (
                <stop
                  key={stop.offset}
                  offset={`${Math.min(100, Math.max(0, stop.offset))}%`}
                  stopColor={stop.color}
                />
              ))}
          </linearGradient>
        </defs>
        {/* Track */}
        <path
          d={pathD}
          fill="none"
            /* Use currentColor if caller passes text color utility */
          stroke={trackColor === "current" ? "currentColor" : trackColor}
          strokeWidth={strokeWidth}
          strokeLinecap={strokeLinecap}
          opacity={0.25}
        />
        {/* Value arc */}
        <path
          d={pathD}
          fill="none"
          stroke={`url(#${gradientId})`}
          strokeWidth={strokeWidth}
          strokeLinecap={strokeLinecap}
          pathLength={100}
          strokeDasharray={`${percent} ${100 - percent}`}
          style={
            animate
              ? {
                  transition: `stroke-dasharray ${animationDuration}ms ease-in-out`,
                }
              : undefined
          }
        />
      </svg>
      {(showValue || label || showClassification) && (
        <div className="absolute inset-0 flex flex-col items-center justify-center translate-y-1">
          {showValue && (
            <div className="text-3xl mt-5 font-bold text-white leading-none">
              {displayNode}
            </div>
          )}
          {showClassification && (
            <div className="tracking-wide mt-2 text-white/80 capitalize">
              {classification}
            </div>
          )}
          {label && (
            <div className="text-gray-300 mt-1 text-center px-2">{label}</div>
          )}
        </div>
      )}
    </div>
  );
};

export default SemiCircularGauge;

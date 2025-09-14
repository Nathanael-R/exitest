"use client";

import { cn } from "@/lib/utils";

interface FuturisticProgressBarProps {
  progress: number; // 0-100
  segments?: number;
  className?: string;
  showIndicator?: boolean;
}

export function FuturisticProgressBar({
  progress,
  segments = 60,
  className,
  showIndicator = true,
}: FuturisticProgressBarProps) {
  const filledSegments = Math.floor((progress / 100) * segments);

  return (
    <div className={cn("relative w-full", className)}>
      {showIndicator && (
        <div
          className="absolute -top-3 transform -translate-x-1/2 transition-all duration-500 ease-out"
          style={{
            left: `${Math.min(Math.max(progress, 2), 98)}%`,
          }}
        >
          <div className="w-0 h-0 border-l-4 border-r-4 border-t-5 border-l-transparent border-r-transparent border-t-white/90" />
        </div>
      )}

      <div className="bg-gray-900/90 backdrop-blur-sm rounded-sm p-1 shadow-2xl border border-gray-800/50">
        <div
            className="grid h-4 gap-[2px] sm:gap-[5px]"
          style={{
              gridTemplateColumns: `repeat(${segments}, minmax(6px, 1fr))`,
          }}
        >
          {Array.from({ length: segments }, (_, index) => {
            const isActive = index < filledSegments;
            const isPartial =
              index === filledSegments && progress % (100 / segments) > 0;

            return (
              <div
                key={index}
                className={cn(
                  "transition-all duration-300 ease-out w-[4px]",
                  isActive
                    ? "bg-white shadow-sm shadow-white/20"
                    : isPartial
                    ? "bg-gradient-to-r from-white to-gray-600"
                    : "bg-gray-600/60"
                )}
                style={{
                  opacity: isActive ? 1 : isPartial ? 0.8 : 0.4,
                }}
              />
            );
          })}
        </div>
      </div>

      {showIndicator && (
        <div
          className="absolute -bottom-3 transition-all duration-500 ease-out"
          style={{
            left: `${Math.min(Math.max(progress, 2), 98)}%`,
          }}
        >
          <div className="w-0 h-0 border-l-4 border-r-4 border-b-5 border-l-transparent border-r-transparent border-b-white/90" />
        </div>
      )}
      <div
        className="absolute inset-0 bg-gradient-to-r from-transparent via-white/5 to-transparent rounded-sm pointer-events-none"
        style={{
          background: `linear-gradient(90deg, transparent 0%, rgba(255,255,255,0.1) ${
            progress / 2
          }%, transparent ${progress}%)`,
        }}
      />
    </div>
  );
}

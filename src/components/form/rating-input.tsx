import React from "react";
import { Star } from "lucide-react";

export default function RatingInput({
  value,
  onChange,
  size = 40,
}: {
  value: number;
  onChange: (v: number) => void;
  size?: number;
}) {
  return (
    <div className="flex items-center gap-2">
      {Array.from({ length: 5 }).map((_, i) => {
        const v = i + 1;
        return (
          <button
            key={v}
            type="button"
            onClick={() => onChange(v)}
            className="p-0 bg-transparent border-0"
            aria-label={`${v} star`}
          >
            <Star
              className={`${v <= value ? "fill-yellow-500 text-yellow-500" : "text-muted"}`}
              style={{ width: size, height: size }}
            />
          </button>
        );
      })}
    </div>
  );
}

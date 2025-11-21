import React from "react";

export default function GlowingBadge({ badge }: { badge?: string }) {
  const circles = [
    { inset: 0, color: "#00d4ff", blur: 20 },
    { inset: 3, color: "#00ffaa", blur: 18 },
    { inset: 6, color: "#66ff00", blur: 16 },
    { inset: 9, color: "#ddff00", blur: 16 },
    { inset: 12, color: "#ffaa00", blur: 18 },
    { inset: 15, color: "#ff4400", blur: 18 },
    { inset: 18, color: "#ff0055", blur: 20 },
    { inset: 21, color: "#dd00ff", blur: 18 },
  ];

  return (
    <div
      className="relative flex items-center justify-center size-48"
    >
      <div
        className="absolute rounded-full"
        style={{
          inset: 0,
          background:
            "conic-gradient(from 0deg, #00d4ff 0deg, #00ffaa 60deg, #88ff00 120deg, #ffcc00 180deg, #ff4400 240deg, #ff0099 300deg, #8800ff 330deg, #00d4ff 360deg)",
          filter: "blur(100px)",
          opacity: 0.6,
          animation: "rotate 10s linear infinite",
        }}
      />

      <div
        className="absolute"
        style={{
          inset: 0,
          animation: "rotate 10s linear infinite",
        }}
      >
        {circles.map((circle, i) => (
          <div
            key={i}
            className="absolute rounded-full"
            style={{
              inset: `${circle.inset}px`,
              border: "3px solid",
              borderColor: circle.color,
              filter: `blur(0.5px) drop-shadow(0 0 ${circle.blur}px ${circle.color})`,
              boxSizing: "border-box",
            }}
          />
        ))}
      </div>

      <span
        className="z-10 text-white text-center text-xl capitalize font-bold font-orbitron"
      >
        {badge}
      </span>
    </div>
  );
}

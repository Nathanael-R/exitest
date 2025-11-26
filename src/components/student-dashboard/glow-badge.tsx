import React from "react";

export default function GlowingBadge({ badge }: { badge?: string }) {
  return (
    <div className="relative size-36 flex items-center justify-center">
      {([0, 3, 6, 9] as const).map((inset, i) => (
        <div
          key={inset}
          className="absolute rounded-full bg-[conic-gradient(red,_orange,_yellow,_green,_cyan,_blue,_violet,_red,_red)]"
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
      <span className=" text-white font-orbitron text-center capitalize">
        {badge}
      </span>
    </div>
  );
}

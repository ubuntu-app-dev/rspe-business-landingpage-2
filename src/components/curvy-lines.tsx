"use client";

/**
 * RSPE's own animated curvy-lines background.
 * Ten flowing SVG curves in cyan / sky / electric blue that stream
 * (stroke-dashoffset) and sway. This complements the React Drops
 * Topographic Flow component used in the hero — it is not a copy of
 * any other site's background.
 */
const PATHS = [
  "M-40 60 C 240 10, 480 140, 760 70 S 1240 20, 1520 90",
  "M-40 120 C 220 70, 500 200, 780 130 S 1260 80, 1520 150",
  "M-40 180 C 260 130, 520 260, 800 190 S 1280 140, 1520 210",
  "M-40 240 C 240 190, 540 320, 820 250 S 1300 200, 1520 270",
  "M-40 300 C 280 250, 560 380, 840 310 S 1320 260, 1520 330",
  "M-40 360 C 220 310, 580 440, 860 370 S 1340 320, 1520 390",
  "M-40 420 C 260 370, 600 500, 880 430 S 1360 380, 1520 450",
  "M-40 480 C 240 430, 620 560, 900 490 S 1380 440, 1520 510",
  "M-40 540 C 280 490, 640 620, 920 550 S 1400 500, 1520 570",
  "M-40 600 C 220 550, 660 680, 940 610 S 1420 560, 1520 630",
];

const COLORS = ["#22d3ee", "#38bdf8", "#2563eb", "#22d3ee", "#60a5fa"];

export function CurvyLines({ className = "" }: { className?: string }) {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 1480 680"
      preserveAspectRatio="xMidYMid slice"
      className={`pointer-events-none absolute inset-0 h-full w-full ${className}`}
    >
      {PATHS.map((d, i) => (
        <path
          key={d}
          d={d}
          fill="none"
          stroke={COLORS[i % COLORS.length]}
          strokeWidth={i % 3 === 0 ? 1.6 : 1}
          strokeDasharray={i % 2 === 0 ? "14 10" : "4 8"}
          strokeLinecap="round"
          opacity={0.28 - (i % 4) * 0.05}
          className="curvy-line"
          style={{ animationDelay: `${i * 0.7}s`, animationDuration: `${22 + i * 2}s` }}
        />
      ))}
    </svg>
  );
}

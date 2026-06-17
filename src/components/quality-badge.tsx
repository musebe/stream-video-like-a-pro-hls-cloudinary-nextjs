"use client";

/** @module quality-badge — animated badge showing current HLS quality tier */

import { cn } from "@/lib/utils";
import type { QualityLabel } from "@/types/video";

const TIER_STYLES: Record<QualityLabel, string> = {
  Auto: "bg-zinc-700 text-zinc-300 border-zinc-600",
  "360p": "bg-red-950 text-red-400 border-red-800",
  "480p": "bg-orange-950 text-orange-400 border-orange-800",
  "720p": "bg-yellow-950 text-yellow-400 border-yellow-800",
  "1080p": "bg-emerald-950 text-emerald-400 border-emerald-800",
  "4K": "bg-sky-950 text-sky-400 border-sky-800 animate-pulse",
};

const TIER_DOTS: Record<QualityLabel, number> = {
  Auto: 0,
  "360p": 1,
  "480p": 2,
  "720p": 3,
  "1080p": 4,
  "4K": 5,
};

interface QualityBadgeProps {
  label: QualityLabel;
  levelSwitches?: number;
  className?: string;
}

export function QualityBadge({ label, levelSwitches = 0, className }: QualityBadgeProps) {
  const dots = TIER_DOTS[label];

  return (
    <div className={cn("flex items-center gap-2", className)}>
      <span
        className={cn(
          "inline-flex items-center gap-1.5 rounded-md border px-2.5 py-1 text-xs font-mono font-semibold transition-all duration-500",
          TIER_STYLES[label]
        )}
      >
        <span className="flex gap-0.5">
          {Array.from({ length: 5 }).map((_, i) => (
            <span
              key={i}
              className={cn(
                "h-2 w-1 rounded-sm transition-all duration-300",
                i < dots ? "opacity-100 bg-current" : "opacity-20 bg-current"
              )}
            />
          ))}
        </span>
        {label}
      </span>
      {levelSwitches > 0 && (
        <span className="text-xs text-zinc-500 font-mono">
          {levelSwitches} switch{levelSwitches !== 1 ? "es" : ""}
        </span>
      )}
    </div>
  );
}

"use client";

/** @module stats-panel — real-time streaming stats overlay for the video arena */

import { cn } from "@/lib/utils";
import type { PlayerStats } from "@/types/video";

interface StatRowProps {
  label: string;
  value: string | number;
  unit?: string;
  highlight?: boolean;
}

function StatRow({ label, value, unit, highlight }: StatRowProps) {
  return (
    <div className="flex justify-between items-center gap-4 py-0.5">
      <span className="text-zinc-500 text-xs font-mono">{label}</span>
      <span className={cn("text-xs font-mono tabular-nums", highlight ? "text-emerald-400" : "text-zinc-300")}>
        {value}
        {unit && <span className="text-zinc-600 ml-0.5">{unit}</span>}
      </span>
    </div>
  );
}

interface StatsPanelProps {
  stats: PlayerStats;
  isLoaded: boolean;
  isNativeHls?: boolean;
  score?: number;
  className?: string;
}

export function StatsPanel({ stats, isLoaded, isNativeHls, score, className }: StatsPanelProps) {
  if (!isLoaded) {
    return (
      <div className={cn("rounded-lg border border-zinc-800 bg-zinc-950/80 backdrop-blur-sm p-3", className)}>
        <div className="text-xs font-mono text-zinc-600 text-center py-2 animate-pulse">
          Loading stream…
        </div>
      </div>
    );
  }

  return (
    <div className={cn("rounded-lg border border-zinc-800 bg-zinc-950/80 backdrop-blur-sm p-3 space-y-1", className)}>
      <div className="text-xs font-mono text-zinc-600 uppercase tracking-wider mb-2 flex items-center justify-between">
        <span>Stream Intel</span>
        {isNativeHls && (
          <span className="text-sky-600 text-[10px]">native HLS</span>
        )}
      </div>

      <StatRow label="Quality" value={stats.qualityLabel} highlight={stats.qualityLabel !== "Auto"} />
      <StatRow label="Bandwidth" value={stats.bandwidth > 0 ? stats.bandwidth : "—"} unit={stats.bandwidth > 0 ? "kbps" : ""} />
      <StatRow label="Buffer" value={stats.buffered} unit="s" />
      <StatRow label="Dropped" value={stats.dropped} unit="f" />
      <StatRow label="Switches" value={stats.levelSwitches} highlight={stats.levelSwitches > 0} />

      {score !== undefined && (
        <>
          <div className="border-t border-zinc-800 my-1.5" />
          <StatRow label="Score" value={score.toLocaleString()} highlight />
        </>
      )}
    </div>
  );
}

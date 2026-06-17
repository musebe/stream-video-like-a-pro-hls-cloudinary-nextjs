"use client";

/** @module score-board — live score + unlocked achievements display */

import { cn } from "@/lib/utils";
import type { Achievement } from "@/types/video";

interface ScoreBoardProps {
  score: number;
  levelSwitches: number;
  unlockedIds: Set<string>;
  allAchievements: Achievement[];
  className?: string;
}

export function ScoreBoard({
  score,
  levelSwitches,
  unlockedIds,
  allAchievements,
  className,
}: ScoreBoardProps) {
  return (
    <div className={cn("rounded-xl border border-zinc-800 bg-zinc-950 p-5 space-y-4", className)}>
      {/* Score display */}
      <div className="flex items-end justify-between">
        <div>
          <p className="text-xs font-mono text-zinc-600 uppercase tracking-wider">Stream Score</p>
          <p className="text-4xl font-mono font-bold text-sky-400 tabular-nums mt-0.5">
            {score.toLocaleString()}
          </p>
        </div>
        <div className="text-right">
          <p className="text-xs font-mono text-zinc-600">Quality Switches</p>
          <p className="text-2xl font-mono font-bold text-emerald-400 tabular-nums">{levelSwitches}</p>
        </div>
      </div>

      {/* Achievement badges */}
      <div>
        <p className="text-xs font-mono text-zinc-600 uppercase tracking-wider mb-2">Achievements</p>
        <div className="flex flex-wrap gap-2">
          {allAchievements.map((a) => {
            const unlocked = unlockedIds.has(a.id);
            return (
              <div
                key={a.id}
                title={a.description}
                className={cn(
                  "flex items-center gap-1.5 rounded-full border px-2.5 py-1 text-xs transition-all duration-500",
                  unlocked
                    ? "border-amber-700/60 bg-amber-950/40 text-amber-300"
                    : "border-zinc-800 bg-zinc-900 text-zinc-700 grayscale"
                )}
              >
                <span className={unlocked ? "" : "opacity-30"}>{a.icon}</span>
                <span className="font-mono">{a.label}</span>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}

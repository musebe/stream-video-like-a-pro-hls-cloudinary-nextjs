"use client";

/**
 * @module hls-player — adaptive HLS video player using HLS.js with Safari
 * native fallback and a live quality-tier overlay.
 */

import { useHls } from "@/hooks/use-hls";
import { QualityBadge } from "./quality-badge";
import { StatsPanel } from "./stats-panel";
import { cn } from "@/lib/utils";
import { QUALITY_SCORE_RATE } from "@/types/video";
import { useEffect, useRef, useState } from "react";

interface HlsPlayerProps {
  src: string;
  poster?: string;
  onScoreUpdate?: (score: number) => void;
  onLevelSwitch?: (count: number) => void;
  onEnded?: () => void;
  className?: string;
}

export function HlsPlayer({
  src,
  poster,
  onScoreUpdate,
  onLevelSwitch,
  onEnded,
  className,
}: HlsPlayerProps) {
  const levelSwitchCount = useRef(0);
  const scoreRef = useRef(0);
  const [score, setScore] = useState(0);

  const { videoRef, stats, isLoaded, isNativeHls, levels } = useHls({
    src,
    onLevelSwitch: () => {
      levelSwitchCount.current += 1;
      onLevelSwitch?.(levelSwitchCount.current);
    },
    onEnded,
  });

  // Score accumulator — ticks every second based on quality label.
  // onScoreUpdate is called outside the setScore updater to avoid triggering
  // a parent setState during a child's render cycle.
  useEffect(() => {
    if (!isLoaded) return;
    const interval = setInterval(() => {
      const rate = QUALITY_SCORE_RATE[stats.qualityLabel];
      scoreRef.current += rate;
      const next = scoreRef.current;
      setScore(next);
      onScoreUpdate?.(next);
    }, 1000);
    return () => clearInterval(interval);
  }, [isLoaded, stats.qualityLabel, onScoreUpdate]);

  return (
    <div className={cn("relative group", className)}>
      {/* Quality overlay — shown on hover */}
      <div className="absolute top-2 left-2 z-10 opacity-0 group-hover:opacity-100 transition-opacity">
        <QualityBadge label={stats.qualityLabel} levelSwitches={stats.levelSwitches} />
      </div>

      <video
        ref={videoRef}
        poster={poster}
        controls
        playsInline
        preload="auto"
        className="w-full rounded-lg aspect-video bg-zinc-900 object-contain"
      />

      {/* Stats panel below the video */}
      <StatsPanel
        stats={stats}
        isLoaded={isLoaded}
        isNativeHls={isNativeHls}
        score={score}
        className="mt-2"
      />

      {/* Available quality levels pill list */}
      {levels.length > 0 && (
        <div className="mt-2 flex flex-wrap gap-1.5">
          {levels.map((l, i) => (
            <span
              key={i}
              className={cn(
                "px-2 py-0.5 rounded-full text-[10px] font-mono border",
                i === stats.currentLevel
                  ? "bg-emerald-950 border-emerald-700 text-emerald-400"
                  : "bg-zinc-900 border-zinc-800 text-zinc-600"
              )}
            >
              {l.height}p · {Math.round(l.bitrate / 1000)}k
            </span>
          ))}
        </div>
      )}
    </div>
  );
}

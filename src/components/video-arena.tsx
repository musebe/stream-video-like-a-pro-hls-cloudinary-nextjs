"use client";

/**
 * @module video-arena — the main gamified comparison arena; orchestrates HLS vs MP4
 * side-by-side with network presets, scoring, and achievements.
 */

import { useState, useCallback, useRef } from "react";
import { HlsPlayer } from "./hls-player";
import { Mp4Player } from "./mp4-player";
import { NetworkPresets } from "./network-presets";
import { ScoreBoard } from "./score-board";
import { AchievementToast } from "./achievement-toast";
import { UrlAnatomy } from "./url-anatomy";
import { Separator } from "@/components/ui/separator";
import { ACHIEVEMENTS, type Achievement } from "@/types/video";

interface VideoArenaProps {
  hlsSrc: string;
  mp4Src: string;
  poster?: string;
}

export function VideoArena({ hlsSrc, mp4Src, poster }: VideoArenaProps) {
  const [selectedPreset, setSelectedPreset] = useState("wifi");
  const [score, setScore] = useState(0);
  const [levelSwitches, setLevelSwitches] = useState(0);
  const [unlockedIds, setUnlockedIds] = useState<Set<string>>(new Set());
  const [pendingAchievement, setPendingAchievement] = useState<Achievement | null>(null);
  const testedPresets = useRef<Set<string>>(new Set());
  // Ref tracks unlocked IDs so unlock() can check without closing over state.
  const unlockedRef = useRef<Set<string>>(new Set());

  const unlock = useCallback((id: string) => {
    if (unlockedRef.current.has(id)) return;
    const achievement = ACHIEVEMENTS.find((a) => a.id === id);
    if (!achievement) return;
    unlockedRef.current = new Set([...unlockedRef.current, id]);
    setUnlockedIds(unlockedRef.current);
    setPendingAchievement(achievement);
  }, []); // stable — reads/writes via ref, not closure over state

  const handleScoreUpdate = useCallback((newScore: number) => {
    setScore(newScore);
    if (newScore >= 500) unlock("score_hunter");
  }, [unlock]);

  const handleLevelSwitch = useCallback((count: number) => {
    setLevelSwitches(count);
    if (count >= 3) unlock("quality_surfer");
  }, [unlock]);

  const handleHlsEnded = useCallback(() => unlock("hls_convert"), [unlock]);

  const handlePresetChange = useCallback((id: string) => {
    setSelectedPreset(id);
    testedPresets.current.add(id);
    unlock("first_stream");
    if (testedPresets.current.size >= 4) unlock("bandwidth_master");
  }, [unlock]);

  return (
    <div className="space-y-8">
      {/* Network challenge selector */}
      <NetworkPresets selected={selectedPreset} onChange={handlePresetChange} />

      <Separator className="bg-zinc-800" />

      {/* Side-by-side arena */}
      <div>
        <div className="flex items-center gap-3 mb-4">
          <div className="h-px flex-1 bg-zinc-800" />
          <p className="text-xs font-mono text-zinc-600 uppercase tracking-widest">The Showdown</p>
          <div className="h-px flex-1 bg-zinc-800" />
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* HLS side */}
          <div className="space-y-2">
            <div className="flex items-center justify-between">
              <span className="text-sm font-mono font-semibold text-emerald-400">
                HLS + sp_auto
              </span>
              <span className="text-[10px] font-mono text-zinc-600 border border-zinc-800 rounded px-1.5 py-0.5">
                Adaptive
              </span>
            </div>
            <HlsPlayer
              src={hlsSrc}
              poster={poster}
              onScoreUpdate={handleScoreUpdate}
              onLevelSwitch={handleLevelSwitch}
              onEnded={handleHlsEnded}
            />
          </div>

          {/* MP4 side */}
          <div className="space-y-2">
            <div className="flex items-center justify-between">
              <span className="text-sm font-mono font-semibold text-zinc-500">
                Progressive MP4
              </span>
              <span className="text-[10px] font-mono text-zinc-700 border border-zinc-800 rounded px-1.5 py-0.5">
                Baseline
              </span>
            </div>
            <Mp4Player src={mp4Src} poster={poster} />
          </div>
        </div>
      </div>

      <Separator className="bg-zinc-800" />

      {/* Score board */}
      <ScoreBoard
        score={score}
        levelSwitches={levelSwitches}
        unlockedIds={unlockedIds}
        allAchievements={ACHIEVEMENTS}
      />

      <Separator className="bg-zinc-800" />

      {/* URL anatomy */}
      <UrlAnatomy />

      {/* Achievement pop-up */}
      <AchievementToast
        achievement={pendingAchievement}
        onDismiss={() => setPendingAchievement(null)}
      />
    </div>
  );
}

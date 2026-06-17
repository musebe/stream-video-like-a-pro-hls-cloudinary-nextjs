"use client";

/**
 * @module use-hls — React hook that attaches HLS.js to a video element,
 * tracks quality levels, and emits live player stats for the gamified UI.
 */

import { useEffect, useRef, useState } from "react";
import type { PlayerStats, QualityLabel } from "@/types/video";

function heightToLabel(height: number): QualityLabel {
  if (height >= 2160) return "4K";
  if (height >= 1080) return "1080p";
  if (height >= 720) return "720p";
  if (height >= 480) return "480p";
  return "360p";
}

/** Only real Safari/iOS WebKit has reliable native HLS. Chrome passes
 *  canPlayType but stalls on Cloudinary segments and lacks quality events. */
function isActualSafari(): boolean {
  if (typeof navigator === "undefined") return false;
  return /^((?!chrome|android|crios|fxios).)*safari/i.test(navigator.userAgent);
}

export interface UseHlsOptions {
  src: string;
  autoPlay?: boolean;
  onLevelSwitch?: (level: number) => void;
  onEnded?: () => void;
}

export interface UseHlsReturn {
  videoRef: React.RefObject<HTMLVideoElement | null>;
  stats: PlayerStats;
  isLoaded: boolean;
  isNativeHls: boolean;
  levels: { height: number; bitrate: number }[];
}

const DEFAULT_STATS: PlayerStats = {
  currentLevel: -1,
  qualityLabel: "Auto",
  bandwidth: 0,
  buffered: 0,
  dropped: 0,
  levelSwitches: 0,
};

export function useHls({
  src,
  autoPlay = false,
  onLevelSwitch,
  onEnded,
}: UseHlsOptions): UseHlsReturn {
  const videoRef = useRef<HTMLVideoElement>(null);
  const hlsRef = useRef<import("hls.js").default | null>(null);
  const [stats, setStats] = useState<PlayerStats>(DEFAULT_STATS);
  const [isLoaded, setIsLoaded] = useState(false);
  const [isNativeHls, setIsNativeHls] = useState(false);
  const [levels, setLevels] = useState<{ height: number; bitrate: number }[]>([]);

  // Callback refs — callers can use inline fns without causing effect re-runs.
  const onLevelSwitchRef = useRef(onLevelSwitch);
  onLevelSwitchRef.current = onLevelSwitch;
  const onEndedRef = useRef(onEnded);
  onEndedRef.current = onEnded;

  useEffect(() => {
    const video = videoRef.current;
    if (!video || !src) return;

    // cancelled flag prevents state updates from a stale async import callback
    let cancelled = false;

    const readStats = () => {
      const hls = hlsRef.current;
      if (!hls || !video) return;
      const level = hls.levels?.[hls.currentLevel];
      const height = level?.height ?? 0;
      const label = height > 0 ? heightToLabel(height) : "Auto";
      const buffered =
        video.buffered.length > 0
          ? video.buffered.end(video.buffered.length - 1) - video.currentTime
          : 0;
      setStats({
        currentLevel: hls.currentLevel,
        qualityLabel: label,
        bandwidth: Math.round((hls.bandwidthEstimate ?? 0) / 1000),
        buffered: Math.round(buffered * 10) / 10,
        dropped:
          (video as HTMLVideoElement & { webkitDroppedFrameCount?: number })
            .webkitDroppedFrameCount ?? 0,
        levelSwitches: 0, // maintained separately via LEVEL_SWITCHED
      });
    };

    const handleEnded = () => onEndedRef.current?.();
    video.addEventListener("ended", handleEnded);

    // Native HLS path (Safari / iOS only)
    if (isActualSafari() && video.canPlayType("application/vnd.apple.mpegurl")) {
      setIsNativeHls(true);
      video.src = src;
      const handleMeta = () => { if (!cancelled) setIsLoaded(true); };
      video.addEventListener("loadedmetadata", handleMeta);
      if (autoPlay) video.play().catch(() => null);
      return () => {
        cancelled = true;
        video.removeEventListener("loadedmetadata", handleMeta);
        video.removeEventListener("ended", handleEnded);
        video.src = "";
      };
    }

    // HLS.js path — dynamic import keeps it out of the SSR bundle
    import("hls.js").then(({ default: Hls }) => {
      if (cancelled || !Hls.isSupported()) return;

      const hls = new Hls({ enableWorker: true, lowLatencyMode: false, backBufferLength: 30 });
      hlsRef.current = hls;

      hls.loadSource(src);
      hls.attachMedia(video);

      hls.on(Hls.Events.MANIFEST_PARSED, (_, data) => {
        if (cancelled) return;
        setLevels(data.levels.map((l) => ({ height: l.height, bitrate: l.bitrate })));
        setIsLoaded(true);
        if (autoPlay) video.play().catch(() => null);
      });

      let switchCount = 0;
      hls.on(Hls.Events.LEVEL_SWITCHED, (_, data) => {
        if (cancelled) return;
        switchCount += 1;
        setStats((prev) => ({ ...prev, currentLevel: data.level, levelSwitches: switchCount }));
        onLevelSwitchRef.current?.(data.level);
      });

      hls.on(Hls.Events.FRAG_LOADED, () => { if (!cancelled) readStats(); });

      hls.on(Hls.Events.ERROR, (_, data) => {
        if (!data.fatal) return;
        if (data.type === Hls.ErrorTypes.NETWORK_ERROR) hls.startLoad();
        else if (data.type === Hls.ErrorTypes.MEDIA_ERROR) hls.recoverMediaError();
        else hls.destroy();
      });
    });

    // Poll stats every second
    const statsInterval = setInterval(() => { if (!cancelled) readStats(); }, 1000);

    return () => {
      cancelled = true;
      clearInterval(statsInterval);
      video.removeEventListener("ended", handleEnded);
      hlsRef.current?.destroy();
      hlsRef.current = null;
    };
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [src, autoPlay]); // callbacks are stable via refs; stats/levels reset via cancelled flag

  return { videoRef, stats, isLoaded, isNativeHls, levels };
}

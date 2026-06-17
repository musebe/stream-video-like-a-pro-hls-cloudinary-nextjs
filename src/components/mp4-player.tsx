"use client";

/** @module mp4-player — progressive MP4 player baseline for LCP comparison */

import { useEffect, useRef, useState } from "react";
import { cn } from "@/lib/utils";

interface Mp4Stats {
  buffered: number;
  dropped: number;
  loadTime: number | null;
}

interface Mp4PlayerProps {
  src: string;
  poster?: string;
  onEnded?: () => void;
  className?: string;
}

export function Mp4Player({ src, poster, onEnded, className }: Mp4PlayerProps) {
  const videoRef = useRef<HTMLVideoElement>(null);
  const loadStart = useRef<number>(Date.now());
  const [stats, setStats] = useState<Mp4Stats>({ buffered: 0, dropped: 0, loadTime: null });
  const [isLoaded, setIsLoaded] = useState(false);

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;
    loadStart.current = Date.now();

    const handleLoaded = () => {
      setIsLoaded(true);
      setStats((s) => ({ ...s, loadTime: Date.now() - loadStart.current }));
    };
    const handleEnded = () => onEnded?.();

    video.addEventListener("loadeddata", handleLoaded);
    video.addEventListener("ended", handleEnded);
    return () => {
      video.removeEventListener("loadeddata", handleLoaded);
      video.removeEventListener("ended", handleEnded);
    };
  }, [src, onEnded]);

  // Poll buffer health
  useEffect(() => {
    const interval = setInterval(() => {
      const video = videoRef.current;
      if (!video) return;
      const buffered =
        video.buffered.length > 0
          ? video.buffered.end(video.buffered.length - 1) - video.currentTime
          : 0;
      const dropped =
        (video as HTMLVideoElement & { webkitDroppedFrameCount?: number })
          .webkitDroppedFrameCount ?? 0;
      setStats((s) => ({ ...s, buffered: Math.round(buffered * 10) / 10, dropped }));
    }, 1000);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className={cn("relative", className)}>
      <div className="absolute top-2 left-2 z-10">
        <span className="text-xs font-mono px-2 py-1 rounded-md bg-zinc-800/80 border border-zinc-700 text-zinc-400">
          MP4 Progressive
        </span>
      </div>

      <video
        ref={videoRef}
        src={src}
        poster={poster}
        controls
        playsInline
        preload="auto"
        className="w-full rounded-lg aspect-video bg-zinc-900 object-contain"
      />

      <div className="mt-2 rounded-lg border border-zinc-800 bg-zinc-950/80 p-3 space-y-1">
        <div className="text-xs font-mono text-zinc-600 uppercase tracking-wider mb-2">
          Stream Intel
        </div>
        <div className="flex justify-between">
          <span className="text-zinc-500 text-xs font-mono">Quality</span>
          <span className="text-xs font-mono text-zinc-500">Fixed (no ABR)</span>
        </div>
        <div className="flex justify-between">
          <span className="text-zinc-500 text-xs font-mono">Buffer</span>
          <span className="text-xs font-mono text-zinc-300 tabular-nums">{stats.buffered}s</span>
        </div>
        <div className="flex justify-between">
          <span className="text-zinc-500 text-xs font-mono">Dropped</span>
          <span className="text-xs font-mono text-zinc-300 tabular-nums">{stats.dropped}f</span>
        </div>
        {stats.loadTime !== null && (
          <div className="flex justify-between">
            <span className="text-zinc-500 text-xs font-mono">Load time</span>
            <span className="text-xs font-mono text-amber-400 tabular-nums">{stats.loadTime}ms</span>
          </div>
        )}
        {!isLoaded && (
          <div className="text-xs font-mono text-zinc-600 text-center py-1 animate-pulse">
            Loading stream…
          </div>
        )}
      </div>
    </div>
  );
}

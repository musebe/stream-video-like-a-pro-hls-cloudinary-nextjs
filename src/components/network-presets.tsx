"use client";

/** @module network-presets — bandwidth challenge selector for the gamified arena */

import { NETWORK_PRESETS, type NetworkPreset } from "@/types/video";
import { cn } from "@/lib/utils";

const DIFFICULTY_COLOR: Record<NetworkPreset["difficulty"], string> = {
  Easy: "text-emerald-400",
  Medium: "text-yellow-400",
  Hard: "text-orange-400",
  Extreme: "text-red-400",
};

interface NetworkPresetsProps {
  selected: string;
  onChange: (id: string) => void;
}

export function NetworkPresets({ selected, onChange }: NetworkPresetsProps) {
  return (
    <div className="space-y-2">
      <p className="text-xs font-mono text-zinc-600 uppercase tracking-wider">
        Choose Your Challenge
      </p>
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
        {NETWORK_PRESETS.map((preset) => (
          <button
            key={preset.id}
            onClick={() => onChange(preset.id)}
            className={cn(
              "flex flex-col items-start gap-1 rounded-lg border p-3 text-left transition-all",
              selected === preset.id
                ? "border-sky-700 bg-sky-950/40 shadow-[0_0_12px_rgba(56,189,248,0.15)]"
                : "border-zinc-800 bg-zinc-950 hover:border-zinc-700"
            )}
          >
            <div className="flex items-center justify-between w-full">
              <span className="text-lg">{preset.icon}</span>
              <span className={cn("text-[10px] font-mono font-semibold", DIFFICULTY_COLOR[preset.difficulty])}>
                {preset.difficulty}
              </span>
            </div>
            <span className="text-sm font-semibold text-zinc-200">{preset.label}</span>
            <span className="text-[10px] text-zinc-600 font-mono">{preset.description}</span>
            <span className="text-[10px] text-sky-600 font-mono tabular-nums">
              ~{(preset.kbps / 1000).toFixed(0)} Mbps
            </span>
          </button>
        ))}
      </div>
      <p className="text-xs text-zinc-700 font-mono">
        Note: These represent real-world conditions. Cloudinary&apos;s sp_auto automatically adapts
        quality to your actual connection — no preset needed in production.
      </p>
    </div>
  );
}

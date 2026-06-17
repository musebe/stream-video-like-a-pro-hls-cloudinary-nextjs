"use client";

/** @module url-anatomy — interactive breakdown of the Cloudinary HLS sp_auto URL */

import { useState } from "react";
import { cn } from "@/lib/utils";

interface UrlPart {
  id: string;
  text: string;
  label: string;
  description: string;
  color: string;
}

const URL_PARTS: UrlPart[] = [
  {
    id: "base",
    text: "https://res.cloudinary.com/",
    label: "CDN Base",
    description: "Cloudinary's globally distributed CDN — 300+ PoPs worldwide for low-latency delivery.",
    color: "text-zinc-400",
  },
  {
    id: "cloud",
    text: "<cloud_name>",
    label: "Cloud Name",
    description: "Your unique Cloudinary identifier. Set NEXT_PUBLIC_CLOUDINARY_CLOUD_NAME in .env.local.",
    color: "text-sky-400",
  },
  {
    id: "resource",
    text: "/video/upload/",
    label: "Resource Type",
    description: "Tells Cloudinary this is a video asset (vs image or raw file).",
    color: "text-zinc-400",
  },
  {
    id: "transform",
    text: "sp_auto",
    label: "🔑 sp_auto",
    description:
      "Streaming profile = auto. This single parameter tells Cloudinary to generate a multi-bitrate HLS manifest (.m3u8) with quality ladders optimised for ABR. Cloudinary transcodes the source once and serves the right segment for each viewer's bandwidth.",
    color: "text-emerald-400",
  },
  {
    id: "public_id",
    text: "/<public_id>",
    label: "Public ID",
    description: "The asset identifier in your Cloudinary library. Can include folders, e.g. videos/my-course-intro.",
    color: "text-sky-400",
  },
  {
    id: "ext",
    text: ".m3u8",
    label: "HLS Manifest",
    description: "The M3U8 playlist format. HLS.js fetches this, reads the available quality variants, and picks the best one. Safari natively understands this extension.",
    color: "text-amber-400",
  },
];

export function UrlAnatomy() {
  const [active, setActive] = useState<string>("transform");

  const activePart = URL_PARTS.find((p) => p.id === active)!;

  return (
    <div className="rounded-xl border border-zinc-800 bg-zinc-950 p-5 space-y-4">
      <p className="text-xs font-mono text-zinc-600 uppercase tracking-wider">URL Anatomy</p>

      {/* Clickable URL */}
      <div className="rounded-lg bg-zinc-900 border border-zinc-800 p-3 font-mono text-sm flex flex-wrap items-center gap-0">
        {URL_PARTS.map((part) => (
          <button
            key={part.id}
            onClick={() => setActive(part.id)}
            className={cn(
              "transition-all duration-150 rounded px-0.5 hover:brightness-125 focus:outline-none",
              part.color,
              active === part.id ? "ring-1 ring-current brightness-125 bg-white/5" : ""
            )}
          >
            {part.text}
          </button>
        ))}
      </div>

      {/* Explanation panel */}
      <div className="rounded-lg border border-zinc-800 bg-zinc-900 p-3 min-h-[80px] transition-all">
        <p className="text-xs font-mono text-zinc-500 mb-1">{activePart.label}</p>
        <p className="text-sm text-zinc-300 leading-relaxed">{activePart.description}</p>
      </div>

      <p className="text-xs text-zinc-700 font-mono">
        Click any segment of the URL above to learn what it does.
      </p>
    </div>
  );
}

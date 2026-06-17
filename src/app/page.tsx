/**
 * @module page — StreamLab home; builds Cloudinary URLs server-side and
 * passes them to the client Video Arena.
 */

import { HeroSection } from "@/components/hero-section";
import { VideoArena } from "@/components/video-arena";
import { hlsUrl, mp4Url, posterUrl } from "@/lib/cloudinary";
import { Separator } from "@/components/ui/separator";

const cloudName = process.env.NEXT_PUBLIC_CLOUDINARY_CLOUD_NAME ?? "demo";
const publicId = process.env.NEXT_PUBLIC_CLOUDINARY_VIDEO_PUBLIC_ID ?? "elephants";

export default function HomePage() {
  const config = { cloudName, publicId };

  return (
    <main className="max-w-6xl mx-auto w-full px-4 pb-24">
      <HeroSection />

      <Separator className="bg-zinc-800 mb-10" />

      {/* Config hint banner */}
      {cloudName === "demo" && (
        <div className="mb-8 rounded-lg border border-amber-900/50 bg-amber-950/20 px-4 py-3 text-sm font-mono text-amber-500">
          <span className="font-semibold">Demo mode:</span> set{" "}
          <code className="text-amber-300">NEXT_PUBLIC_CLOUDINARY_CLOUD_NAME</code> and{" "}
          <code className="text-amber-300">NEXT_PUBLIC_CLOUDINARY_VIDEO_PUBLIC_ID</code> in{" "}
          <code className="text-amber-300">.env.local</code> to use your own video.
        </div>
      )}

      <VideoArena
        hlsSrc={hlsUrl(config)}
        mp4Src={mp4Url(config)}
        poster={posterUrl(config, 2)}
      />

      <footer className="mt-16 border-t border-zinc-800 pt-6 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs font-mono text-zinc-700">
        <span>StreamLab · Built with Next.js + Cloudinary</span>
        <span>
          HLS:{" "}
          <code className="text-zinc-600 break-all">
            res.cloudinary.com/{cloudName}/video/upload/sp_auto/{publicId}.m3u8
          </code>
        </span>
      </footer>
    </main>
  );
}

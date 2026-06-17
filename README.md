# StreamLab — Adaptive Bitrate HLS Delivery with Cloudinary

> Stream Video Like a Pro: an interactive Next.js demo that shows how a single Cloudinary URL parameter (`sp_auto`) delivers Netflix-quality adaptive bitrate streaming — with a live side-by-side comparison against progressive MP4.

![Next.js](https://img.shields.io/badge/Next.js-16.2-black?logo=next.js)
![React](https://img.shields.io/badge/React-19-blue?logo=react)
![TypeScript](https://img.shields.io/badge/TypeScript-5-blue?logo=typescript)
![HLS.js](https://img.shields.io/badge/HLS.js-1.6-orange)
![Cloudinary](https://img.shields.io/badge/Cloudinary-sp__auto-3448C5?logo=cloudinary)

---

## What This Demo Shows

Most tutorial videos buffer on mobile. Netflix doesn't. The difference is **Adaptive Bitrate (ABR) Streaming** — the player automatically switches quality levels based on your available bandwidth.

With Cloudinary, enabling ABR takes exactly one URL parameter:

```
# Progressive MP4 — fixed quality, buffers on slow connections
https://res.cloudinary.com/<cloud>/video/upload/<public_id>.mp4

# HLS Adaptive Streaming — quality adapts automatically in real time
https://res.cloudinary.com/<cloud>/video/upload/sp_auto/<public_id>.m3u8
```

`sp_auto` tells Cloudinary to generate a multi-bitrate HLS manifest (`.m3u8`) with a quality ladder from 360p to 4K. Cloudinary transcodes the source once; the player picks the right segment for each viewer's connection speed.

---

## The Interactive Demo

StreamLab turns the technical comparison into a hands-on challenge:

| Feature | Detail |
|---------|--------|
| **Side-by-side comparison** | HLS `sp_auto` vs progressive MP4, identical video |
| **Network challenge board** | 4 presets — Fiber, WiFi, 4G, Slow 3G |
| **Live stream intel** | Bandwidth estimate, buffer depth, dropped frames, quality switches |
| **Quality badge** | Visual tier indicator: 360p → 480p → 720p → 1080p → 4K |
| **Scoring system** | Points accumulate per second based on the current quality tier |
| **Achievement badges** | 5 badges triggered by real streaming events |
| **Interactive URL anatomy** | Click each segment of the HLS URL to learn what it does |

### Scoring

| Quality | Points / second |
|---------|----------------|
| Auto (buffering) | 5 |
| 360p | 10 |
| 480p | 15 |
| 720p | 25 |
| 1080p | 40 |
| 4K | 60 |

### Achievements

| Badge | Trigger |
|-------|---------|
| 🚀 First Stream | Start the HLS player |
| 🏄 Quality Surfer | Experience 3+ automatic quality switches |
| 🏆 Bandwidth Master | Test all 4 network conditions |
| ✅ HLS Convert | Watch the HLS stream to completion |
| 🎯 Score Hunter | Accumulate 500 streaming points |

---

## Tech Stack

| Layer | Choice |
|-------|--------|
| Framework | Next.js 16.2 (App Router, Turbopack) |
| Language | TypeScript 5 |
| Styling | Tailwind CSS v4 + Shadcn UI |
| HLS delivery | Cloudinary `sp_auto` streaming profile |
| HLS playback | HLS.js 1.6 (Chrome / Firefox) · Native HLS (Safari / iOS) |
| Performance | web-vitals 5 |

---

## Getting Started

### Prerequisites

- Node.js 18+
- A [Cloudinary account](https://cloudinary.com) with a video uploaded to your library

### 1. Clone and install

```bash
git clone <repo-url>
cd stream-video-like-a-pro-hls-cloudinary-nextjs
npm install
```

### 2. Configure environment variables

Create a `.env.local` file in the project root:

```env
# Your Cloudinary cloud name — find it at https://cloudinary.com/console
NEXT_PUBLIC_CLOUDINARY_CLOUD_NAME=your-cloud-name

# Public ID of the video in your Cloudinary library (no file extension)
# Examples: "my-video"  or  "videos/course-intro"
NEXT_PUBLIC_CLOUDINARY_VIDEO_PUBLIC_ID=your-video-public-id
```

> **Demo mode:** If you skip this step, the app uses Cloudinary's public `demo` cloud with the `elephants` sample video. An amber banner on the page will indicate demo mode.

### 3. Run

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

> **First-load note:** The first request to `sp_auto/<public_id>.m3u8` triggers lazy transcoding in Cloudinary. The HLS manifest returns immediately but the initial segments may buffer for 10–30 seconds while Cloudinary processes them. All subsequent loads are served instantly from the CDN edge.

---

## Project Structure

```
src/
├── app/
│   ├── layout.tsx            # Root layout — dark theme, metadata
│   └── page.tsx              # Server component — builds Cloudinary URLs server-side
│
├── components/
│   ├── hero-section.tsx      # Mission briefing hero (server component)
│   ├── video-arena.tsx       # Main orchestrator — players, presets, scoring, achievements
│   ├── hls-player.tsx        # HLS player with quality overlay + score accumulator
│   ├── mp4-player.tsx        # Progressive MP4 baseline player for comparison
│   ├── quality-badge.tsx     # Animated quality tier badge (360p → 4K)
│   ├── stats-panel.tsx       # Live stream intel: bandwidth, buffer, dropped frames
│   ├── network-presets.tsx   # Bandwidth challenge selector (4 presets)
│   ├── score-board.tsx       # Live score display + achievement grid
│   ├── achievement-toast.tsx # Pop-up badge notification on unlock
│   └── url-anatomy.tsx       # Interactive, clickable Cloudinary URL breakdown
│
├── hooks/
│   └── use-hls.ts            # Core hook — HLS.js lifecycle, quality tracking, Safari fallback
│
├── lib/
│   └── cloudinary.ts         # Pure URL builder utilities
│
└── types/
    └── video.ts              # Shared types, quality labels, network presets, achievements
```

---

## How HLS Delivery Works

### The URL anatomy

```
https://res.cloudinary.com/<cloud_name>/video/upload/sp_auto/<public_id>.m3u8
│                           │            │             │        │           │
CDN (300+ global PoPs)      Your account Resource type KEY      Asset ID    HLS manifest
```

**`sp_auto`** is the only difference from a regular video URL. It instructs Cloudinary to:

1. Generate a multi-bitrate HLS manifest (`.m3u8`)
2. Produce quality ladder segments — e.g. 360p · 480p · 720p · 1080p
3. Let the player select the best variant for the viewer's real-time bandwidth

### Browser compatibility strategy

| Browser | Playback strategy |
|---------|-------------------|
| Chrome, Firefox, Edge | **HLS.js** — loaded via dynamic `import()` to keep it out of the SSR bundle |
| Safari, iOS WebKit | **Native HLS** — `<video src=".m3u8">` works natively |

Chrome on macOS also passes `canPlayType` for HLS MIME types but lacks quality-level events and stalls on Cloudinary segments. The `useHls` hook detects actual Safari via a user-agent regex and routes Chrome through HLS.js instead.

### Auto-generated poster frames

Cloudinary extracts a poster thumbnail from any time offset without a separate upload or API call:

```
https://res.cloudinary.com/<cloud>/video/upload/so_2.0,pg_1/<public_id>.jpg
                                                 ├─────┘ ├───┘
                                                 │       └─ Extract as image (page 1 = frame)
                                                 └─ Seek offset: 2 seconds into the video
```

---

## Key Implementation Details

### `useHls` hook — [`src/hooks/use-hls.ts`](src/hooks/use-hls.ts)

Manages the full HLS.js lifecycle with several non-obvious design decisions:

- **Stable callback refs** — `onLevelSwitch` and `onEnded` are stored in refs so callers can pass inline functions without triggering effect re-runs (avoids the classic infinite-loop trap)
- **`cancelled` flag** — prevents any `setState` call from firing after the effect cleanup, blocking the stale-async-callback loop
- **Dep array `[src, autoPlay]` only** — HLS restarts only when the source actually changes
- **Auto-recovery** — `startLoad()` on transient network errors, `recoverMediaError()` on media errors
- **Stats polling every second** — bandwidth estimate, buffer depth, dropped frames via `webkitDroppedFrameCount`

### Achievement system — [`src/components/video-arena.tsx`](src/components/video-arena.tsx)

The `unlock` callback uses a `unlockedRef` (not state) for deduplication, so its dep array is permanently `[]`. This prevents the `unlockedIds` state change from creating a new `unlock` identity, which would otherwise cascade into new `handleScoreUpdate` / `handleLevelSwitch` identities, restart the score interval, and feed back into the HLS effect.

### Cloudinary URL helpers — [`src/lib/cloudinary.ts`](src/lib/cloudinary.ts)

Four pure functions, all computed server-side in the page component:

```ts
hlsUrl({ cloudName, publicId })                    // → sp_auto .m3u8
mp4Url({ cloudName, publicId })                    // → .mp4 baseline
posterUrl({ cloudName, publicId }, offsetSeconds)  // → .jpg at time offset
thumbnailSpriteUrl({ cloudName, publicId }, interval) // → sprite for seek preview
```

---

## Environment Variables

| Variable | Required | Description |
|----------|----------|-------------|
| `NEXT_PUBLIC_CLOUDINARY_CLOUD_NAME` | Yes | Cloudinary cloud name |
| `NEXT_PUBLIC_CLOUDINARY_VIDEO_PUBLIC_ID` | Yes | Video public ID (no extension) |

Both use the `NEXT_PUBLIC_` prefix so they are inlined at build time and available in client components without any server round-trip.

---

## Scripts

```bash
npm run dev      # Development server (Turbopack)
npm run build    # Production build
npm run start    # Serve production build
npm run lint     # ESLint
```

---

## Further Reading

- [Cloudinary Adaptive Streaming docs](https://cloudinary.com/documentation/video_manipulation_and_delivery#adaptive_bitrate_streaming)
- [HLS.js — GitHub](https://github.com/video-dev/hls.js)
- [HTTP Live Streaming — IETF RFC 8216](https://datatracker.ietf.org/doc/html/rfc8216)
- [Core Web Vitals — Largest Contentful Paint](https://web.dev/lcp/)
- [Next.js App Router docs](https://nextjs.org/docs/app)

/** @module hero-section — mission briefing hero for the StreamLab demo (server component) */

interface StatCalloutProps {
  stat: string;
  label: string;
}

function StatCallout({ stat, label }: StatCalloutProps) {
  return (
    <div className="text-center">
      <p className="text-3xl font-mono font-bold text-sky-400">{stat}</p>
      <p className="text-xs text-zinc-600 mt-0.5 font-mono">{label}</p>
    </div>
  );
}

export function HeroSection() {
  return (
    <section className="relative text-center space-y-6 py-16 px-4">
      {/* Background glow */}
      <div
        aria-hidden
        className="absolute inset-0 -z-10 bg-[radial-gradient(ellipse_80%_50%_at_50%_-20%,rgba(56,189,248,0.08),transparent)]"
      />

      <div className="inline-flex items-center gap-2 rounded-full border border-sky-900/60 bg-sky-950/30 px-3 py-1 text-xs font-mono text-sky-400">
        <span className="h-1.5 w-1.5 rounded-full bg-sky-400 animate-pulse" />
        StreamLab · ABR Challenge
      </div>

      <h1 className="text-4xl sm:text-5xl md:text-6xl font-bold tracking-tight">
        Stream Video{" "}
        <span className="text-transparent bg-clip-text bg-gradient-to-r from-sky-400 to-emerald-400">
          Like a Pro
        </span>
      </h1>

      <p className="max-w-2xl mx-auto text-zinc-400 text-lg leading-relaxed">
        Most tutorial videos buffer on mobile. Netflix doesn&apos;t. The secret is{" "}
        <span className="text-zinc-200 font-semibold">Adaptive Bitrate Streaming</span> — and with
        Cloudinary,{" "}
        <span className="font-mono text-emerald-400 font-semibold">sp_auto</span> is the only URL
        parameter you need.
      </p>

      {/* Stats row */}
      <div className="flex items-center justify-center gap-8 sm:gap-16 pt-2">
        <StatCallout stat="1" label="URL parameter" />
        <div className="h-8 w-px bg-zinc-800" />
        <StatCallout stat="5+" label="quality tiers" />
        <div className="h-8 w-px bg-zinc-800" />
        <StatCallout stat="0" label="rebuffering events" />
      </div>

      {/* Mission briefing */}
      <div className="max-w-2xl mx-auto rounded-xl border border-zinc-800 bg-zinc-950/60 p-5 text-left space-y-2">
        <p className="text-xs font-mono text-zinc-600 uppercase tracking-wider">
          🎮 Mission Briefing
        </p>
        <ul className="space-y-2 text-sm text-zinc-400">
          <li className="flex gap-2">
            <span className="text-sky-600">01.</span> Pick a network challenge — satellite to fibre
          </li>
          <li className="flex gap-2">
            <span className="text-sky-600">02.</span> Watch HLS auto-adapt quality in real time
          </li>
          <li className="flex gap-2">
            <span className="text-sky-600">03.</span> Compare stream stats vs progressive MP4
          </li>
          <li className="flex gap-2">
            <span className="text-sky-600">04.</span> Unlock achievements and rack up your score
          </li>
        </ul>
      </div>
    </section>
  );
}

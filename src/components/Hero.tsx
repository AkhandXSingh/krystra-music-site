import { ArrowDownRight, Download, Headphones, Play, ShieldCheck, Square } from 'lucide-react';
import { OrbitalCanvas } from './OrbitalCanvas';
import { APK_BUILDS, KRYSTRA_META } from '../data/krystra';

interface HeroProps {
  accentHex: string;
  hotHex: string;
  glassEnabled: boolean;
  audioPlaying: boolean;
  onToggleAudio: () => void;
  onScrollTo: (hash: string) => void;
  onSelectBuild: (id: 'universal' | 'arm64' | 'armv7' | 'x86_64') => void;
}

export function Hero({
  accentHex,
  hotHex,
  glassEnabled,
  audioPlaying,
  onToggleAudio,
  onScrollTo,
  onSelectBuild,
}: HeroProps) {
  return (
    <section
      id="top"
      className="relative flex min-h-[96vh] items-center overflow-hidden pb-16 pt-28 lg:pb-24 lg:pt-32"
    >
      <OrbitalCanvas accentHex={accentHex} hotHex={hotHex} playing={audioPlaying} />

      <div className="relative z-10 mx-auto grid w-full max-w-6xl grid-cols-1 items-center gap-14 px-4 sm:px-6 lg:grid-cols-12 lg:gap-10 lg:px-8">
        {/* Left editorial column */}
        <div className="lg:col-span-6">
          {/* Status badge */}
          <div
            className={`inline-flex items-center gap-2.5 rounded-full px-3.5 py-1.5 text-xs font-medium text-[var(--fg2)] ${
              glassEnabled ? 'liquid-glass' : 'solid-glass-fallback'
            }`}
          >
            <span className="relative flex h-2 w-2" aria-hidden="true">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[var(--accent)] opacity-75" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-[var(--accent)]" />
            </span>
            <span className="font-mono-code tracking-tight text-[var(--fg)]">
              {KRYSTRA_META.version}
            </span>
            <span className="text-[var(--fg3)]">•</span>
            <span>{KRYSTRA_META.minAndroid}</span>
          </div>

          {/* Headline */}
          <h1 className="font-display mt-6 text-5xl font-bold leading-[0.98] tracking-[-0.035em] text-[var(--fg)] sm:text-6xl xl:text-[4.65rem]">
            Sound shaped
            <span className="font-serif-italic mt-1 block text-[1.12em] font-normal tracking-[-0.015em] text-[var(--accent)] drop-shadow-[0_0_32px_color-mix(in_srgb,var(--accent)_35%,transparent)]">
              around you.
            </span>
          </h1>

          {/* Copy */}
          <p className="mt-6 max-w-xl text-base leading-relaxed text-[var(--fg2)] sm:text-lg">
            Stream music, spin up local folders offline, follow synced lyrics, and sculpt every
            track with <strong className="font-semibold text-[var(--fg)]">8D Audio</strong>, room
            reverb, and a{' '}
            <strong className="font-semibold text-[var(--fg)]">seven-band equalizer</strong> —
            wrapped in Liquid Glass for Android.
          </p>

          <button type="button" onClick={() => onScrollTo('#gallery')} className="mt-5 inline-flex cursor-pointer items-center gap-1.5 text-left text-sm font-semibold text-[var(--accent)] hover:underline">
            Explore v1.1 · Settings, icons and colors <ArrowDownRight className="h-4 w-4 shrink-0" />
          </button>

          {/* CTA pills */}
          <div className="mt-8 flex flex-wrap items-center gap-3.5">
            <button
              type="button"
              onClick={() => onScrollTo('#download')}
              className="btn-shimmer inline-flex items-center gap-2 rounded-full bg-[var(--accent)] px-6 py-3.5 text-sm font-bold text-[var(--on-accent)] shadow-[0_12px_36px_color-mix(in_srgb,var(--accent)_38%,transparent)] transition-transform hover:scale-[1.03] active:scale-[0.98] cursor-pointer"
            >
              <Download className="h-4 w-4" />
              <span>Download APK · {APK_BUILDS[0].size}</span>
            </button>
            <button
              type="button"
              onClick={() => onScrollTo('#studio')}
              className={`inline-flex items-center gap-2 rounded-full px-5 py-3.5 text-sm font-semibold text-[var(--fg)] transition-all hover:border-[var(--accent)]/50 hover:text-[var(--accent)] cursor-pointer ${
                glassEnabled ? 'liquid-glass' : 'solid-glass-fallback'
              }`}
            >
              <Headphones className="h-4 w-4 text-[var(--accent)]" />
              <span>Try Live 8D Studio</span>
              <ArrowDownRight className="h-4 w-4 opacity-70" />
            </button>
          </div>

          {/* Quick architecture selector links */}
          <div className="mt-5 flex flex-wrap items-center gap-x-3 gap-y-1.5 font-mono-code text-[11px] text-[var(--fg3)]">
            <span>Builds:</span>
            {APK_BUILDS.map((b, i) => (
              <span key={b.id} className="inline-flex items-center gap-3">
                <button
                  type="button"
                  onClick={() => {
                    onSelectBuild(b.id);
                    onScrollTo('#download');
                  }}
                  className="underline decoration-white/15 underline-offset-4 transition-colors hover:text-[var(--accent)] hover:decoration-[var(--accent)] cursor-pointer"
                >
                  {b.label} ({b.size})
                </button>
                {i < APK_BUILDS.length - 1 && <span aria-hidden="true">·</span>}
              </span>
            ))}
          </div>

          {/* Signature micro-specs */}
          <div className="mt-9 grid max-w-lg grid-cols-2 gap-4 border-t border-white/10 pt-6 sm:grid-cols-4">
            {[
              { value: '0', label: 'Ads or trackers' },
              { value: '8D', label: 'Spatial radar' },
              { value: '7-Band', label: 'Manual EQ' },
              { value: 'GPLv3', label: 'Open source' },
            ].map((stat) => (
              <div key={stat.label}>
                <div className="font-display text-xl font-bold text-[var(--fg)]">{stat.value}</div>
                <div className="mt-0.5 text-xs text-[var(--fg3)]">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>

        {/* Right 3D phone trio showcase */}
        <div className="relative flex flex-col items-center lg:col-span-6">
          <div className="relative mx-auto flex h-[430px] w-full max-w-[490px] items-center justify-center sm:h-[510px]">
            {/* Icon style */}
            <div className="float-slow-delay absolute left-0 top-10 z-10 w-[44%] max-w-[205px] -rotate-8 rounded-[28px] border border-white/14 bg-[#09060c] p-1.5 shadow-[0_30px_70px_rgba(0,0,0,0.65)] transition-transform duration-500 hover:-translate-y-2 hover:-rotate-4 sm:left-2">
              <img
                src="/images/v11-first-icons.png"
                alt="Icon style in Krystra Music. Compare five icon packs and customize fill, weight, corners and likes."
                className="aspect-[9/20] w-full rounded-[22px] object-cover object-top"
              />
            </div>

            {/* Your lights preview */}
            <div className="float-slow-delay absolute right-0 top-14 z-10 w-[44%] max-w-[205px] rotate-8 rounded-[28px] border border-white/14 bg-[#09060c] p-1.5 shadow-[0_30px_70px_rgba(0,0,0,0.65)] transition-transform duration-500 hover:-translate-y-2 hover:rotate-4 sm:right-2">
              <img
                src="/images/v11-first-lights.png"
                alt="Your lights in Krystra Music. Preview Spectrum in Bands mode against light and dark surfaces."
                className="aspect-[9/20] w-full rounded-[22px] object-cover object-top"
              />
            </div>

            {/* Settings home */}
            <div className="orb-border float-slow relative z-20 w-[52%] max-w-[244px] rounded-[34px] bg-[#0a060f] p-2 shadow-[0_36px_90px_rgba(0,0,0,0.82)]">
              <img
                src="/images/v11-first-settings.png"
                alt="Settings home in Krystra Music. Find Appearance, Playback and the other settings on illustrated tiles."
                className="aspect-[9/20] w-full rounded-[27px] object-cover object-top"
              />
            </div>
          </div>

          {/* Interactive mini audio preview chip */}
          <div
            className={`relative z-30 -mt-5 flex w-full max-w-sm items-center justify-between gap-3 rounded-2xl px-4 py-3 ${
              glassEnabled ? 'liquid-glass' : 'solid-glass-fallback'
            }`}
          >
            <div className="flex min-w-0 items-center gap-3">
              <img
                src="/images/logo.png"
                alt=""
                aria-hidden="true"
                className="h-10 w-10 shrink-0 rounded-xl object-cover ring-1 ring-white/15"
              />
              <div className="min-w-0">
                <div className="truncate text-xs font-semibold text-[var(--fg)]">
                  Live 8D Ambient Synth
                </div>
                <div className="flex items-center gap-1.5 text-[11px] text-[var(--fg2)]">
                  <ShieldCheck className="h-3 w-3 shrink-0 text-[var(--accent)]" />
                  <span className="truncate">
                    {audioPlaying ? 'Orbiting headphones · Web Audio' : 'Original browser preview'}
                  </span>
                </div>
              </div>
            </div>

            <div className="flex shrink-0 items-center gap-2.5">
              {/* Mini animated EQ indicator */}
              <div className="hidden items-end gap-[2px] h-4 sm:flex" aria-hidden="true">
                {[0.55, 0.85, 0.4, 0.72].map((h, i) => (
                  <span
                    key={i}
                    className="w-[3px] rounded-full bg-[var(--accent)] transition-all"
                    style={{
                      height: audioPlaying ? '100%' : `${Math.round(h * 60)}%`,
                      transformOrigin: 'bottom',
                      animation: audioPlaying ? `eq-bounce ${0.55 + i * 0.14}s ease-in-out infinite` : 'none',
                    }}
                  />
                ))}
              </div>
              <button
                type="button"
                onClick={onToggleAudio}
                className="inline-flex h-9 w-9 items-center justify-center rounded-full bg-[var(--accent)] text-[var(--on-accent)] shadow-[0_0_20px_color-mix(in_srgb,var(--accent)_45%,transparent)] transition-transform hover:scale-105 active:scale-95 cursor-pointer"
                aria-label={audioPlaying ? 'Stop 8D audio preview' : 'Play 8D audio preview'}
              >
                {audioPlaying ? (
                  <Square className="h-3.5 w-3.5 fill-current" />
                ) : (
                  <Play className="h-3.5 w-3.5 translate-x-[1px] fill-current" />
                )}
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

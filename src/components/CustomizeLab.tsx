import { useState } from 'react';
import { Palette, Sparkles, Type } from 'lucide-react';
import { ACCENT_MOODS, APP_FONTS } from '../data/krystra';

interface CustomizeLabProps {
  moodId: string;
  onSelectMood: (id: string) => void;
  glassEnabled: boolean;
  onToggleGlass: () => void;
}

export function CustomizeLab({
  moodId,
  onSelectMood,
  glassEnabled,
  onToggleGlass,
}: CustomizeLabProps) {
  const [selectedFontId, setSelectedFontId] = useState('default');
  const [cardMode, setCardMode] = useState<'card' | 'story'>('card');

  const activeFont = APP_FONTS.find((f) => f.id === selectedFontId) ?? APP_FONTS[0];
  const activeMood = ACCENT_MOODS.find((m) => m.id === moodId) ?? ACCENT_MOODS[0];

  return (
    <section
      id="customize"
      className="relative border-y border-white/8 bg-[var(--sunken)]/75 py-24 sm:py-28"
    >
      <div className="mx-auto grid max-w-6xl grid-cols-1 items-center gap-14 px-4 sm:px-6 lg:grid-cols-12 lg:px-8">
        {/* Controls column */}
        <div className="reveal lg:col-span-6">
          <div className="inline-flex items-center gap-2 rounded-full border border-[var(--accent)]/25 bg-[var(--accent)]/10 px-3 py-1 font-mono-code text-[11px] uppercase tracking-wider text-[var(--accent)]">
            <Palette className="h-3.5 w-3.5" />
            <span>Appearance &amp; Fonts</span>
          </div>
          <h2 className="font-display mt-4 text-3xl font-bold tracking-[-0.03em] text-[var(--fg)] sm:text-5xl">
            Make every screen{' '}
            <span className="font-serif-italic font-normal text-[var(--accent)]">feel yours.</span>
          </h2>
          <p className="mt-4 text-base text-[var(--fg2)]">
            Preview Krystra’s six offline font styles, test Liquid Glass refraction, and shift the
            live site accent mood across every button, orb, and glow.
          </p>

          {/* Accent mood swatches */}
          <div className="mt-8">
            <div className="mb-3 flex items-center justify-between text-xs font-mono-code uppercase tracking-wider text-[var(--fg3)]">
              <span>Live Accent Mood</span>
              <span className="text-[var(--accent)]">{activeMood.name}</span>
            </div>
            <div className="flex flex-wrap gap-3">
              {ACCENT_MOODS.map((mood) => {
                const active = mood.id === moodId;
                return (
                  <button
                    key={mood.id}
                    type="button"
                    onClick={() => onSelectMood(mood.id)}
                    className={`group flex items-center gap-2.5 rounded-full border px-3.5 py-2 text-xs font-medium transition-all cursor-pointer ${
                      active
                        ? 'border-[var(--accent)] bg-white/10 text-[var(--fg)] shadow-[0_0_24px_color-mix(in_srgb,var(--accent)_28%,transparent)]'
                        : 'border-white/10 bg-white/[0.03] text-[var(--fg2)] hover:border-white/25 hover:text-[var(--fg)]'
                    }`}
                    aria-pressed={active}
                  >
                    <span
                      className="h-4 w-4 rounded-full ring-2 ring-white/25 transition-transform group-hover:scale-110"
                      style={{ background: `linear-gradient(135deg, ${mood.accent}, ${mood.hot})` }}
                    />
                    <span>{mood.name}</span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Liquid Glass toggle */}
          <div className="mt-6 flex items-center justify-between rounded-2xl border border-white/10 bg-[var(--raised)] px-4 py-3.5">
            <div className="flex items-center gap-3">
              <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-[var(--accent)]/15 text-[var(--accent)]">
                <Sparkles className="h-4 w-4" />
              </div>
              <div>
                <div className="text-sm font-semibold text-[var(--fg)]">Liquid Glass Mode</div>
                <div className="text-xs text-[var(--fg3)]">
                  {glassEnabled
                    ? 'Frosted rims & refraction enabled across cards'
                    : 'Performance mode: solid dark surfaces enabled'}
                </div>
              </div>
            </div>
            <button
              type="button"
              onClick={onToggleGlass}
              className={`relative h-7 w-13 rounded-full p-1 transition-colors cursor-pointer ${
                glassEnabled ? 'bg-[var(--accent)]' : 'bg-white/15'
              }`}
              aria-label="Toggle Liquid Glass mode"
              aria-pressed={glassEnabled}
            >
              <span
                className={`block h-5 w-5 rounded-full bg-white shadow transition-transform ${
                  glassEnabled ? 'translate-x-6' : 'translate-x-0'
                }`}
              />
            </button>
          </div>

          {/* 6 offline font buttons */}
          <div className="mt-7">
            <div className="mb-3 flex items-center gap-2 text-xs font-mono-code uppercase tracking-wider text-[var(--fg3)]">
              <Type className="h-3.5 w-3.5" />
              <span>6 Bundled Offline Fonts</span>
            </div>
            <div className="grid grid-cols-2 gap-2.5 sm:grid-cols-3">
              {APP_FONTS.map((f) => {
                const active = f.id === selectedFontId;
                return (
                  <button
                    key={f.id}
                    type="button"
                    onClick={() => setSelectedFontId(f.id)}
                    className={`rounded-xl border px-3 py-2.5 text-left transition-all cursor-pointer ${
                      active
                        ? 'border-[var(--accent)] bg-[var(--accent)]/12 text-[var(--fg)]'
                        : 'border-white/10 bg-white/[0.03] text-[var(--fg2)] hover:border-white/25 hover:text-[var(--fg)]'
                    }`}
                  >
                    <div
                      className="truncate text-sm text-[var(--fg)]"
                      style={{
                        fontFamily: f.cssFamily,
                        fontWeight: f.fontWeight,
                        fontStyle: f.fontStyle ?? 'normal',
                      }}
                    >
                      {f.name}
                    </div>
                    <div className="mt-0.5 truncate text-[10px] text-[var(--fg3)]">
                      {f.description}
                    </div>
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        {/* Live lyric card preview column */}
        <div className="reveal flex flex-col items-center lg:col-span-6">
          <div className="mb-4 inline-flex rounded-full border border-white/12 bg-black/40 p-1">
            <button
              type="button"
              onClick={() => setCardMode('card')}
              className={`rounded-full px-4 py-1.5 text-xs font-semibold transition-colors cursor-pointer ${
                cardMode === 'card'
                  ? 'bg-[var(--accent)] text-[var(--on-accent)]'
                  : 'text-[var(--fg2)] hover:text-[var(--fg)]'
              }`}
            >
              Lyric Card
            </button>
            <button
              type="button"
              onClick={() => setCardMode('story')}
              className={`rounded-full px-4 py-1.5 text-xs font-semibold transition-colors cursor-pointer ${
                cardMode === 'story'
                  ? 'bg-[var(--accent)] text-[var(--on-accent)]'
                  : 'text-[var(--fg2)] hover:text-[var(--fg)]'
              }`}
            >
              Vertical Story
            </button>
          </div>

          <div className="relative flex w-full items-center justify-center rounded-[30px] border border-white/10 bg-[#0a060e] p-6 sm:p-10">
            {/* Ambient blurred tint matching active mood */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 rounded-[30px] opacity-45"
              style={{
                background: `radial-gradient(circle at 30% 25%, ${activeMood.accent}44, transparent 58%), radial-gradient(circle at 75% 80%, ${activeMood.hot}38, transparent 55%)`,
              }}
            />

            {/* Interactive live lyric card */}
            <div
              className={`relative z-10 flex flex-col justify-between overflow-hidden rounded-[26px] p-6 sm:p-7 transition-all duration-500 ${
                cardMode === 'story' ? 'aspect-[9/15] w-[265px] sm:w-[290px]' : 'w-full max-w-[420px]'
              } ${glassEnabled ? 'liquid-glass' : 'solid-glass-fallback'}`}
              style={{
                background: `linear-gradient(155deg, ${activeMood.accent}33 0%, rgba(26, 15, 31, 0.9) 55%, ${activeMood.hot}26 100%)`,
              }}
            >
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <img
                    src="/images/logo.png"
                    alt=""
                    aria-hidden="true"
                    className="h-6 w-6 rounded-md object-cover"
                  />
                  <span className="font-mono-code text-[11px] font-medium text-white/85">
                    Krystra Music
                  </span>
                </div>
                <span className="rounded-full bg-white/10 px-2.5 py-0.5 font-mono-code text-[10px] text-white/75">
                  {activeFont.name}
                </span>
              </div>

              <div
                className={`${cardMode === 'story' ? 'my-auto py-8 text-2xl sm:text-[1.7rem]' : 'my-9 text-2xl sm:text-[1.95rem]'} leading-snug text-white drop-shadow-[0_4px_18px_rgba(0,0,0,0.4)] transition-all duration-300`}
                style={{
                  fontFamily: activeFont.cssFamily,
                  fontWeight: activeFont.fontWeight,
                  fontStyle: activeFont.fontStyle ?? 'normal',
                }}
              >
                <p>After the rain,</p>
                <p className="mt-2" style={{ color: activeMood.accent }}>
                  the city sings again.
                </p>
                {cardMode === 'story' && (
                  <p className="mt-2 text-white/75">Light on your face.</p>
                )}
              </div>

              <div className="flex items-center gap-3 border-t border-white/12 pt-4">
                <img
                  src="/images/logo.png"
                  alt="After the Rain cover"
                  className="h-10 w-10 rounded-lg object-cover ring-1 ring-white/20"
                />
                <div className="min-w-0">
                  <div className="truncate text-sm font-semibold text-white">After the Rain</div>
                  <div className="truncate text-xs text-white/65">Krystra · City Lights</div>
                </div>
              </div>
            </div>
          </div>

          <p className="mt-3 text-center text-xs text-[var(--fg3)]">
            Interactive preview mirroring Krystra’s in-app Lyric Card &amp; Story exporter
          </p>
        </div>
      </div>
    </section>
  );
}

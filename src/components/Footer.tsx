import { useState } from 'react';
import { KRYSTRA_META } from '../data/krystra';

interface FooterProps {
  onNavigate: (route: 'home' | 'changelog', hash?: string) => void;
}

const WORDMARK_LETTERS = 'KRYSTRA'.split('');

export function Footer({ onNavigate }: FooterProps) {
  const [hoveredIdx, setHoveredIdx] = useState<number | null>(null);

  return (
    <footer className="relative overflow-hidden border-t border-white/10 bg-[var(--sunken)] pt-16">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-10 md:flex-row md:items-start">
          <div>
            <div className="flex items-center gap-3">
              <img
                src="/images/logo.png"
                alt="Krystra Music"
                className="h-9 w-9 rounded-xl object-cover ring-1 ring-white/15"
              />
              <div>
                <div className="font-display text-lg font-bold text-[var(--fg)]">
                  Krystra <span className="font-serif-italic font-normal text-[var(--accent)]">Music</span>
                </div>
                <div className="text-xs text-[var(--fg3)]">
                  Spatial audio, synced lyrics &amp; local music on Android
                </div>
              </div>
            </div>
            <p className="mt-4 max-w-md text-xs leading-relaxed text-[var(--fg3)]">
              Developed by{' '}
              <a
                href={KRYSTRA_META.developerUrl}
                target="_blank"
                rel="noreferrer"
                className="text-[var(--fg2)] underline decoration-white/20 underline-offset-4 hover:text-[var(--accent)]"
              >
                {KRYSTRA_META.developer}
              </a>{' '}
              · Licensed under {KRYSTRA_META.license}.
            </p>
          </div>

          <nav className="flex flex-wrap gap-x-6 gap-y-3 text-sm text-[var(--fg2)]" aria-label="Footer navigation">
            <button
              type="button"
              onClick={() => onNavigate('home', '#studio')}
              className="hover:text-[var(--accent)] cursor-pointer"
            >
              Sound Studio
            </button>
            <button
              type="button"
              onClick={() => onNavigate('home', '#download')}
              className="hover:text-[var(--accent)] cursor-pointer"
            >
              Downloads
            </button>
            <button
              type="button"
              onClick={() => onNavigate('changelog')}
              className="hover:text-[var(--accent)] cursor-pointer"
            >
              Changelog
            </button>
            <a
              href={KRYSTRA_META.siteRepoUrl}
              target="_blank"
              rel="noreferrer"
              className="hover:text-[var(--accent)]"
            >
              Website GitHub
            </a>
            <a
              href={KRYSTRA_META.issuesUrl}
              target="_blank"
              rel="noreferrer"
              className="hover:text-[var(--accent)]"
            >
              Report an Issue
            </a>
          </nav>
        </div>

        <div className="mt-10 border-t border-white/8 pt-6 text-xs text-[var(--fg3)]">
          Krystra Music is independent of Google and YouTube. Use media and connected services in
          accordance with the permissions that apply to them.
        </div>
      </div>

      {/* Oversized interactive footer display wordmark */}
      <div
        className="mt-10 flex select-none items-end justify-center overflow-hidden px-2 leading-[0.78]"
        aria-hidden="true"
        onMouseLeave={() => setHoveredIdx(null)}
      >
        {WORDMARK_LETTERS.map((letter, idx) => {
          const dist = hoveredIdx === null ? 99 : Math.abs(hoveredIdx - idx);
          const hot = dist === 0 ? 1 : dist === 1 ? 0.55 : dist === 2 ? 0.25 : 0;
          return (
            <span
              key={`${letter}-${idx}`}
              onMouseEnter={() => setHoveredIdx(idx)}
              className="font-display inline-block text-[19vw] font-bold tracking-[-0.06em] transition-all duration-300"
              style={{
                color:
                  hot > 0
                    ? `color-mix(in srgb, var(--accent) ${Math.round(hot * 75)}%, rgba(255,255,255,0.06))`
                    : 'rgba(255,255,255,0.045)',
                transform: `translateY(${hot * -10}%)`,
              }}
            >
              {letter}
            </span>
          );
        })}
      </div>
    </footer>
  );
}

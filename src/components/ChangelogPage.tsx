import { useMemo, useState } from 'react';
import { ArrowLeft, Download, Search, Tag } from 'lucide-react';
import { CHANGELOG_RELEASES, KRYSTRA_META } from '../data/krystra';

interface ChangelogPageProps {
  onBack: (hash?: string) => void;
  glassEnabled: boolean;
}

export function ChangelogPage({ onBack, glassEnabled }: ChangelogPageProps) {
  const [query, setQuery] = useState('');

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return CHANGELOG_RELEASES;
    return CHANGELOG_RELEASES.map((rel) => {
      const groups = rel.groups
        .map((g) => ({
          ...g,
          items: g.items.filter(
            (line) =>
              line.toLowerCase().includes(q) ||
              g.heading.toLowerCase().includes(q) ||
              rel.version.toLowerCase().includes(q) ||
              rel.headline.toLowerCase().includes(q) ||
              rel.tag.toLowerCase().includes(q)
          ),
        }))
        .filter((g) => g.items.length > 0);
      return { ...rel, groups };
    }).filter((rel) => rel.groups.length > 0);
  }, [query]);

  return (
    <main className="mx-auto min-h-[80vh] max-w-6xl px-4 pb-24 pt-28 sm:px-6 lg:px-8">
      <button
        type="button"
        onClick={() => onBack()}
        className="inline-flex items-center gap-2 rounded-full border border-white/12 bg-white/5 px-4 py-1.5 text-xs font-medium text-[var(--fg2)] transition-colors hover:text-[var(--fg)] cursor-pointer"
      >
        <ArrowLeft className="h-3.5 w-3.5" />
        <span>Back to Krystra Music</span>
      </button>

      <div className="mt-8 flex flex-col justify-between gap-6 border-b border-white/10 pb-8 md:flex-row md:items-end">
        <div>
          <div className="font-mono-code text-xs uppercase tracking-[0.18em] text-[var(--accent)]">
            Release Notes
          </div>
          <h1 className="font-display mt-2 text-4xl font-bold tracking-[-0.03em] text-[var(--fg)] sm:text-5xl">
            Changelog
          </h1>
          <p className="mt-2 text-sm text-[var(--fg2)]">
            Release history and previews for {KRYSTRA_META.name} on Android.
          </p>
        </div>

        <label className="relative block w-full md:w-80">
          <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[var(--fg3)]" />
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search changes (e.g. 8D, glass, APK)"
            className="w-full rounded-full border border-white/14 bg-[var(--raised)] py-2.5 pl-10 pr-4 text-sm text-[var(--fg)] placeholder:text-[var(--fg3)] focus:border-[var(--accent)] focus:outline-none"
          />
        </label>
      </div>

      <div className="mt-10 grid grid-cols-1 gap-8 lg:grid-cols-12">
        {/* Sticky version sidebar */}
        <aside className="lg:col-span-3">
          <div className="lg:sticky lg:top-24">
            <div className="mb-3 font-mono-code text-[11px] uppercase tracking-wider text-[var(--fg3)]">
              Releases
            </div>
            <div className="space-y-1">
              {CHANGELOG_RELEASES.map((rel) => (
                <a
                  key={rel.tag}
                  href={`#${rel.tag}`}
                  className="flex items-center justify-between rounded-xl border border-[var(--accent)]/30 bg-[var(--accent)]/10 px-3.5 py-2.5 text-sm font-semibold text-[var(--fg)]"
                >
                  <span className="inline-flex items-center gap-2">
                    <Tag className="h-3.5 w-3.5 text-[var(--accent)]" />
                    <span>{rel.version}</span>
                  </span>
                  {rel.isLatest && (
                    <span className="rounded-full bg-[var(--accent)] px-2 py-0.5 font-mono-code text-[10px] font-bold text-[var(--on-accent)]">
                      Latest
                    </span>
                  )}
                </a>
              ))}
            </div>
            <button
              type="button"
              onClick={() => onBack('#download')}
              className="btn-shimmer mt-5 inline-flex w-full items-center justify-center gap-2 rounded-full bg-[var(--accent)] px-4 py-2.5 text-sm font-bold text-[var(--on-accent)] cursor-pointer"
            >
              <Download className="h-4 w-4" />
              <span>Download {KRYSTRA_META.version}</span>
            </button>
          </div>
        </aside>

        {/* Release cards */}
        <div className="space-y-6 lg:col-span-9">
          {filtered.length === 0 ? (
            <div className="rounded-2xl border border-white/10 bg-[var(--raised)] p-10 text-center text-sm text-[var(--fg2)]">
              No changelog entries matched “{query}”.
            </div>
          ) : (
            filtered.map((rel) => (
              <article
                id={rel.tag}
                key={rel.tag}
                className={`rounded-[26px] p-6 sm:p-8 ${
                  glassEnabled ? 'liquid-glass' : 'solid-glass-fallback'
                }`}
              >
                <div className="flex flex-wrap items-center gap-3">
                  <span className="font-display text-2xl font-bold text-[var(--fg)]">
                    {rel.version}
                  </span>
                  <span className="rounded-full border border-[var(--accent)]/35 bg-[var(--accent)]/12 px-2.5 py-0.5 font-mono-code text-[11px] text-[var(--accent)]">
                    {rel.tag}
                  </span>
                  <span className="font-mono-code text-xs text-[var(--fg3)]">{rel.date}</span>
                </div>
                <p className="mt-2 text-base text-[var(--fg2)]">{rel.headline}</p>

                <div className="mt-7 grid grid-cols-1 gap-6 md:grid-cols-2">
                  {rel.groups.map((group) => (
                    <div
                      key={group.heading}
                      className="rounded-2xl border border-white/8 bg-black/25 p-5"
                    >
                      <h2 className="font-display text-sm font-bold uppercase tracking-wide text-[var(--accent)]">
                        {group.heading}
                      </h2>
                      <ul className="mt-3 space-y-2.5 text-sm leading-relaxed text-[var(--fg2)]">
                        {group.items.map((item) => (
                          <li key={item} className="flex gap-2.5">
                            <span
                              aria-hidden="true"
                              className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[var(--accent)]"
                            />
                            <span>{item}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  ))}
                </div>
              </article>
            ))
          )}
        </div>
      </div>
    </main>
  );
}

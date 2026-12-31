import { useEffect, useMemo, useRef, useState } from 'react';
import { ChevronLeft, ChevronRight, Expand, Search, X } from 'lucide-react';
import { GALLERY_ITEMS, KRYSTRA_META } from '../data/krystra';

const CURRENT_BUILD = 'Build 57';
const CATEGORIES = ['All', CURRENT_BUILD, ...new Set(GALLERY_ITEMS.map((item) => item.category))];

export function GallerySection() {
  const [activeCategory, setActiveCategory] = useState('All');
  const [query, setQuery] = useState('');
  const [lightboxIdx, setLightboxIdx] = useState<number | null>(null);
  const trackRef = useRef<HTMLDivElement>(null);

  const items = useMemo(() => {
    const words = query.trim().toLowerCase().split(/\s+/);
    return GALLERY_ITEMS.filter((item) => {
      if (activeCategory === CURRENT_BUILD) {
        if (!item.id.endsWith('-57')) return false;
      } else if (activeCategory !== 'All' && item.category !== activeCategory) return false;
      const text = [item.title, item.category, item.caption].join(' ').toLowerCase();
      return words.every((word) => text.includes(word));
    });
  }, [activeCategory, query]);

  const scrollTrack = (dir: -1 | 1) => {
    const el = trackRef.current;
    if (!el) return;
    el.scrollBy({ left: dir * 320, behavior: 'smooth' });
  };

  useEffect(() => {
    if (lightboxIdx === null) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setLightboxIdx(null);
      if (e.key === 'ArrowRight') setLightboxIdx((i) => (i === null ? null : (i + 1) % items.length));
      if (e.key === 'ArrowLeft')
        setLightboxIdx((i) => (i === null ? null : (i - 1 + items.length) % items.length));
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [lightboxIdx, items.length]);

  useEffect(() => {
    if (trackRef.current) trackRef.current.scrollTo({ left: 0, behavior: 'smooth' });
  }, [items]);

  return (
    <section aria-label="Screenshot gallery" id="gallery" className="relative py-24 sm:py-28">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="reveal flex flex-col justify-between gap-6 sm:flex-row sm:items-end">
          <div>
            <div className="font-mono-code text-xs uppercase tracking-[0.18em] text-[var(--accent)]">
              Screen Tour
            </div>
            <h2 className="font-display mt-3 text-3xl font-bold tracking-[-0.03em] text-[var(--fg)] sm:text-5xl">
              Explore Krystra Music.
            </h2>
            <p className="mt-3 max-w-xl text-sm leading-relaxed text-[var(--fg2)]">
              Compare Cyberpunk and Default in 26 new screenshots from build 57. Open Settings → Appearance → Interface theme to switch on Android.
            </p>
            <p className="mt-2 text-sm text-[var(--fg2)]">
              <a href={KRYSTRA_META.offlineGalleryUrl} target="_blank" rel="noreferrer"
                className="text-[var(--accent)] hover:underline">Download all {GALLERY_ITEMS.length} screenshots</a> · Private GitHub access
            </p>
          </div>

          <div className="flex items-center gap-2.5">
            <span aria-live="polite" className="mr-1 rounded-full border border-white/10 bg-white/5 px-3 py-1 font-mono-code text-xs text-[var(--fg2)]">
              {items.length} {items.length === 1 ? 'screen' : 'screens'}
            </span>
            <button
              type="button"
              onClick={() => scrollTrack(-1)}
              className="flex h-10 w-10 items-center justify-center rounded-full border border-white/14 bg-white/5 text-[var(--fg)] transition-colors hover:border-[var(--accent)]/60 hover:text-[var(--accent)] cursor-pointer"
              aria-label="Scroll screenshots left"
            >
              <ChevronLeft className="h-4 w-4" />
            </button>
            <button
              type="button"
              onClick={() => scrollTrack(1)}
              className="flex h-10 w-10 items-center justify-center rounded-full border border-white/14 bg-white/5 text-[var(--fg)] transition-colors hover:border-[var(--accent)]/60 hover:text-[var(--accent)] cursor-pointer"
              aria-label="Scroll screenshots right"
            >
              <ChevronRight className="h-4 w-4" />
            </button>
          </div>
        </div>

        <div className="mt-7 flex flex-col gap-4 xl:flex-row xl:items-center">
          <label className="relative flex shrink-0 items-center">
            <Search className="pointer-events-none absolute left-3 h-4 w-4 text-[var(--fg2)]" />
            <input
              type="search"
              aria-label="Search screenshots"
              placeholder="Search screenshots"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              className="w-full rounded-full border border-white/15 bg-white/5 py-2.5 pl-9 pr-3 text-sm text-[var(--fg)] outline-none focus:border-[var(--accent)] xl:w-56"
            />
          </label>
          <div className="flex flex-wrap gap-2" role="group" aria-label="Filter screenshots">
            {CATEGORIES.map((cat) => (
              <button
                key={cat}
                aria-pressed={activeCategory === cat}
                type="button"
                onClick={() => setActiveCategory(cat)}
                className={`shrink-0 rounded-full px-4 py-1.5 text-xs font-semibold transition-all cursor-pointer ${
                  activeCategory === cat
                    ? 'bg-[var(--accent)] text-[var(--on-accent)]'
                    : 'border border-white/10 bg-white/[0.04] text-[var(--fg2)] hover:text-[var(--fg)]'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        {items.length === 0 && (
          <p role="status" className="mt-8 text-sm text-[var(--fg2)]">
            No matching screenshots.{' '}
            <button type="button" className="text-[var(--accent)] underline" onClick={() => {
              setQuery('');
              setActiveCategory('All');
            }}>
              Clear filters
            </button>
          </p>
        )}

        {/* Horizontal snap gallery */}
        <div
          ref={trackRef}
          className="no-scrollbar mt-6 flex snap-x snap-mandatory gap-5 overflow-x-auto pb-4 pt-2"
        >
          {items.map((item, idx) => (
            <article
              key={item.id}
              className="group w-[250px] shrink-0 snap-start sm:w-[calc((100%-20px)/2)] md:w-[calc((100%-40px)/3)] lg:w-[calc((100%-60px)/4)]"
            >
              <button
                type="button"
                onClick={() => setLightboxIdx(idx)}
                className="relative block w-full overflow-hidden rounded-[28px] border border-white/12 bg-[#09060d] p-2 text-left transition-all duration-300 group-hover:-translate-y-1.5 group-hover:border-[var(--accent)]/45 group-hover:shadow-[0_24px_60px_rgba(0,0,0,0.65)] cursor-pointer"
                aria-label={`Inspect ${item.title} screenshot`}
              >
                <img
                  src={item.image}
                  alt={item.alt}
                  loading="lazy"
                  className="aspect-[6/13] w-full rounded-[21px] object-contain object-center"
                />
                <span className="absolute right-4 top-4 flex h-8 w-8 items-center justify-center rounded-full bg-black/65 text-white opacity-0 backdrop-blur-md transition-opacity group-hover:opacity-100">
                  <Expand className="h-3.5 w-3.5" />
                </span>
              </button>
              <div className="mt-3.5 px-1">
                <div className="flex items-center justify-between gap-2">
                  <h3 className="font-display text-sm font-bold text-[var(--fg)]">{item.title}</h3>
                  <span className="font-mono-code text-[10px] uppercase tracking-wider text-[var(--accent)]">
                    {item.category}
                  </span>
                </div>
                <p className="mt-1 line-clamp-2 text-xs leading-relaxed text-[var(--fg2)]">
                  {item.caption}
                </p>
              </div>
            </article>
          ))}
        </div>
      </div>

      {/* Lightbox modal */}
      {lightboxIdx !== null && items[lightboxIdx] && (
        <div
          className="fixed inset-0 z-[100] flex items-center justify-center bg-[#060409]/92 p-4 backdrop-blur-xl"
          role="dialog"
          aria-modal="true"
          aria-label={items[lightboxIdx].title}
          onClick={() => setLightboxIdx(null)}
        >
          <button
            type="button"
            onClick={() => setLightboxIdx(null)}
            className="absolute right-4 top-4 flex h-11 w-11 items-center justify-center rounded-full border border-white/15 bg-white/10 text-white hover:bg-white/20 cursor-pointer"
            aria-label="Close lightbox"
          >
            <X className="h-5 w-5" />
          </button>

          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              setLightboxIdx((lightboxIdx - 1 + items.length) % items.length);
            }}
            className="absolute left-3 top-1/2 flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full border border-white/15 bg-black/50 text-white hover:border-[var(--accent)] hover:text-[var(--accent)] sm:left-6 cursor-pointer"
            aria-label="Previous screenshot"
          >
            <ChevronLeft className="h-5 w-5" />
          </button>

          <div
            className="flex max-h-[95dvh] max-w-[min(90vw,42rem)] flex-col items-center gap-4"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="overflow-hidden rounded-[30px] border border-white/15 bg-[#09060d] p-2 shadow-2xl">
              <img
                src={items[lightboxIdx].image}
                alt={items[lightboxIdx].alt}
                className="max-h-[min(68dvh,calc(100dvh-12rem))] w-auto rounded-[22px] object-contain"
              />
            </div>
            <div className="max-w-md px-4 text-center">
              <div className="font-mono-code text-xs text-[var(--accent)]">
                {lightboxIdx + 1} / {items.length} · {items[lightboxIdx].category}
              </div>
              <h3 className="font-display mt-1 text-lg font-bold text-white">
                {items[lightboxIdx].title}
              </h3>
              <p className="mt-1 text-sm text-[var(--fg2)]">{items[lightboxIdx].caption}</p>
            </div>
          </div>

          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              setLightboxIdx((lightboxIdx + 1) % items.length);
            }}
            className="absolute right-3 top-1/2 flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full border border-white/15 bg-black/50 text-white hover:border-[var(--accent)] hover:text-[var(--accent)] sm:right-6 cursor-pointer"
            aria-label="Next screenshot"
          >
            <ChevronRight className="h-5 w-5" />
          </button>
        </div>
      )}
    </section>
  );
}

import { useMemo, useState } from 'react';
import {
  Bluetooth,
  Clock,
  Disc3,
  Download,
  Eye,
  FileCheck2,
  FolderOpen,
  Gauge,
  History,
  ListMusic,
  Music2,
  Palette,
  Radio,
  Server,
  Share2,
  Shield,
  SlidersHorizontal,
  Smartphone,
  Sparkles,
  Type,
  Volume2,
  Waves,
  Wifi,
  Zap,
} from 'lucide-react';
import { FEATURES, FeatureItem } from '../data/krystra';

type Filter = 'All' | 'New in v1.1' | FeatureItem['category'];
const FILTER_TABS: Filter[] = [
  'All',
  'New in v1.1',
  'Playback',
  'Sound & Audio',
  'Library & Offline',
  'Lyrics & Design',
];

function FeatureIcon({ name }: { name: FeatureItem['iconName'] }) {
  const cls = 'h-4.5 w-4.5';
  switch (name) {
    case 'music':
      return <Music2 className={cls} />;
    case 'wifi':
      return <Wifi className={cls} />;
    case 'sliders':
      return <SlidersHorizontal className={cls} />;
    case 'waves':
      return <Waves className={cls} />;
    case 'disc':
      return <Disc3 className={cls} />;
    case 'volume':
      return <Volume2 className={cls} />;
    case 'clock':
      return <Clock className={cls} />;
    case 'radio':
      return <Radio className={cls} />;
    case 'folder':
      return <FolderOpen className={cls} />;
    case 'list':
      return <ListMusic className={cls} />;
    case 'download':
      return <Download className={cls} />;
    case 'server':
      return <Server className={cls} />;
    case 'shield':
      return <Shield className={cls} />;
    case 'sparkles':
      return <Sparkles className={cls} />;
    case 'type':
      return <Type className={cls} />;
    case 'share':
      return <Share2 className={cls} />;
    case 'palette':
      return <Palette className={cls} />;
    case 'zap':
      return <Zap className={cls} />;
    case 'history':
      return <History className={cls} />;
    case 'bluetooth':
      return <Bluetooth className={cls} />;
    case 'fileCheck':
      return <FileCheck2 className={cls} />;
    case 'gauge':
      return <Gauge className={cls} />;
    case 'eye':
      return <Eye className={cls} />;
    case 'smartphone':
      return <Smartphone className={cls} />;
  }
}

export function FeaturesSection() {
  const [category, setCategory] = useState<Filter>('All');

  const visible = useMemo(() => {
    if (category === 'All') return FEATURES;
    if (category === 'New in v1.1') return FEATURES.filter((f) => f.newInV11);
    return FEATURES.filter((f) => f.category === category);
  }, [category]);

  const handleMove = (e: React.PointerEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    e.currentTarget.style.setProperty('--mx', `${e.clientX - rect.left}px`);
    e.currentTarget.style.setProperty('--my', `${e.clientY - rect.top}px`);
  };

  return (
    <section id="features" className="relative py-24 sm:py-28">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="reveal flex flex-col gap-6">
          <div className="max-w-2xl">
            <div className="font-mono-code text-xs uppercase tracking-[0.18em] text-[var(--accent)]">
              Capabilities
            </div>
            <h2 className="font-display mt-3 text-3xl font-bold tracking-[-0.03em] text-[var(--fg)] sm:text-5xl">
              Focused build.{' '}
              <span className="font-serif-italic font-normal text-[var(--accent)]">
                Deep control.
              </span>
            </h2>
            <p className="mt-4 text-base text-[var(--fg2)]">
              Explore lock screen playback, smart buffering, Library search and JamesDSP, or browse by category.
            </p>
          </div>

          <div className="no-scrollbar flex flex-nowrap gap-2 overflow-x-auto pb-1">
            {FILTER_TABS.map((tab) => (
              <button
                key={tab}
                aria-pressed={category === tab}
                type="button"
                onClick={() => setCategory(tab)}
                className={`shrink-0 rounded-full px-4 py-1.5 text-xs font-semibold transition-all cursor-pointer ${
                  category === tab
                    ? 'bg-[var(--accent)] text-[var(--on-accent)]'
                    : 'border border-white/10 bg-white/[0.04] text-[var(--fg2)] hover:text-[var(--fg)]'
                }`}
              >
                {tab}
              </button>
            ))}
          </div>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-3.5 sm:grid-cols-2 lg:grid-cols-3">
          {visible.map((item) => (
            <div
              key={item.title}
              onPointerMove={handleMove}
              className="spotlight-card group rounded-2xl p-5"
            >
              <div className="relative z-10 flex items-start justify-between gap-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-[var(--accent)]/25 bg-[var(--accent)]/12 text-[var(--accent)] transition-transform duration-300 group-hover:-rotate-6 group-hover:scale-105">
                  <FeatureIcon name={item.iconName} />
                </div>
                <span className="font-mono-code text-[10px] uppercase tracking-wider text-[var(--fg3)]">
                  {item.newInV11 ? <span className="text-[var(--accent)]">New in v1.1</span> : item.category}
                </span>
              </div>
              <h3 className="font-display relative z-10 mt-4 text-base font-bold text-[var(--fg)]">
                {item.title}
              </h3>
              <p className="relative z-10 mt-1.5 text-sm leading-relaxed text-[var(--fg2)]">
                {item.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

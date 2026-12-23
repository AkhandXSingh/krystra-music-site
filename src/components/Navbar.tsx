import { useEffect, useState } from 'react';
import { Download, Github, Menu, X } from 'lucide-react';
import { KRYSTRA_META } from '../data/krystra';

interface NavbarProps {
  route: 'home' | 'changelog';
  onNavigate: (route: 'home' | 'changelog', hash?: string) => void;
  glassEnabled: boolean;
}

const NAV_LINKS = [
  { label: 'Sound Studio', hash: '#studio' },
  { label: 'Features', hash: '#features' },
  { label: 'Gallery', hash: '#gallery' },
  { label: 'Customize', hash: '#customize' },
  { label: 'FAQ', hash: '#faq' },
];

export function Navbar({ route, onNavigate, glassEnabled }: NavbarProps) {
  const [stuck, setStuck] = useState(false);
  const [progress, setProgress] = useState(0);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      const y = window.scrollY;
      setStuck(y > 24);
      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      setProgress(docHeight > 0 ? Math.min(100, Math.max(0, (y / docHeight) * 100)) : 0);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const handleLink = (hash: string) => {
    setMenuOpen(false);
    onNavigate('home', hash);
  };

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        stuck
          ? glassEnabled
            ? 'bg-[#0c0811]/78 backdrop-blur-xl backdrop-saturate-150 border-b border-white/10 shadow-[0_8px_32px_rgba(0,0,0,0.45)]'
            : 'bg-[#0c0811] border-b border-white/10'
          : 'bg-transparent border-b border-transparent'
      }`}
    >
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-4 sm:px-6 lg:px-8">
        {/* Brand */}
        <button
          type="button"
          onClick={() => {
            setMenuOpen(false);
            onNavigate('home');
          }}
          className="flex shrink-0 items-center gap-2.5 whitespace-nowrap text-left group cursor-pointer"
          aria-label="Krystra Music Home"
        >
          <img
            src="/images/logo.png"
            alt="Krystra Music icon"
            className="h-8 w-8 shrink-0 rounded-lg object-cover ring-1 ring-white/15 shadow-[0_0_20px_color-mix(in_srgb,var(--accent)_35%,transparent)] transition-transform duration-300 group-hover:scale-105"
          />
          <span className="font-display text-base font-bold tracking-tight text-[var(--fg)] sm:text-lg">
            Krystra <span className="font-serif-italic font-normal text-[var(--accent)]">Music</span>
          </span>
        </button>

        {/* Desktop links */}
        <nav className="hidden items-center gap-1 lg:flex" aria-label="Primary navigation">
          {NAV_LINKS.map((link) => (
            <button
              key={link.hash}
              type="button"
              onClick={() => handleLink(link.hash)}
              className="whitespace-nowrap shrink-0 rounded-full px-3.5 py-1.5 text-sm font-medium text-[var(--fg2)] transition-colors hover:bg-white/6 hover:text-[var(--fg)] cursor-pointer"
            >
              {link.label}
            </button>
          ))}
          <button
            type="button"
            onClick={() => {
              setMenuOpen(false);
              onNavigate('changelog');
            }}
            className={`whitespace-nowrap shrink-0 rounded-full px-3.5 py-1.5 text-sm font-medium transition-colors cursor-pointer ${
              route === 'changelog'
                ? 'bg-[var(--accent)]/15 text-[var(--accent)]'
                : 'text-[var(--fg2)] hover:bg-white/6 hover:text-[var(--fg)]'
            }`}
          >
            Changelog
          </button>
        </nav>

        {/* Actions */}
        <div className="flex shrink-0 items-center gap-2">
          <a
            href={KRYSTRA_META.siteRepoUrl}
            target="_blank"
            rel="noreferrer"
            className="hidden shrink-0 items-center gap-1.5 whitespace-nowrap rounded-full border border-white/12 bg-white/5 px-3 py-1.5 font-mono-code text-xs text-[var(--fg2)] transition-colors hover:border-white/25 hover:text-[var(--fg)] sm:inline-flex"
            title="Website source on GitHub"
          >
            <Github className="h-3.5 w-3.5 shrink-0" />
            <span>Source</span>
          </a>
          <button
            type="button"
            onClick={() => handleLink('#download')}
            className="btn-shimmer inline-flex shrink-0 items-center gap-1.5 whitespace-nowrap rounded-full bg-[var(--accent)] px-4 py-1.5 text-sm font-semibold text-[var(--on-accent)] shadow-[0_0_24px_color-mix(in_srgb,var(--accent)_40%,transparent)] transition-transform hover:scale-[1.03] active:scale-[0.98] cursor-pointer"
          >
            <Download className="h-3.5 w-3.5 shrink-0" />
            <span>Get APK</span>
          </button>
          <button
            type="button"
            onClick={() => setMenuOpen((prev) => !prev)}
            className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-white/12 bg-white/5 text-[var(--fg)] lg:hidden cursor-pointer"
            aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={menuOpen}
          >
            {menuOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          </button>
        </div>
      </div>

      {/* Scroll reading progress bar */}
      <div
        className="h-[2px] w-full origin-left bg-transparent"
        aria-hidden="true"
      >
        <div
          className="h-full bg-gradient-to-r from-[var(--accent-hot)] via-[var(--accent)] to-[var(--accent-soft)] shadow-[0_0_10px_var(--accent)] transition-[width] duration-75"
          style={{ width: `${progress}%` }}
        />
      </div>

      {/* Mobile drawer */}
      {menuOpen && (
        <div className="border-b border-white/10 bg-[#0e0914]/96 px-4 pb-5 pt-3 backdrop-blur-xl lg:hidden">
          <div className="flex flex-col gap-1">
            {NAV_LINKS.map((link) => (
              <button
                key={link.hash}
                type="button"
                onClick={() => handleLink(link.hash)}
                className="rounded-xl px-3.5 py-2.5 text-left text-sm font-medium text-[var(--fg)] hover:bg-white/6 cursor-pointer"
              >
                {link.label}
              </button>
            ))}
            <button
              type="button"
              onClick={() => {
                setMenuOpen(false);
                onNavigate('changelog');
              }}
              className="rounded-xl px-3.5 py-2.5 text-left text-sm font-medium text-[var(--fg)] hover:bg-white/6 cursor-pointer"
            >
              Changelog ({KRYSTRA_META.version})
            </button>
            <a
              href={KRYSTRA_META.siteRepoUrl}
              target="_blank"
              rel="noreferrer"
              className="mt-1 inline-flex items-center gap-2 rounded-xl px-3.5 py-2.5 text-sm font-medium text-[var(--fg2)] hover:bg-white/6 hover:text-[var(--fg)]"
            >
              <Github className="h-4 w-4" />
              <span>GitHub Source</span>
            </a>
          </div>
        </div>
      )}
    </header>
  );
}

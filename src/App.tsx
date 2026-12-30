import { useEffect, useState } from 'react';
import { Sparkles } from 'lucide-react';
import { ACCENT_MOODS, MARQUEE_ITEMS } from './data/krystra';
import { audioEngine } from './lib/audioEngine';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { SoundStudio } from './components/SoundStudio';
import { FeaturesSection } from './components/FeaturesSection';
import { GallerySection } from './components/GallerySection';
import { CustomizeLab } from './components/CustomizeLab';
import { DownloadHub } from './components/DownloadHub';
import { FaqSection } from './components/FaqSection';
import { ChangelogPage } from './components/ChangelogPage';
import { Footer } from './components/Footer';

export function App() {
  const [route, setRoute] = useState<'home' | 'changelog'>(() =>
    window.location.pathname === '/changelog' ? 'changelog' : 'home'
  );
  const [moodId, setMoodId] = useState(ACCENT_MOODS[0].id);
  const [glassEnabled, setGlassEnabled] = useState<boolean>(true);
  const [audioPlaying, setAudioPlaying] = useState<boolean>(false);
  const [selectedBuildId, setSelectedBuildId] = useState<
    'universal' | 'arm64' | 'armv7' | 'x86_64'
  >('universal');

  const activeMood = ACCENT_MOODS.find((m) => m.id === moodId) ?? ACCENT_MOODS[0];

  // React can mount the gallery after the browser's initial fragment lookup.
  useEffect(() => {
    if (window.location.hash !== '#gallery') return;
    const gallery = document.getElementById('gallery');
    if (!gallery) return;
    gallery.scrollIntoView({ behavior: 'instant' });
    void document.fonts.ready.then(() => {
      // Font swaps resize the sections above. Leave readers who scrolled away alone.
      if (gallery.isConnected && window.location.hash === '#gallery' &&
          Math.abs(gallery.getBoundingClientRect().top) < window.innerHeight / 2) {
        gallery.scrollIntoView({ behavior: 'instant' });
      }
    });
  }, []);

  // Apply live accent CSS variables
  useEffect(() => {
    document.documentElement.style.setProperty('--accent', activeMood.accent);
    document.documentElement.style.setProperty('--accent-hot', activeMood.hot);
  }, [activeMood]);

  // Listen to browser back/forward for /changelog
  useEffect(() => {
    const onPop = () => {
      setRoute(window.location.pathname === '/changelog' ? 'changelog' : 'home');
    };
    window.addEventListener('popstate', onPop);
    return () => window.removeEventListener('popstate', onPop);
  }, []);

  // Scroll-reveal observer
  useEffect(() => {
    const els = Array.from(document.querySelectorAll('.reveal'));
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('in-view');
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: '0px 0px -30px 0px' }
    );
    els.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, [route]);

  // Stop audio on unmount
  useEffect(() => {
    return () => {
      audioEngine.stop();
    };
  }, []);

  const handleToggleAudio = async () => {
    if (audioPlaying) {
      audioEngine.stop();
      setAudioPlaying(false);
    } else {
      await audioEngine.start();
      setAudioPlaying(true);
    }
  };

  const scrollToHash = (hash: string) => {
    const id = hash.replace(/^#/, '');
    const target = document.getElementById(id);
    if (target) {
      target.scrollIntoView({ block: 'start' });
    }
  };

  const handleNavigate = (nextRoute: 'home' | 'changelog', hash?: string) => {
    const nextPath = nextRoute === 'changelog' ? '/changelog' : '/';
    if (window.location.pathname !== nextPath) {
      window.history.pushState({}, '', nextPath);
    }
    setRoute(nextRoute);
    if (hash) {
      window.setTimeout(() => scrollToHash(hash), 80);
    } else {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  return (
    <div className="min-h-screen">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[120] focus:rounded-full focus:bg-[var(--accent)] focus:px-4 focus:py-2 focus:text-sm focus:font-bold focus:text-[var(--on-accent)]"
      >
        Skip to content
      </a>

      <Navbar route={route} onNavigate={handleNavigate} glassEnabled={glassEnabled} />

      <div id="main-content">
        {route === 'changelog' ? (
          <ChangelogPage onBack={(hash) => handleNavigate('home', hash)} glassEnabled={glassEnabled} />
        ) : (
          <main>
            <Hero
              accentHex={activeMood.accent}
              hotHex={activeMood.hot}
              glassEnabled={glassEnabled}
              audioPlaying={audioPlaying}
              onToggleAudio={handleToggleAudio}
              onScrollTo={scrollToHash}
              onSelectBuild={setSelectedBuildId}
            />

            {/* Infinite Feature Marquee */}
            <div
              className="marquee-wrap relative overflow-hidden border-y border-white/8 bg-[var(--sunken)]/90 py-4"
              style={{
                maskImage: 'linear-gradient(to right, transparent, black 8%, black 92%, transparent)',
                WebkitMaskImage:
                  'linear-gradient(to right, transparent, black 8%, black 92%, transparent)',
              }}
              aria-hidden="true"
            >
              <div className="marquee-track items-center gap-8">
                {[...MARQUEE_ITEMS, ...MARQUEE_ITEMS].map((item, idx) => (
                  <span
                    key={`${item}-${idx}`}
                    className="inline-flex items-center gap-8 font-mono-code text-xs uppercase tracking-[0.16em] text-[var(--fg2)]"
                  >
                    <span>{item}</span>
                    <Sparkles className="h-3 w-3 text-[var(--accent)] opacity-80" />
                  </span>
                ))}
              </div>
            </div>

            {/* Interactive Sound Studio (8D Radar + 7-Band EQ) */}
            <SoundStudio
              glassEnabled={glassEnabled}
              audioPlaying={audioPlaying}
              onToggleAudio={handleToggleAudio}
              accentHex={activeMood.accent}
              hotHex={activeMood.hot}
            />

            {/* Signature Statement Band */}
            <section className="relative border-y border-white/8 bg-[var(--sunken)]/80 py-20 sm:py-24">
              <div className="mx-auto max-w-4xl px-4 text-center sm:px-6 lg:px-8">
                <p className="reveal font-display text-2xl font-semibold leading-[1.28] tracking-[-0.025em] text-[var(--fg)] sm:text-4xl lg:text-[2.6rem]">
                  No ad banners. No forced accounts.{' '}
                  <span className="font-serif-italic font-normal text-[var(--accent)]">
                    Local files open instantly,
                  </span>{' '}
                  8D Audio wraps your headphones, and every APK update is verified before Android
                  touches it.
                </p>
              </div>
            </section>

            {/* Feature filters */}
            <FeaturesSection />

            {/* Interactive Appearance & Offline Font Lab */}
            <CustomizeLab
              moodId={moodId}
              onSelectMood={setMoodId}
              glassEnabled={glassEnabled}
              onToggleGlass={() => setGlassEnabled((v) => !v)}
            />

            {/* Filterable Android Screenshot Carousel + Lightbox */}
            <GallerySection />

            {/* Smart APK Picker + SHA-256 Verifier */}
            <DownloadHub
              selectedBuildId={selectedBuildId}
              onSelectBuild={setSelectedBuildId}
              glassEnabled={glassEnabled}
            />

            {/* FAQ */}
            <FaqSection />
          </main>
        )}
      </div>

      <Footer onNavigate={handleNavigate} />
    </div>
  );
}

export default App;

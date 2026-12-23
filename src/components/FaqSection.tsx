import { Plus } from 'lucide-react';
import { FAQ_ITEMS } from '../data/krystra';

export function FaqSection() {
  return (
    <section id="faq" className="relative py-24 sm:py-28">
      <div className="mx-auto grid max-w-6xl grid-cols-1 gap-10 px-4 sm:px-6 lg:grid-cols-12 lg:px-8">
        <div className="reveal lg:col-span-4">
          <div className="lg:sticky lg:top-24">
            <div className="font-mono-code text-xs uppercase tracking-[0.18em] text-[var(--accent)]">
              Questions
            </div>
            <h2 className="font-display mt-3 text-3xl font-bold tracking-[-0.03em] text-[var(--fg)] sm:text-4xl">
              Good to know before installing.
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-[var(--fg2)]">
              Everything about APK architecture picks, private beta access, audio effects, and
              update verification.
            </p>
          </div>
        </div>

        <div className="reveal space-y-3 lg:col-span-8">
          {FAQ_ITEMS.map((item, i) => (
            <details
              key={item.q}
              open={i === 0}
              className="group rounded-2xl border border-white/10 bg-[var(--raised)] transition-colors open:border-[var(--accent)]/35"
            >
              <summary className="flex cursor-pointer list-none items-center justify-between gap-4 px-5 py-4 text-left font-display text-base font-semibold text-[var(--fg)] sm:px-6">
                <span>{item.q}</span>
                <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full border border-white/12 bg-white/5 text-[var(--accent)] transition-transform duration-300 group-open:rotate-45">
                  <Plus className="h-4 w-4" />
                </span>
              </summary>
              <div className="px-5 pb-5 text-sm leading-relaxed text-[var(--fg2)] sm:px-6">
                {item.a}
              </div>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}

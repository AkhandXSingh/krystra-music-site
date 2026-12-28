import { useState } from 'react';
import {
  Check,
  Copy,
  Download,
  ExternalLink,
  KeyRound,
  Lock,
  ShieldCheck,
  Terminal,
} from 'lucide-react';
import { APK_BUILDS, KRYSTRA_META } from '../data/krystra';

interface DownloadHubProps {
  selectedBuildId: 'universal' | 'arm64' | 'armv7' | 'x86_64';
  onSelectBuild: (id: 'universal' | 'arm64' | 'armv7' | 'x86_64') => void;
  glassEnabled: boolean;
}

export function DownloadHub({ selectedBuildId, onSelectBuild, glassEnabled }: DownloadHubProps) {
  const [shellTab, setShellTab] = useState<'unix' | 'ps'>('unix');
  const [copiedField, setCopiedField] = useState<string | null>(null);

  const selected = APK_BUILDS.find((b) => b.id === selectedBuildId) ?? APK_BUILDS[0];
  const verifyCommand =
    shellTab === 'unix'
      ? `echo "${selected.sha256}  ${selected.fileName}" | sha256sum -c`
      : `(Get-FileHash "${selected.fileName}" -Algorithm SHA256).Hash.ToLower() -eq "${selected.sha256}"`;

  const copyText = async (key: string, text: string) => {
    try {
      await navigator.clipboard.writeText(text);
      setCopiedField(key);
      window.setTimeout(() => setCopiedField((prev) => (prev === key ? null : prev)), 2000);
    } catch {
      // Clipboard blocked in restricted contexts
    }
  };

  return (
    <section
      id="download"
      className="relative border-t border-white/8 bg-gradient-to-b from-[var(--sunken)]/70 via-[var(--bg)] to-[var(--bg)] py-24 sm:py-28"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="reveal mx-auto max-w-2xl text-center">
          <div className="inline-flex items-center gap-2 rounded-full border border-[var(--accent)]/25 bg-[var(--accent)]/10 px-3 py-1 font-mono-code text-[11px] uppercase tracking-wider text-[var(--accent)]">
            <Download className="h-3.5 w-3.5" />
            <span>{KRYSTRA_META.version} · {KRYSTRA_META.releaseDate}</span>
          </div>
          <h2 className="font-display mt-4 text-3xl font-bold tracking-[-0.03em] text-[var(--fg)] sm:text-5xl">
            Pick your build.{' '}
            <span className="font-serif-italic font-normal text-[var(--accent)]">Verify every byte.</span>
          </h2>
          <p className="mt-4 text-base text-[var(--fg2)]">
            Install one signed APK on {KRYSTRA_META.minAndroid}. If you are unsure which chip your
            phone uses, start with <strong className="text-[var(--fg)]">Universal</strong>.
          </p>
        </div>

        <aside aria-labelledby="upgrade-title" className="mx-auto mt-8 max-w-3xl rounded-2xl border border-[var(--accent)]/30 bg-[var(--accent)]/8 p-5">
          <h3 id="upgrade-title" className="font-display font-bold text-[var(--fg)]">
            Already on v1.1? Install the refresh manually.
          </h3>
          <p className="mt-2 text-sm leading-relaxed text-[var(--fg2)]">
            Download one APK below and open it over your installed copy. Keep Krystra Music installed.
            The version code stays at 51, so the updater won’t offer this build.
          </p>
          <h3 className="font-display mt-4 font-bold text-[var(--fg)]">
            Moving from v1.0? Back up before uninstalling.
          </h3>
          <p className="mt-2 text-sm leading-relaxed text-[var(--fg2)]">
            Android requires a fresh install because v1.1 uses a new signing key.
            In v1.0, open <strong className="text-[var(--fg)]">Settings → Backup and Restore → Export data</strong>.
            Save and verify the file outside the app. Keep separate copies of your downloads.
            Then uninstall v1.0, install v1.1 and use <strong className="text-[var(--fg)]">Import data</strong> to
            restore settings and listening history. Sign in again to reconnect your accounts.
          </p>
        </aside>

        {/* 4 architecture selector cards */}
        <div className="reveal mt-8 grid grid-cols-1 gap-3.5 sm:grid-cols-2 lg:grid-cols-4">
          {APK_BUILDS.map((build) => {
            const active = build.id === selected.id;
            return (
              <button
                key={build.id}
                type="button"
                onClick={() => onSelectBuild(build.id)}
                className={`relative rounded-2xl p-5 text-left transition-all cursor-pointer ${
                  active
                    ? 'orb-border bg-[var(--raised-2)] shadow-[0_18px_48px_color-mix(in_srgb,var(--accent)_18%,transparent)]'
                    : 'border border-white/10 bg-[var(--raised)] hover:border-white/25'
                }`}
              >
                <div className="flex items-start justify-between gap-2">
                  <span className="font-display text-lg font-bold text-[var(--fg)]">
                    {build.label}
                  </span>
                  {build.recommended && (
                    <span className="rounded-full bg-[var(--accent)]/18 px-2.5 py-0.5 font-mono-code text-[10px] font-semibold uppercase tracking-wide text-[var(--accent)]">
                      Best pick
                    </span>
                  )}
                </div>
                <div className="mt-1 flex items-center gap-2 font-mono-code text-xs text-[var(--fg3)]">
                  <span>{build.arch}</span>
                  <span>·</span>
                  <span className="text-[var(--fg)]">{build.size}</span>
                </div>
                <p className="mt-3 text-xs leading-relaxed text-[var(--fg2)]">{build.bestFor}</p>
              </button>
            );
          })}
        </div>

        {/* Selected APK action & SHA-256 verification card */}
        <div
          className={`reveal mt-6 rounded-[26px] p-6 sm:p-8 ${
            glassEnabled ? 'liquid-glass' : 'solid-glass-fallback'
          }`}
        >
          <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-center">
            <div className="min-w-0">
              <div className="flex items-center gap-2 font-mono-code text-xs text-[var(--accent)]">
                <ShieldCheck className="h-4 w-4 shrink-0" />
                <span>Selected package · Signed Android APK</span>
              </div>
              <h3 className="font-display mt-2 break-words text-xl font-bold text-[var(--fg)] sm:text-2xl">
                {selected.fileName}
              </h3>
              <p className="mt-1 text-sm text-[var(--fg2)]">
                {selected.arch} · {selected.size} · Requires {KRYSTRA_META.minAndroid}
              </p>
            </div>

            <div className="flex shrink-0 flex-wrap gap-3">
              <a
                href={selected.downloadUrl}
                target="_blank"
                rel="noreferrer"
                className="btn-shimmer inline-flex items-center gap-2 rounded-full bg-[var(--accent)] px-6 py-3 text-sm font-bold text-[var(--on-accent)] shadow-[0_10px_30px_color-mix(in_srgb,var(--accent)_38%,transparent)] transition-transform hover:scale-[1.03]"
              >
                <Download className="h-4 w-4" />
                <span>Download {selected.label}</span>
              </a>
              <a
                href={KRYSTRA_META.releaseUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 rounded-full border border-white/14 bg-white/5 px-5 py-3 text-sm font-semibold text-[var(--fg)] hover:border-white/30"
              >
                <span>Release notes</span>
                <ExternalLink className="h-3.5 w-3.5" />
              </a>
            </div>
          </div>

          {/* SHA-256 Digest row */}
          <div className="mt-6 grid grid-cols-1 gap-4 border-t border-white/10 pt-6 lg:grid-cols-12">
            <div className="lg:col-span-5">
              <div className="mb-2 flex items-center justify-between text-xs font-mono-code text-[var(--fg3)]">
                <a href={KRYSTRA_META.checksumsUrl} target="_blank" rel="noreferrer"
                  className="text-[var(--accent)] hover:underline">SHA-256 CHECKSUMS</a>
                <button
                  type="button"
                  onClick={() => copyText('hash', selected.sha256)}
                  className="inline-flex items-center gap-1 text-[var(--accent)] hover:underline cursor-pointer"
                >
                  {copiedField === 'hash' ? (
                    <>
                      <Check className="h-3.5 w-3.5" />
                      <span>Copied</span>
                    </>
                  ) : (
                    <>
                      <Copy className="h-3.5 w-3.5" />
                      <span>Copy digest</span>
                    </>
                  )}
                </button>
              </div>
              <div className="break-all rounded-xl border border-white/10 bg-[#07040b] px-3.5 py-2.5 font-mono-code text-[11px] leading-relaxed text-[var(--fg2)]">
                {selected.sha256}
              </div>
            </div>

            <div className="lg:col-span-7">
              <div className="mb-2 flex items-center justify-between gap-2 text-xs font-mono-code text-[var(--fg3)]">
                <span className="inline-flex items-center gap-1.5">
                  <Terminal className="h-3.5 w-3.5" />
                  <span>VERIFY LOCALLY</span>
                </span>
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => setShellTab('unix')}
                    className={`rounded-md px-2 py-0.5 cursor-pointer ${
                      shellTab === 'unix'
                        ? 'bg-[var(--accent)]/20 text-[var(--accent)]'
                        : 'text-[var(--fg3)] hover:text-[var(--fg)]'
                    }`}
                  >
                    Linux/macOS
                  </button>
                  <button
                    type="button"
                    onClick={() => setShellTab('ps')}
                    className={`rounded-md px-2 py-0.5 cursor-pointer ${
                      shellTab === 'ps'
                        ? 'bg-[var(--accent)]/20 text-[var(--accent)]'
                        : 'text-[var(--fg3)] hover:text-[var(--fg)]'
                    }`}
                  >
                    PowerShell
                  </button>
                  <button
                    type="button"
                    onClick={() => copyText('cmd', verifyCommand)}
                    className="ml-1 inline-flex items-center gap-1 text-[var(--accent)] hover:underline cursor-pointer"
                  >
                    {copiedField === 'cmd' ? (
                      <>
                        <Check className="h-3.5 w-3.5" />
                        <span>Copied</span>
                      </>
                    ) : (
                      <>
                        <Copy className="h-3.5 w-3.5" />
                        <span>Copy</span>
                      </>
                    )}
                  </button>
                </div>
              </div>
              <pre className="overflow-x-auto rounded-xl border border-white/10 bg-[#07040b] px-3.5 py-2.5 font-mono-code text-[11px] leading-relaxed text-[var(--fg)]">
                <code>{verifyCommand}</code>
              </pre>
            </div>
          </div>
        </div>

        {/* Private Beta Access & Privacy notes */}
        <div className="reveal mt-6 grid grid-cols-1 gap-4 md:grid-cols-2">
          <div className="flex items-start gap-4 rounded-2xl border border-white/10 bg-[var(--raised)] p-5">
            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[var(--accent)]/12 text-[var(--accent)]">
              <KeyRound className="h-4.5 w-4.5" />
            </div>
            <div>
              <h3 className="font-display text-sm font-bold text-[var(--fg)]">
                Private Beta Downloads
              </h3>
              <p className="mt-1 text-xs leading-relaxed text-[var(--fg2)]">
                The <code className="font-mono-code text-[var(--fg)]">{KRYSTRA_META.tag}</code>{' '}
                APKs live in a private GitHub repository. Sign in to GitHub with access to download,
                or add a read-only fine-grained token in{' '}
                <strong className="text-[var(--fg)]">Settings → Update</strong> for verified in-app
                checks.
              </p>
            </div>
          </div>

          <div className="flex items-start gap-4 rounded-2xl border border-[var(--accent)]/20 bg-gradient-to-br from-[var(--accent)]/8 to-[var(--raised)] p-5">
            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[var(--accent)]/16 text-[var(--accent)]">
              <Lock className="h-4.5 w-4.5" />
            </div>
            <div>
              <h3 className="font-display text-sm font-bold text-[var(--fg)]">
                Private by Construction
              </h3>
              <p className="mt-1 text-xs leading-relaxed text-[var(--fg2)]">
                No ads, no analytics SDKs, no scheduled cloud sync. Your GitHub update token stays
                in encrypted device storage, and local music plays offline with zero sign-in.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

import { useEffect, useRef, useState } from 'react';
import { Headphones, Play, RotateCcw, Sliders, Square, Waves } from 'lucide-react';
import { EQ_BANDS, EQ_PRESETS } from '../data/krystra';
import { audioEngine, ReverbRoom } from '../lib/audioEngine';

interface SoundStudioProps {
  glassEnabled: boolean;
  audioPlaying: boolean;
  onToggleAudio: () => void;
  accentHex: string;
  hotHex: string;
}

const EIGHTD_PRESETS = [
  { id: 'chill', label: 'Chill', speed: 0.08, depth: 55, reverb: 32 },
  { id: 'balanced', label: 'Balanced', speed: 0.15, depth: 85, reverb: 40 },
  { id: 'extreme', label: 'Extreme', speed: 0.28, depth: 100, reverb: 58 },
] as const;

const ROOM_OPTIONS: { id: ReverbRoom; label: string }[] = [
  { id: 'small', label: 'Studio' },
  { id: 'medium', label: 'Medium Room' },
  { id: 'concert', label: 'Concert Hall' },
];

export function SoundStudio({
  glassEnabled,
  audioPlaying,
  onToggleAudio,
  accentHex,
  hotHex,
}: SoundStudioProps) {
  const [tab, setTab] = useState<'8d' | 'eq'>('8d');
  const [eightDEnabled, setEightDEnabled] = useState(true);
  const [rotationSpeed, setRotationSpeed] = useState(0.15);
  const [spatialDepth, setSpatialDepth] = useState(85);
  const [reverbMix, setReverbMix] = useState(40);
  const [reverbRoom, setReverbRoom] = useState<ReverbRoom>('medium');
  const [activeEightDPreset, setActiveEightDPreset] = useState<string>('balanced');
  const [eqBands, setEqBands] = useState<number[]>(EQ_PRESETS.Electronic);
  const [activeEqPreset, setActiveEqPreset] = useState<string>('Electronic');
  const [balance, setBalance] = useState(0);
  const [angle, setAngle] = useState(0.35);
  const [dragging, setDragging] = useState(false);
  const [bins, setBins] = useState<number[]>([0, 0, 0, 0, 0, 0, 0]);
  const radarRef = useRef<SVGSVGElement>(null);

  // Sync studio params to Web Audio engine
  useEffect(() => {
    audioEngine.updateParams({
      eightDEnabled,
      rotationSpeed,
      spatialDepth,
      reverbMix,
      reverbRoom,
      eqBands,
      balance,
    });
  }, [eightDEnabled, rotationSpeed, spatialDepth, reverbMix, reverbRoom, eqBands, balance]);

  // Animate orbital node + live analyser bins
  useEffect(() => {
    let rafId = 0;
    let last = performance.now();

    const tick = (now: number) => {
      const dt = Math.min((now - last) / 1000, 0.1);
      last = now;

      if (eightDEnabled && !dragging) {
        setAngle((prev) => {
          const next = (prev + dt * rotationSpeed * Math.PI * 2) % (Math.PI * 2);
          audioEngine.setAngle(next);
          return next;
        });
      } else {
        audioEngine.setAngle(angle);
      }

      if (audioPlaying) {
        setBins(audioEngine.getFrequencyBins());
      } else {
        setBins([0, 0, 0, 0, 0, 0, 0]);
      }

      rafId = requestAnimationFrame(tick);
    };

    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
  }, [eightDEnabled, dragging, rotationSpeed, audioPlaying, angle]);

  const updateAngleFromPointer = (clientX: number, clientY: number) => {
    const svg = radarRef.current;
    if (!svg) return;
    const rect = svg.getBoundingClientRect();
    const dx = clientX - (rect.left + rect.width / 2);
    const dy = clientY - (rect.top + rect.height / 2);
    const nextAngle = Math.atan2(dy, dx);
    setAngle(nextAngle);
    audioEngine.setAngle(nextAngle);
  };

  // Radar math
  const radius = (spatialDepth / 100) * 98;
  const nodeX = 140 + Math.cos(angle) * radius;
  const nodeY = 140 + Math.sin(angle) * radius;
  const panPct = Math.round(Math.cos(angle) * spatialDepth);
  const panLabel = !eightDEnabled
    ? 'Center'
    : Math.abs(panPct) < 8
      ? 'Center'
      : panPct < 0
        ? `Left ${Math.abs(panPct)}%`
        : `Right ${panPct}%`;

  // Smooth SVG bezier path for 7-band EQ response curve
  const buildCurvePath = () => {
    const width = 560;
    const height = 160;
    const padX = 32;
    const step = (width - padX * 2) / (EQ_BANDS.length - 1);
    const pts = eqBands.map((db, i) => ({
      x: padX + i * step,
      y: height / 2 - (db / 10) * (height * 0.36),
    }));
    let d = `M ${pts[0].x} ${pts[0].y}`;
    for (let i = 0; i < pts.length - 1; i++) {
      const cpx = (pts[i].x + pts[i + 1].x) / 2;
      d += ` C ${cpx} ${pts[i].y}, ${cpx} ${pts[i + 1].y}, ${pts[i + 1].x} ${pts[i + 1].y}`;
    }
    return {
      line: d,
      area: `${d} L ${pts[pts.length - 1].x} ${height} L ${pts[0].x} ${height} Z`,
      pts,
    };
  };

  const curve = buildCurvePath();

  const applyEightDPreset = (p: (typeof EIGHTD_PRESETS)[number]) => {
    setActiveEightDPreset(p.id);
    setRotationSpeed(p.speed);
    setSpatialDepth(p.depth);
    setReverbMix(p.reverb);
    setEightDEnabled(true);
  };

  return (
    <section id="studio" className="relative py-24 sm:py-28">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        {/* Section header */}
        <div className="reveal flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div className="max-w-2xl">
            <div className="inline-flex items-center gap-2 rounded-full border border-[var(--accent)]/25 bg-[var(--accent)]/10 px-3 py-1 font-mono-code text-[11px] uppercase tracking-wider text-[var(--accent)]">
              <Headphones className="h-3.5 w-3.5" />
              <span>Interactive Sound Studio</span>
            </div>
            <h2 className="font-display mt-4 text-3xl font-bold tracking-[-0.03em] text-[var(--fg)] sm:text-5xl">
              Don’t just read the spec.{' '}
              <span className="font-serif-italic font-normal text-[var(--accent)]">Hear it.</span>
            </h2>
            <p className="mt-4 text-base text-[var(--fg2)] sm:text-lg">
              Put on headphones and test Krystra Music’s two signature audio engines right in your
              browser — powered by real Web Audio synthesis, zero external audio files.
            </p>
          </div>

          <button
            type="button"
            onClick={onToggleAudio}
            className={`btn-shimmer inline-flex shrink-0 items-center justify-center gap-2.5 rounded-full px-6 py-3.5 text-sm font-bold transition-transform hover:scale-[1.03] active:scale-[0.98] cursor-pointer ${
              audioPlaying
                ? 'border border-[var(--accent)]/50 bg-[var(--accent)]/15 text-[var(--accent)]'
                : 'bg-[var(--accent)] text-[var(--on-accent)] shadow-[0_10px_30px_color-mix(in_srgb,var(--accent)_35%,transparent)]'
            }`}
          >
            {audioPlaying ? (
              <>
                <Square className="h-4 w-4 fill-current" />
                <span>Stop Live Synth</span>
              </>
            ) : (
              <>
                <Play className="h-4 w-4 fill-current" />
                <span>Play Ambient Demo</span>
              </>
            )}
          </button>
        </div>

        {/* Interactive Console */}
        <div
          className={`reveal mt-10 overflow-hidden rounded-[28px] p-5 sm:p-8 ${
            glassEnabled ? 'liquid-glass' : 'solid-glass-fallback'
          }`}
        >
          {/* Mode Tabs */}
          <div className="flex flex-wrap items-center justify-between gap-4 border-b border-white/10 pb-5">
            <div className="inline-flex rounded-full border border-white/12 bg-black/30 p-1">
              <button
                type="button"
                onClick={() => setTab('8d')}
                className={`inline-flex items-center gap-2 rounded-full px-4 py-2 text-sm font-semibold transition-all cursor-pointer ${
                  tab === '8d'
                    ? 'bg-[var(--accent)] text-[var(--on-accent)] shadow-sm'
                    : 'text-[var(--fg2)] hover:text-[var(--fg)]'
                }`}
              >
                <Waves className="h-4 w-4" />
                <span>8D Audio Radar</span>
              </button>
              <button
                type="button"
                onClick={() => setTab('eq')}
                className={`inline-flex items-center gap-2 rounded-full px-4 py-2 text-sm font-semibold transition-all cursor-pointer ${
                  tab === 'eq'
                    ? 'bg-[var(--accent)] text-[var(--on-accent)] shadow-sm'
                    : 'text-[var(--fg2)] hover:text-[var(--fg)]'
                }`}
              >
                <Sliders className="h-4 w-4" />
                <span>7-Band Equalizer</span>
              </button>
            </div>

            <div className="font-mono-code text-xs text-[var(--fg3)]">
              {tab === '8d'
                ? `Pan: ${panLabel} · Drag the glowing orb to steer`
                : `Preset: ${activeEqPreset} · L/R ${balance === 0 ? '0.00' : balance > 0 ? `+${balance.toFixed(2)}` : balance.toFixed(2)}`}
            </div>
          </div>

          {tab === '8d' ? (
            <div className="mt-8 grid grid-cols-1 items-center gap-10 lg:grid-cols-12">
              {/* Interactive circular radar */}
              <div className="flex flex-col items-center lg:col-span-5">
                <div className="relative rounded-full border border-white/10 bg-[#07040b]/80 p-3 shadow-[inset_0_0_40px_rgba(0,0,0,0.8)]">
                  <svg
                    ref={radarRef}
                    viewBox="0 0 280 280"
                    className="h-[260px] w-[260px] select-none touch-none sm:h-[290px] sm:w-[290px] cursor-grab active:cursor-grabbing"
                    onPointerDown={(e) => {
                      setDragging(true);
                      e.currentTarget.setPointerCapture(e.pointerId);
                      updateAngleFromPointer(e.clientX, e.clientY);
                    }}
                    onPointerMove={(e) => {
                      if (!dragging) return;
                      updateAngleFromPointer(e.clientX, e.clientY);
                    }}
                    onPointerUp={() => setDragging(false)}
                    onPointerCancel={() => setDragging(false)}
                    role="slider"
                    aria-label="8D Audio stereo position radar"
                    aria-valuemin={-100}
                    aria-valuemax={100}
                    aria-valuenow={panPct}
                  >
                    <defs>
                      <radialGradient id="krystraRadarGlow" cx="50%" cy="50%" r="50%">
                        <stop offset="0%" stopColor={accentHex} stopOpacity={audioPlaying ? '0.28' : '0.12'} />
                        <stop offset="100%" stopColor={accentHex} stopOpacity="0" />
                      </radialGradient>
                    </defs>
                    <circle cx="140" cy="140" r="118" fill="url(#krystraRadarGlow)" />
                    {[38, 70, 102, 126].map((r, i) => (
                      <circle
                        key={r}
                        cx="140"
                        cy="140"
                        r={r}
                        fill="none"
                        stroke="rgba(255,255,255,0.12)"
                        strokeDasharray={i === 1 ? '4 6' : undefined}
                      />
                    ))}
                    <line x1="140" y1="14" x2="140" y2="266" stroke="rgba(255,255,255,0.08)" />
                    <line x1="14" y1="140" x2="266" y2="140" stroke="rgba(255,255,255,0.08)" />

                    {/* Axis labels */}
                    <text x="140" y="10" textAnchor="middle" fill="#8f7d94" fontSize="9" fontFamily="Fira Code, monospace">
                      FRONT
                    </text>
                    <text x="140" y="276" textAnchor="middle" fill="#8f7d94" fontSize="9" fontFamily="Fira Code, monospace">
                      REAR
                    </text>
                    <text x="8" y="143" textAnchor="start" fill="#8f7d94" fontSize="9" fontFamily="Fira Code, monospace">
                      L
                    </text>
                    <text x="272" y="143" textAnchor="end" fill="#8f7d94" fontSize="9" fontFamily="Fira Code, monospace">
                      R
                    </text>

                    {/* Spatial orbit trace */}
                    {eightDEnabled && (
                      <circle
                        cx="140"
                        cy="140"
                        r={radius}
                        fill="none"
                        stroke={accentHex}
                        strokeOpacity="0.45"
                        strokeWidth="1.5"
                      />
                    )}

                    {/* Line connecting listener to source */}
                    <line
                      x1="140"
                      y1="140"
                      x2={eightDEnabled ? nodeX : 140}
                      y2={eightDEnabled ? nodeY : 140}
                      stroke={accentHex}
                      strokeWidth="2"
                      strokeOpacity="0.7"
                    />

                    {/* Central listener headphone arc */}
                    <path
                      d="M126 144 A14 14 0 0 1 154 144"
                      fill="none"
                      stroke="#f7eef5"
                      strokeWidth="3"
                      strokeLinecap="round"
                    />
                    <rect x="122" y="140" width="6" height="12" rx="3" fill="#f7eef5" />
                    <rect x="152" y="140" width="6" height="12" rx="3" fill="#f7eef5" />

                    {/* Orbiting sound orb */}
                    <circle
                      cx={eightDEnabled ? nodeX : 140}
                      cy={eightDEnabled ? nodeY : 140}
                      r={audioPlaying ? 18 : 13}
                      fill={accentHex}
                      opacity="0.28"
                    />
                    <circle
                      cx={eightDEnabled ? nodeX : 140}
                      cy={eightDEnabled ? nodeY : 140}
                      r="7.5"
                      fill="#fff"
                      stroke={hotHex}
                      strokeWidth="2.5"
                    />
                  </svg>
                </div>
                <span className="mt-3 text-xs text-[var(--fg3)]">
                  Mirrors Krystra’s in-app 8D radar · Best experienced with headphones
                </span>
              </div>

              {/* 8D Controls */}
              <div className="space-y-6 lg:col-span-7">
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <div>
                    <h3 className="font-display text-xl font-bold text-[var(--fg)]">
                      Circular Stereo Rotation
                    </h3>
                    <p className="text-sm text-[var(--fg2)]">
                      Real-time stereo panning paired with acoustic rear-field roll-off.
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() => setEightDEnabled((v) => !v)}
                    className={`relative h-7 w-13 rounded-full p-1 transition-colors cursor-pointer ${
                      eightDEnabled ? 'bg-[var(--accent)]' : 'bg-white/15'
                    }`}
                    aria-label="Toggle 8D audio effect"
                    aria-pressed={eightDEnabled}
                  >
                    <span
                      className={`block h-5 w-5 rounded-full bg-white shadow transition-transform ${
                        eightDEnabled ? 'translate-x-6' : 'translate-x-0'
                      }`}
                    />
                  </button>
                </div>

                {/* Preset chips */}
                <div className="flex flex-wrap gap-2">
                  {EIGHTD_PRESETS.map((p) => (
                    <button
                      key={p.id}
                      type="button"
                      onClick={() => applyEightDPreset(p)}
                      className={`rounded-full px-4 py-1.5 text-xs font-semibold transition-all cursor-pointer ${
                        activeEightDPreset === p.id
                          ? 'bg-[var(--accent)] text-[var(--on-accent)]'
                          : 'border border-white/12 bg-white/5 text-[var(--fg2)] hover:text-[var(--fg)]'
                      }`}
                    >
                      {p.label}
                    </button>
                  ))}
                </div>

                {/* Sliders */}
                <div className="space-y-5">
                  <label className="block">
                    <div className="mb-2 flex justify-between text-sm">
                      <span className="font-medium text-[var(--fg)]">Rotation Speed</span>
                      <span className="font-mono-code text-xs text-[var(--accent)]">
                        {rotationSpeed.toFixed(2)} Hz
                      </span>
                    </div>
                    <input
                      type="range"
                      min={0.05}
                      max={0.4}
                      step={0.01}
                      value={rotationSpeed}
                      onChange={(e) => {
                        setRotationSpeed(Number(e.target.value));
                        setActiveEightDPreset('custom');
                      }}
                      className="krystra-slider w-full"
                    />
                  </label>

                  <label className="block">
                    <div className="mb-2 flex justify-between text-sm">
                      <span className="font-medium text-[var(--fg)]">Spatial Depth</span>
                      <span className="font-mono-code text-xs text-[var(--accent)]">
                        {spatialDepth}%
                      </span>
                    </div>
                    <input
                      type="range"
                      min={0}
                      max={100}
                      step={1}
                      value={spatialDepth}
                      onChange={(e) => {
                        setSpatialDepth(Number(e.target.value));
                        setActiveEightDPreset('custom');
                      }}
                      className="krystra-slider w-full"
                    />
                  </label>

                  <label className="block">
                    <div className="mb-2 flex justify-between text-sm">
                      <span className="font-medium text-[var(--fg)]">Room Reverb</span>
                      <span className="font-mono-code text-xs text-[var(--accent)]">
                        {reverbMix}% ·{' '}
                        {ROOM_OPTIONS.find((r) => r.id === reverbRoom)?.label ?? 'Medium Room'}
                      </span>
                    </div>
                    <input
                      type="range"
                      min={0}
                      max={100}
                      step={1}
                      value={reverbMix}
                      onChange={(e) => {
                        setReverbMix(Number(e.target.value));
                        setActiveEightDPreset('custom');
                      }}
                      className="krystra-slider w-full"
                    />
                  </label>
                </div>

                {/* Room selector */}
                <div className="flex flex-wrap items-center gap-2 pt-1">
                  <span className="mr-2 text-xs text-[var(--fg3)]">Space:</span>
                  {ROOM_OPTIONS.map((room) => (
                    <button
                      key={room.id}
                      type="button"
                      onClick={() => setReverbRoom(room.id)}
                      className={`rounded-full px-3.5 py-1 text-xs font-medium transition-all cursor-pointer ${
                        reverbRoom === room.id
                          ? 'border border-[var(--accent)]/60 bg-[var(--accent)]/15 text-[var(--accent)]'
                          : 'border border-white/10 bg-white/4 text-[var(--fg2)] hover:text-[var(--fg)]'
                      }`}
                    >
                      {room.label}
                    </button>
                  ))}
                </div>
              </div>
            </div>
          ) : (
            <div className="mt-8 space-y-7">
              {/* Preset pills + Reset */}
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div className="flex flex-wrap gap-2">
                  {Object.keys(EQ_PRESETS).map((name) => (
                    <button
                      key={name}
                      type="button"
                      onClick={() => {
                        setEqBands([...EQ_PRESETS[name]]);
                        setActiveEqPreset(name);
                      }}
                      className={`rounded-full px-4 py-1.5 text-xs font-semibold transition-all cursor-pointer ${
                        activeEqPreset === name
                          ? 'bg-[var(--accent)] text-[var(--on-accent)]'
                          : 'border border-white/12 bg-white/5 text-[var(--fg2)] hover:text-[var(--fg)]'
                      }`}
                    >
                      {name}
                    </button>
                  ))}
                </div>
                <button
                  type="button"
                  onClick={() => {
                    setEqBands([...EQ_PRESETS.Flat]);
                    setBalance(0);
                    setActiveEqPreset('Flat');
                  }}
                  className="inline-flex items-center gap-1.5 rounded-full border border-white/12 bg-white/5 px-3.5 py-1.5 text-xs font-medium text-[var(--fg2)] hover:text-[var(--fg)] cursor-pointer"
                >
                  <RotateCcw className="h-3.5 w-3.5" />
                  <span>Reset bands</span>
                </button>
              </div>

              {/* Live SVG frequency curve */}
              <div className="overflow-hidden rounded-2xl border border-white/10 bg-[#07040b]/85 p-3 sm:p-4">
                <svg viewBox="0 0 560 160" className="h-[130px] w-full sm:h-[160px]" aria-hidden="true">
                  <defs>
                    <linearGradient id="eqFill" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="0%" stopColor={accentHex} stopOpacity="0.35" />
                      <stop offset="100%" stopColor={hotHex} stopOpacity="0.02" />
                    </linearGradient>
                  </defs>
                  {[40, 80, 120].map((y) => (
                    <line
                      key={y}
                      x1="0"
                      y1={y}
                      x2="560"
                      y2={y}
                      stroke="rgba(255,255,255,0.07)"
                      strokeDasharray={y === 80 ? '0' : '4 6'}
                    />
                  ))}
                  {/* Live energy bars behind the curve */}
                  {curve.pts.map((pt, i) => {
                    const barH = bins[i] * 120;
                    return (
                      <rect
                        key={i}
                        x={pt.x - 10}
                        y={160 - barH}
                        width="20"
                        height={barH}
                        rx="6"
                        fill={accentHex}
                        opacity="0.16"
                      />
                    );
                  })}
                  <path d={curve.area} fill="url(#eqFill)" />
                  <path
                    d={curve.line}
                    fill="none"
                    stroke={accentHex}
                    strokeWidth="3"
                    strokeLinecap="round"
                  />
                  {curve.pts.map((pt, i) => (
                    <circle
                      key={i}
                      cx={pt.x}
                      cy={pt.y}
                      r="5"
                      fill="#fff"
                      stroke={hotHex}
                      strokeWidth="2.5"
                    />
                  ))}
                </svg>
              </div>

              {/* 7 Band sliders */}
              <div className="grid grid-cols-7 gap-2 sm:gap-4">
                {EQ_BANDS.map((band, i) => {
                  const val = eqBands[i];
                  return (
                    <div key={band.freq} className="flex flex-col items-center gap-3">
                      <span className="font-mono-code text-[11px] font-medium text-[var(--accent)]">
                        {val > 0 ? `+${val}` : val}
                      </span>
                      <div className="flex h-36 items-center justify-center">
                        <input
                          type="range"
                          min={-10}
                          max={10}
                          step={1}
                          value={val}
                          onChange={(e) => {
                            const next = [...eqBands];
                            next[i] = Number(e.target.value);
                            setEqBands(next);
                            setActiveEqPreset('Custom');
                          }}
                          aria-label={`${band.label} ${band.unit} band`}
                          className="krystra-slider w-28 -rotate-90"
                        />
                      </div>
                      <span className="font-mono-code text-[11px] text-[var(--fg2)]">
                        {band.label}
                      </span>
                    </div>
                  );
                })}
              </div>

              {/* Stereo balance slider */}
              <div className="rounded-2xl border border-white/10 bg-white/[0.03] px-5 py-4">
                <div className="mb-2 flex items-center justify-between text-xs font-mono-code text-[var(--fg2)]">
                  <span>L</span>
                  <span className="text-[var(--fg)]">
                    Stereo Balance · {balance === 0 ? 'Center' : balance.toFixed(2)}
                  </span>
                  <span>R</span>
                </div>
                <input
                  type="range"
                  min={-1}
                  max={1}
                  step={0.05}
                  value={balance}
                  onChange={(e) => setBalance(Number(e.target.value))}
                  aria-label="Stereo balance"
                  className="krystra-slider w-full"
                />
              </div>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}

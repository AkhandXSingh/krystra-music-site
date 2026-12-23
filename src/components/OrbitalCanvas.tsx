import { useEffect, useRef } from 'react';
import { audioEngine } from '../lib/audioEngine';

interface OrbitalCanvasProps {
  accentHex: string;
  hotHex: string;
  playing: boolean;
}

export function OrbitalCanvas({ accentHex, hotHex, playing }: OrbitalCanvasProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const pointerRef = useRef({ x: 0.72, y: 0.42 });

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    let rafId = 0;
    let width = 0;
    let height = 0;
    let dpr = 1;
    let t = 0;

    const resize = () => {
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = window.innerWidth;
      height = Math.max(window.innerHeight * 0.96, 680);
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    const onPointerMove = (e: PointerEvent) => {
      pointerRef.current = {
        x: e.clientX / Math.max(window.innerWidth, 1),
        y: e.clientY / Math.max(window.innerHeight, 1),
      };
    };

    resize();
    window.addEventListener('resize', resize);
    window.addEventListener('pointermove', onPointerMove, { passive: true });

    const draw = () => {
      ctx.clearRect(0, 0, width, height);
      const energy = playing ? audioEngine.getEnergy() : 0;
      const centerX = width >= 1024 ? width * 0.73 : width * 0.5;
      const centerY = width >= 1024 ? height * 0.5 : height * 0.68;
      const px = (pointerRef.current.x - 0.5) * 30;
      const py = (pointerRef.current.y - 0.5) * 20;
      const cx = centerX + px * 0.35;
      const cy = centerY + py * 0.35;

      const baseR = Math.min(width, height) * (width >= 1024 ? 0.16 : 0.24);
      const ringCount = 5;

      // Soft central nebula halo
      const halo = ctx.createRadialGradient(cx, cy, 0, cx, cy, baseR * 3.1);
      halo.addColorStop(0, `${accentHex}${playing ? '2e' : '1c'}`);
      halo.addColorStop(0.45, `${hotHex}${playing ? '16' : '0d'}`);
      halo.addColorStop(1, 'transparent');
      ctx.fillStyle = halo;
      ctx.beginPath();
      ctx.arc(cx, cy, baseR * 3.1, 0, Math.PI * 2);
      ctx.fill();

      // Concentric orbital radar rings inspired by Krystra's 8D Audio visual
      for (let i = 1; i <= ringCount; i++) {
        const pulse = Math.sin(t * 1.4 - i * 0.7) * (playing ? 7 + energy * 24 : 3);
        const r = baseR * (0.68 + i * 0.42) + pulse;
        ctx.beginPath();
        ctx.arc(cx, cy, r, 0, Math.PI * 2);
        const alpha = Math.max(0.03, 0.18 - i * 0.026);
        ctx.strokeStyle = i % 2 === 0 ? accentHex : hotHex;
        ctx.globalAlpha = alpha + (playing ? energy * 0.14 : 0);
        ctx.lineWidth = i === 2 ? 1.5 : 1;
        ctx.setLineDash(i === 3 ? [6, 10] : []);
        ctx.stroke();
        ctx.setLineDash([]);

        // Orbiting glowing nodes on rings 2, 3, 4
        if (i >= 2 && i <= 4) {
          const speed = (i % 2 === 0 ? 1 : -1) * (0.28 + (4 - i) * 0.12);
          const angle = t * speed + i * 2.1;
          const nx = cx + Math.cos(angle) * r;
          const ny = cy + Math.sin(angle) * r;
          ctx.globalAlpha = 0.75;
          ctx.fillStyle = i === 2 ? '#fff' : accentHex;
          ctx.beginPath();
          ctx.arc(nx, ny, i === 2 ? 3.2 : 2.2, 0, Math.PI * 2);
          ctx.fill();

          // Short orbital arc trail
          ctx.globalAlpha = 0.32;
          ctx.beginPath();
          ctx.arc(cx, cy, r, angle - (speed > 0 ? 0.45 : -0.45), angle, speed < 0);
          ctx.strokeStyle = accentHex;
          ctx.lineWidth = 2;
          ctx.stroke();
        }
      }

      // Faint crosshairs for acoustic stage feel
      ctx.globalAlpha = 0.06;
      ctx.strokeStyle = '#f7eef5';
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.moveTo(cx - baseR * 2.5, cy);
      ctx.lineTo(cx + baseR * 2.5, cy);
      ctx.moveTo(cx, cy - baseR * 2.5);
      ctx.lineTo(cx, cy + baseR * 2.5);
      ctx.stroke();

      ctx.globalAlpha = 1;

      if (!prefersReduced) {
        t += playing ? 0.016 + energy * 0.015 : 0.008;
        rafId = requestAnimationFrame(draw);
      }
    };

    draw();
    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener('resize', resize);
      window.removeEventListener('pointermove', onPointerMove);
    };
  }, [accentHex, hotHex, playing]);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 z-0 opacity-90"
    />
  );
}

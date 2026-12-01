import React, { useEffect, useState } from 'react';
import { Rotate3d, ShieldCheck, Sparkles } from 'lucide-react';
import { SafeImage } from './SafeImage';

type AngleMode = 'iso' | 'front' | 'tilt' | 'orbit';

interface ThreeDStageCardProps {
  variant: 'dark' | 'light';
  image: string;
  imageAlt: string;
  topTag: string;
  bottomTag: string;
  bottomTone: 'success' | 'warning';
  labelText: string;
  specs?: string[];
}

export const ThreeDStageCard: React.FC<ThreeDStageCardProps> = ({
  variant,
  image,
  imageAlt,
  topTag,
  bottomTag,
  bottomTone,
  labelText,
  specs = ['120Hz OLED', '5G Ready', 'GST Bill'],
}) => {
  const [angle, setAngle] = useState<AngleMode>('iso');
  const [pointerTilt, setPointerTilt] = useState<{
    x: number;
    y: number;
    gx: number;
    gy: number;
  } | null>(null);
  const [orbitTick, setOrbitTick] = useState(0);

  useEffect(() => {
    if (angle !== 'orbit') return;
    const id = window.setInterval(() => {
      setOrbitTick((t) => t + 1);
    }, 60);
    return () => window.clearInterval(id);
  }, [angle]);

  const getTransform = (): string => {
    if (pointerTilt) {
      return `rotateX(${pointerTilt.x.toFixed(1)}deg) rotateY(${pointerTilt.y.toFixed(1)}deg) scale3d(1.01,1.01,1.01)`;
    }
    if (angle === 'orbit') {
      const rad = orbitTick * 0.06;
      const rx = Math.sin(rad * 0.8) * 6;
      const ry = Math.cos(rad) * 14;
      return `rotateX(${rx.toFixed(1)}deg) rotateY(${ry.toFixed(1)}deg)`;
    }
    if (angle === 'iso') return 'rotateX(6deg) rotateY(-11deg)';
    if (angle === 'front') return 'rotateX(0deg) rotateY(0deg)';
    return 'rotateX(-5deg) rotateY(11deg)';
  };

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const nx = (e.clientX - rect.left) / rect.width - 0.5;
    const ny = (e.clientY - rect.top) / rect.height - 0.5;
    setPointerTilt({
      x: -ny * 14,
      y: nx * 18,
      gx: (nx + 0.5) * 100,
      gy: (ny + 0.5) * 100,
    });
  };

  const isDark = variant === 'dark';

  return (
    <div
      className="stage-3d"
      onMouseMove={handleMouseMove}
      onMouseLeave={() => setPointerTilt(null)}
    >
      <div
        className={`card-3d relative rounded-3xl p-4 sm:p-5 flex flex-col gap-4 overflow-hidden ${
          isDark
            ? 'bg-gradient-to-br from-zinc-900 via-zinc-950 to-black border border-zinc-800 shadow-2xl'
            : 'bg-gradient-to-br from-white via-stone-50 to-stone-100 border border-light-outline-variant shadow-xl'
        }`}
        style={{ transform: getTransform() }}
      >
        {/* Ambient Studio Spotlight */}
        <div
          className="pointer-events-none absolute -inset-10 opacity-70"
          style={{
            background: pointerTilt
              ? `radial-gradient(circle at ${pointerTilt.gx}% ${pointerTilt.gy}%, ${
                  isDark ? 'rgba(255,255,255,0.14)' : 'rgba(17,17,17,0.06)'
                }, transparent 55%)`
              : `radial-gradient(circle at 50% 35%, ${
                  isDark ? 'rgba(255,255,255,0.10)' : 'rgba(17,17,17,0.05)'
                }, transparent 60%)`,
          }}
        />

        {/* 3D Device Showcase Stage */}
        <div
          className={`relative rounded-2xl overflow-hidden px-4 py-6 sm:py-8 flex items-center justify-center min-h-[270px] sm:min-h-[340px] ${
            isDark
              ? 'bg-[radial-gradient(ellipse_at_center,_rgba(63,63,70,0.45)_0%,_rgba(9,9,11,0.95)_75%)]'
              : 'bg-[radial-gradient(ellipse_at_center,_rgba(231,229,228,0.8)_0%,_rgba(250,250,249,1)_75%)]'
          }`}
        >
          {/* Subtle Floor Reflection */}
          <div
            className={`pointer-events-none absolute bottom-3 left-1/2 -translate-x-1/2 w-48 sm:w-64 h-6 rounded-full blur-xl ${
              isDark ? 'bg-white/15' : 'bg-black/20'
            }`}
          />

          {/* Realistic Phone Hardware Mockup Frame */}
          <div className="relative z-10 w-44 sm:w-56 rounded-[28px] p-2 bg-gradient-to-b from-zinc-700 via-zinc-900 to-zinc-800 shadow-[0_24px_48px_-12px_rgba(0,0,0,0.65)] ring-1 ring-white/20">
            {/* Side Volume / Power Hardware Buttons */}
            <span className="absolute -left-1 top-16 w-1 h-7 rounded-l bg-zinc-600" />
            <span className="absolute -left-1 top-26 w-1 h-10 rounded-l bg-zinc-600" />
            <span className="absolute -right-1 top-20 w-1 h-12 rounded-r bg-zinc-600" />

            {/* Inner Bezel & Dynamic Island */}
            <div className="relative rounded-[22px] overflow-hidden bg-black aspect-[3/4.3] flex items-center justify-center">
              <div className="absolute top-2 left-1/2 -translate-x-1/2 z-20 w-14 h-3.5 rounded-full bg-black/90 ring-1 ring-white/10 flex items-center justify-end pr-1.5">
                <span className="w-1.5 h-1.5 rounded-full bg-zinc-700" />
              </div>

              <SafeImage
                src={image}
                alt={imageAlt}
                fallbackLabel={imageAlt}
                className="w-full h-full object-cover"
              />

              {/* Glass Sheen Overlay */}
              <div
                className="pointer-events-none absolute inset-0"
                style={{
                  background:
                    'linear-gradient(125deg, rgba(255,255,255,0.22) 0%, rgba(255,255,255,0.04) 35%, transparent 60%)',
                }}
              />
            </div>
          </div>

          {/* Floating 3D Tags */}
          <div
            className={`layer-3d-front absolute top-3 left-3 sm:top-4 sm:left-4 px-3 py-1.5 rounded-full font-label text-label-sm sm:text-label-md shadow-lg backdrop-blur-md flex items-center gap-1.5 ${
              isDark
                ? 'bg-white/95 text-zinc-950'
                : 'bg-zinc-950/95 text-white'
            }`}
          >
            <Sparkles className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
            <span>{topTag}</span>
          </div>

          <div
            className={`layer-3d-front hidden sm:flex absolute top-4 right-4 px-3 py-1.5 rounded-full font-label text-label-sm shadow-lg backdrop-blur-md items-center gap-1.5 ${
              isDark
                ? 'bg-zinc-900/85 text-zinc-100 border border-zinc-700'
                : 'bg-white/90 text-zinc-900 border border-zinc-200'
            }`}
          >
            <ShieldCheck className="w-3.5 h-3.5 text-success shrink-0" aria-hidden="true" />
            <span>32-Point Verified</span>
          </div>

          <div
            className={`layer-3d-front absolute bottom-3 right-3 sm:bottom-4 sm:right-4 px-3 py-1.5 rounded-full font-label text-label-sm sm:text-label-md shadow-lg ${
              bottomTone === 'success'
                ? 'bg-success-container text-on-success-container'
                : 'bg-warning-container text-on-warning-container'
            }`}
          >
            {bottomTag}
          </div>

          {/* Floating Specs Pills (Desktop) */}
          <div className="layer-3d-mid hidden sm:flex flex-col gap-1.5 absolute bottom-4 left-4">
            {specs.slice(0, 3).map((spec) => (
              <span
                key={spec}
                className={`px-2.5 py-1 rounded-lg font-label text-label-sm backdrop-blur-md ${
                  isDark
                    ? 'bg-zinc-900/80 text-zinc-200 border border-zinc-700/80'
                    : 'bg-white/85 text-zinc-800 border border-zinc-200'
                }`}
              >
                {spec}
              </span>
            ))}
          </div>
        </div>

        {/* Interactive 3D Controls */}
        <div className="relative z-10 flex flex-wrap items-center justify-between gap-3">
          <span
            className={`inline-flex items-center gap-1.5 font-label text-label-md ${
              isDark ? 'text-zinc-300' : 'text-light-on-surface-variant'
            }`}
          >
            <Rotate3d className="w-4 h-4" aria-hidden="true" />
            <span>{labelText}</span>
          </span>
          <div className="flex flex-wrap items-center gap-1.5">
            {(
              [
                { id: 'iso', label: '3D Isometric' },
                { id: 'front', label: 'Front' },
                { id: 'tilt', label: 'Right Tilt' },
                { id: 'orbit', label: 'Auto-Orbit' },
              ] as const
            ).map((btn) => {
              const active = angle === btn.id;
              return (
                <button
                  key={btn.id}
                  type="button"
                  onClick={() => {
                    setPointerTilt(null);
                    setAngle(btn.id);
                  }}
                  className={`px-3 py-1.5 rounded-full font-label text-label-sm sm:text-label-md whitespace-nowrap cursor-pointer transition-colors ${
                    active
                      ? isDark
                        ? 'bg-white text-zinc-950 shadow-sm'
                        : 'bg-zinc-950 text-white shadow-sm'
                      : isDark
                      ? 'bg-zinc-800 text-zinc-200 hover:bg-zinc-700'
                      : 'bg-light-surface-container text-light-on-surface hover:bg-light-surface-container-high'
                  }`}
                >
                  {btn.label}
                </button>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
};

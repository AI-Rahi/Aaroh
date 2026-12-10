import { useEffect, useState } from 'react';
import { AarohLogoIcon } from './AarohMark';

export function OpeningCurtain() {
  const [fading, setFading] = useState(false);
  const [removed, setRemoved] = useState(false);

  useEffect(() => {
    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (prefersReduced) {
      setRemoved(true);
      return;
    }

    const fadeTimer = window.setTimeout(() => setFading(true), 1050);
    const removeTimer = window.setTimeout(() => setRemoved(true), 1750);

    return () => {
      window.clearTimeout(fadeTimer);
      window.clearTimeout(removeTimer);
    };
  }, []);

  if (removed) return null;

  return (
    <div
      aria-hidden="true"
      className={`fixed inset-0 z-[60] flex flex-col items-center justify-center bg-dark-surface-dim text-dark-on-surface transition-opacity duration-700 ease-out ${
        fading ? 'opacity-0 pointer-events-none' : 'opacity-100'
      }`}
    >
      <div className="flex flex-col items-center gap-gutter-md px-gutter-lg text-center">
        <AarohLogoIcon
          size={44}
          className="text-dark-primary animate-slow-float"
        />
        <div className="flex items-center gap-gutter-sm">
          <span className="font-devanagari text-headline-md text-dark-primary">
            रेत
          </span>
          <span className="text-dark-outline">·</span>
          <span className="font-display text-headline-md tracking-wider text-dark-on-surface">
            Reth
          </span>
        </div>
        <div className="w-40 h-px bg-dark-outline-variant/60 overflow-hidden">
          <div className="w-full h-full bg-dark-primary animate-loader-sweep" />
        </div>
        <span className="font-mono text-mono-sm uppercase tracking-widest text-dark-on-surface-variant">
          Jaisalmer · Thar Desert
        </span>
      </div>
    </div>
  );
}

const MOTES = [
  { left: '12%', top: '76%', delay: '0s', duration: '9.5s', size: 3 },
  { left: '24%', top: '62%', delay: '1.8s', duration: '11s', size: 2 },
  { left: '38%', top: '82%', delay: '3.2s', duration: '8.5s', size: 2.5 },
  { left: '54%', top: '70%', delay: '0.9s', duration: '10.5s', size: 2 },
  { left: '68%', top: '78%', delay: '2.4s', duration: '9s', size: 3 },
  { left: '81%', top: '66%', delay: '4.1s', duration: '12s', size: 2 },
  { left: '90%', top: '74%', delay: '1.2s', duration: '10s', size: 2.5 },
  { left: '16%', top: '28%', delay: '2.7s', duration: '11.5s', size: 2 },
  { left: '74%', top: '24%', delay: '0.4s', duration: '10.8s', size: 2 },
];

export function StarlightMotes({ showShootingStar = false }: { showShootingStar?: boolean }) {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 overflow-hidden"
    >
      <div
        className="absolute -top-24 left-1/2 -translate-x-1/2 w-[38rem] h-[22rem] rounded-full animate-ambient-breathe"
        style={{
          background:
            'radial-gradient(ellipse at center, rgba(242, 184, 99, 0.10) 0%, rgba(139, 203, 232, 0.04) 45%, transparent 72%)',
        }}
      />
      {MOTES.map((mote, idx) => (
        <span
          key={idx}
          className="absolute rounded-full animate-star-mote"
          style={{
            left: mote.left,
            top: mote.top,
            width: `${mote.size}px`,
            height: `${mote.size}px`,
            backgroundColor: idx % 3 === 0 ? '#8BCBE8' : '#F2B863',
            animationDelay: mote.delay,
            animationDuration: mote.duration,
          }}
        />
      ))}
      {showShootingStar && (
        <span
          className="absolute top-[16%] right-[14%] w-16 h-[1.5px] rounded-full bg-gradient-to-r from-[#F2B863] via-[#FFF8F0] to-transparent -rotate-[25deg] animate-shooting-star"
        />
      )}
    </div>
  );
}

const WIND_GRAINS = [
  { left: '6%', top: '72%', delay: '0s', duration: '13s', size: 2.5 },
  { left: '18%', top: '58%', delay: '2.6s', duration: '16s', size: 2 },
  { left: '34%', top: '78%', delay: '1.2s', duration: '14.5s', size: 3 },
  { left: '49%', top: '65%', delay: '4.1s', duration: '15.5s', size: 2 },
  { left: '62%', top: '80%', delay: '0.8s', duration: '12.5s', size: 2.5 },
  { left: '76%', top: '62%', delay: '3.4s', duration: '17s', size: 2 },
  { left: '84%', top: '74%', delay: '5.2s', duration: '14s', size: 2.5 },
];

export function DesertSandMotes({ subtle = false }: { subtle?: boolean }) {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 overflow-hidden"
    >
      {WIND_GRAINS.map((grain, idx) => (
        <span
          key={idx}
          className="absolute rounded-full animate-wind-dust"
          style={{
            left: grain.left,
            top: grain.top,
            width: `${grain.size}px`,
            height: `${grain.size}px`,
            backgroundColor: subtle ? '#945418' : '#F2B863',
            opacity: subtle ? 0.32 : 0.68,
            animationDelay: grain.delay,
            animationDuration: grain.duration,
          }}
        />
      ))}
    </div>
  );
}

const EMBERS = [
  { left: '18%', bottom: '12%', delay: '0s', duration: '7.5s', size: 3.5 },
  { left: '32%', bottom: '8%', delay: '1.9s', duration: '9s', size: 2.5 },
  { left: '48%', bottom: '14%', delay: '3.4s', duration: '8.2s', size: 3 },
  { left: '64%', bottom: '10%', delay: '0.7s', duration: '9.8s', size: 2.5 },
  { left: '78%', bottom: '16%', delay: '2.8s', duration: '8.6s', size: 3 },
];

export function CampfireEmbers() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 overflow-hidden"
    >
      <div
        className="absolute -bottom-24 left-1/3 w-[34rem] h-[20rem] rounded-full animate-lantern-breathe"
        style={{
          background:
            'radial-gradient(ellipse at center, rgba(242, 138, 63, 0.16) 0%, transparent 72%)',
        }}
      />
      {EMBERS.map((ember, idx) => (
        <span
          key={idx}
          className="absolute rounded-full animate-ember-rise"
          style={{
            left: ember.left,
            bottom: ember.bottom,
            width: `${ember.size}px`,
            height: `${ember.size}px`,
            backgroundColor: idx % 2 === 0 ? '#F2B863' : '#E07A38',
            animationDelay: ember.delay,
            animationDuration: ember.duration,
          }}
        />
      ))}
    </div>
  );
}

export function DesertWindRibbons() {
  return (
    <svg
      viewBox="0 0 1440 420"
      preserveAspectRatio="none"
      aria-hidden="true"
      className="pointer-events-none absolute inset-x-0 top-1/4 w-full h-[26rem] text-light-primary/[0.06] animate-dune-ribbon"
      fill="none"
    >
      <path
        d="M-80 120 Q 360 40, 740 130 T 1520 100"
        stroke="currentColor"
        strokeWidth="1.5"
      />
      <path
        d="M-80 220 Q 420 150, 820 240 T 1520 210"
        stroke="currentColor"
        strokeWidth="1.1"
        strokeDasharray="6 10"
      />
      <path
        d="M-80 330 Q 380 265, 760 345 T 1520 310"
        stroke="currentColor"
        strokeWidth="1.3"
      />
    </svg>
  );
}

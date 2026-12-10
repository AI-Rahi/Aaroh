import { useEffect, useRef, useState } from 'react';
import { desertAudio } from '../audio/desertAudio';
import {
  EVENING_CARRIES_BEATS,
  HELD_FOR_YOU,
  IMAGES,
  ROUTE_SCROLL_IMAGE,
  ROUTE_STOPS,
  SHAPE_OF_JOURNEY_STOPS,
} from '../data/journeyData';
import { HeritageImage } from './HeritageImage';
import {
  CampfireEmbers,
  DesertSandMotes,
  DesertWindRibbons,
  StarlightMotes,
} from './PageAtmosphere';

// Smooth sinusoidal dune wave connecting all 5 waypoints seamlessly
const JOURNEY_WAVE_PATH =
  'M 90 165 C 175 165, 225 86, 315 86 S 470 168, 560 168 S 705 90, 795 90 S 940 158, 1030 158';

// Twilight-to-starlight horizon sky palette for "The Evening That Carries It"
const EVENING_SKY_THEME = [
  {
    bg: 'bg-[#EFE0C9]',
    fill: 'fill-[#EFE0C9]',
    glow: 'radial-gradient(ellipse 75% 60% at 25% 30%, rgba(180, 106, 36, 0.16), transparent 72%)',
    nocturnal: false,
    orbColor: '#B86A1F',
    arcPos: { x: 48, y: 74 },
  },
  {
    bg: 'bg-[#E5BE92]',
    fill: 'fill-[#E5BE92]',
    glow: 'radial-gradient(ellipse 75% 60% at 45% 28%, rgba(168, 76, 22, 0.24), transparent 72%)',
    nocturnal: false,
    orbColor: '#9C4814',
    arcPos: { x: 148, y: 34 },
  },
  {
    bg: 'bg-[#2E1A0E]',
    fill: 'fill-[#2E1A0E]',
    glow: 'radial-gradient(ellipse 70% 60% at 30% 40%, rgba(224, 128, 48, 0.24), transparent 72%)',
    nocturnal: true,
    orbColor: '#F2B863',
    arcPos: { x: 252, y: 34 },
  },
  {
    bg: 'bg-[#141A24]',
    fill: 'fill-[#141A24]',
    glow: 'radial-gradient(ellipse 75% 60% at 72% 24%, rgba(139, 203, 232, 0.14), transparent 72%)',
    nocturnal: true,
    orbColor: '#8BCBE8',
    arcPos: { x: 352, y: 74 },
  },
] as const;

export function EssenceAndExperiences() {
  const [selectedStopId, setSelectedStopId] = useState<string>(ROUTE_STOPS[0].id);
  const [playingSound, setPlayingSound] = useState<string | null>(null);

  const [waveProgress, setWaveProgress] = useState<number>(0);
  const [pathLength, setPathLength] = useState<number>(1060);
  const [tipPoint, setTipPoint] = useState<{ x: number; y: number } | null>(null);
  const [selectedWaveId, setSelectedWaveId] = useState<string | null>(null);

  const [activeBeatIdx, setActiveBeatIdx] = useState<number>(0);

  const waveSectionRef = useRef<HTMLDivElement | null>(null);
  const wavePathRef = useRef<SVGPathElement | null>(null);
  const targetProgressRef = useRef<number>(0);
  const currentProgressRef = useRef<number>(0);
  const beatRefs = useRef<Array<HTMLElement | null>>([]);

  const selectedStop =
    ROUTE_STOPS.find((stop) => stop.id === selectedStopId) ?? ROUTE_STOPS[0];

  useEffect(() => {
    if (wavePathRef.current) {
      try {
        const len = wavePathRef.current.getTotalLength();
        if (len > 0) setPathLength(len);
      } catch {
        // Fallback length remains 1060
      }
    }
  }, []);

  // Silky scroll-coupled wave animation: draws wavy path & reveals places one by one as you scroll
  useEffect(() => {
    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (prefersReduced) {
      setWaveProgress(1);
      return;
    }

    let rafId = 0;

    const measureTarget = () => {
      const el = waveSectionRef.current;
      if (!el) return;
      const vh = window.innerHeight || 800;
      const rect = el.getBoundingClientRect();
      const startY = vh * 0.88;
      const endY = vh * 0.2;
      const raw = (startY - rect.top) / Math.max(1, startY - endY);
      targetProgressRef.current = Math.min(1, Math.max(0, raw));
    };

    const updateTipPoint = (progress: number) => {
      if (wavePathRef.current && progress > 0.01 && progress < 0.995) {
        try {
          const len = wavePathRef.current.getTotalLength();
          const pt = wavePathRef.current.getPointAtLength(len * progress);
          setTipPoint({ x: pt.x, y: pt.y });
        } catch {
          setTipPoint(null);
        }
      } else {
        setTipPoint(null);
      }
    };

    const step = () => {
      const target = targetProgressRef.current;
      const cur = currentProgressRef.current;
      const diff = target - cur;

      if (Math.abs(diff) < 0.0008) {
        currentProgressRef.current = target;
        setWaveProgress(target);
        updateTipPoint(target);
        rafId = 0;
        return;
      }

      const next = cur + diff * 0.085;
      currentProgressRef.current = next;
      setWaveProgress(next);
      updateTipPoint(next);
      rafId = window.requestAnimationFrame(step);
    };

    const handleScrollOrResize = () => {
      measureTarget();
      if (!rafId) {
        rafId = window.requestAnimationFrame(step);
      }
    };

    measureTarget();
    currentProgressRef.current = targetProgressRef.current;
    setWaveProgress(targetProgressRef.current);
    updateTipPoint(targetProgressRef.current);

    window.addEventListener('scroll', handleScrollOrResize, { passive: true });
    window.addEventListener('resize', handleScrollOrResize, { passive: true });

    return () => {
      window.removeEventListener('scroll', handleScrollOrResize);
      window.removeEventListener('resize', handleScrollOrResize);
      if (rafId) window.cancelAnimationFrame(rafId);
    };
  }, []);

  // Deterministic scroll-sync: match the sticky image & sky to whichever evening chapter is closest to viewport vertical center
  useEffect(() => {
    let rafId = 0;

    const syncClosestBeat = () => {
      const vh = window.innerHeight || 800;
      const viewportCenter = vh * 0.5;
      let closestIdx = 0;
      let minDist = Infinity;

      beatRefs.current.forEach((node, idx) => {
        if (!node) return;
        const rect = node.getBoundingClientRect();
        const nodeCenter = rect.top + rect.height * 0.5;
        const dist = Math.abs(nodeCenter - viewportCenter);
        if (dist < minDist) {
          minDist = dist;
          closestIdx = idx;
        }
      });

      setActiveBeatIdx((prev) => (prev !== closestIdx ? closestIdx : prev));
      rafId = 0;
    };

    const onScrollOrResize = () => {
      if (!rafId) {
        rafId = window.requestAnimationFrame(syncClosestBeat);
      }
    };

    syncClosestBeat();
    window.addEventListener('scroll', onScrollOrResize, { passive: true });
    window.addEventListener('resize', onScrollOrResize, { passive: true });

    return () => {
      window.removeEventListener('scroll', onScrollOrResize);
      window.removeEventListener('resize', onScrollOrResize);
      if (rafId) window.cancelAnimationFrame(rafId);
    };
  }, []);

  function handleStopClick(stopId: string) {
    setSelectedStopId(stopId);
    desertAudio.playSoftChime();
  }

  function handleWaveStopClick(stopId: string) {
    setSelectedWaveId(stopId);
    desertAudio.playSoftChime();
  }

  function handleBeatJump(idx: number) {
    setActiveBeatIdx(idx);
    desertAudio.playSoftChime();
    beatRefs.current[idx]?.scrollIntoView({
      behavior: 'smooth',
      block: 'center',
    });
  }

  function handlePlaySound(key: string, kind: 'bowl' | 'kamaicha') {
    setPlayingSound(key);
    if (kind === 'bowl') {
      desertAudio.playSingingBowl();
      window.setTimeout(
        () => setPlayingSound((cur) => (cur === key ? null : cur)),
        3800
      );
    } else {
      desertAudio.playKamaichaNote();
      window.setTimeout(
        () => setPlayingSound((cur) => (cur === key ? null : cur)),
        2000
      );
    }
  }

  const activeBeat =
    EVENING_CARRIES_BEATS[activeBeatIdx] ?? EVENING_CARRIES_BEATS[0];
  const sky = EVENING_SKY_THEME[activeBeatIdx] ?? EVENING_SKY_THEME[0];

  return (
    <>
      <section
        id="essence"
        data-scroll-label="The Shape of It · Thar"
        data-scroll-sub="Two nights on the dunes"
        className="relative bg-light-surface text-light-on-surface py-section px-gutter-lg md:px-page-margin overflow-hidden"
      >
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-24 right-0 w-[38rem] h-[30rem] rounded-full animate-ambient-breathe"
          style={{
            background:
              'radial-gradient(ellipse at center, rgba(148, 84, 24, 0.09) 0%, transparent 70%)',
          }}
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute bottom-12 -left-24 w-[30rem] h-[26rem] rounded-full animate-ambient-breathe"
          style={{
            animationDelay: '4s',
            background:
              'radial-gradient(ellipse at center, rgba(19, 77, 100, 0.06) 0%, transparent 72%)',
          }}
        />
        <DesertWindRibbons />
        <DesertSandMotes subtle />

        <div className="relative z-10 max-w-6xl mx-auto flex flex-col gap-16 md:gap-24">
          {/* Upper Narrative + Unboxed Route Scroll */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl items-center">
            <div className="lg:col-span-6 flex flex-col gap-gutter-lg">
              <div className="reveal-slow">
                <span className="font-label text-label-sm uppercase text-light-primary tracking-widest">
                  THE SHAPE OF IT
                </span>
              </div>

              <h2
                className="font-display text-display-md-mobile md:text-display-md text-light-on-surface leading-[1.12] text-balance reveal-slow"
                style={{ transitionDelay: '100ms' }}
              >
                Two nights on the dunes,
                <br />
                then back into the living fort.
              </h2>

              <div className="flex flex-col gap-gutter-md font-body text-body-lg text-light-on-surface-variant text-pretty">
                <p
                  className="text-light-on-surface font-medium reveal-slow"
                  style={{ transitionDelay: '180ms' }}
                >
                  Most people see the Thar in four hurried hours. Reth gives it
                  three full days.
                </p>
                <p className="reveal-slow" style={{ transitionDelay: '260ms' }}>
                  You meet us in Jaisalmer at eleven and leave the city behind
                  before noon. For two days, you unpack once at our desert camp
                  — resting through the afternoon sun, sinking into warm sand
                  for Reth Snan at dusk, waking to camels at first light, and
                  dining by lantern light under the Milky Way.
                </p>
                <p className="reveal-slow" style={{ transitionDelay: '340ms' }}>
                  Only on the third morning do we turn back toward the city —
                  first through the desert courtyards of Kanoi village, then
                  inside the yellow sandstone walls of Sonar Qila and Patwon ki
                  Haveli.
                </p>
              </div>

              <div
                className="pt-gutter-xs reveal-slow"
                style={{ transitionDelay: '400ms' }}
              >
                <a
                  href="#timeline"
                  onClick={() => desertAudio.playSoftChime()}
                  className="inline-flex items-center gap-1.5 py-1 border-b border-light-outline-variant font-mono text-mono-sm text-light-primary transition-colors duration-state-change hover:border-light-primary hover:text-light-on-surface whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-light-primary"
                >
                  <span>Day-by-Day Activity Timeline</span>
                  <span aria-hidden="true">↓</span>
                </a>
              </div>
            </div>

            <div
              className="lg:col-span-6 flex flex-col items-center gap-gutter-md reveal-slow"
              style={{ transitionDelay: '180ms' }}
            >
              <div className="w-full max-w-lg">
                {/* Traditional Marwar Weave Top Trim */}
                <svg
                  viewBox="0 0 400 14"
                  className="w-full h-3.5 text-light-primary/45 mb-gutter-sm"
                  aria-hidden="true"
                  preserveAspectRatio="none"
                >
                  <defs>
                    <pattern
                      id="marwar-weave-top"
                      width="20"
                      height="14"
                      patternUnits="userSpaceOnUse"
                    >
                      <path
                        d="M0 7 L10 1 L20 7 L10 13 Z"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="1"
                      />
                      <circle cx="10" cy="7" r="1.4" fill="currentColor" />
                    </pattern>
                  </defs>
                  <rect width="400" height="14" fill="url(#marwar-weave-top)" />
                </svg>

                <div className="relative w-full animate-slow-float">
                  <HeritageImage
                    src={ROUTE_SCROLL_IMAGE}
                    alt="Carved wooden Rajasthani route map tracing Jaisalmer, Sam Dunes, Desert Camp, Kanoi, Sonar Qila, and Patwon ki Haveli"
                    className="w-full h-auto object-contain"
                  />
                  <svg
                    viewBox="0 0 300 400"
                    fill="none"
                    aria-hidden="true"
                    className="absolute inset-0 w-full h-full pointer-events-none"
                  >
                    <path
                      d="M108 134 C145 118, 178 124, 198 130 C215 142, 224 162, 206 184 C180 205, 118 228, 114 268 C112 288, 172 290, 212 272"
                      stroke="#945418"
                      strokeWidth="1.6"
                      strokeLinecap="round"
                      className="animate-route-dash opacity-75"
                    />
                    {ROUTE_STOPS.map((stop) => {
                      const isActive = stop.id === selectedStop.id;
                      return (
                        <g key={stop.id}>
                          {isActive && (
                            <circle
                              cx={stop.cx}
                              cy={stop.cy}
                              r="10"
                              fill="none"
                              stroke={stop.color}
                              strokeWidth="1.5"
                              className="opacity-85"
                            />
                          )}
                          <circle
                            cx={stop.cx}
                            cy={stop.cy}
                            r={isActive ? 6.5 : 5}
                            fill={stop.color}
                            className="animate-waypoint-pulse"
                            style={{ animationDelay: stop.delay }}
                          />
                        </g>
                      );
                    })}
                  </svg>
                </div>

                {/* Traditional Marwar Weave Bottom Trim */}
                <svg
                  viewBox="0 0 400 14"
                  className="w-full h-3.5 text-light-primary/45 mt-gutter-sm"
                  aria-hidden="true"
                  preserveAspectRatio="none"
                >
                  <defs>
                    <pattern
                      id="marwar-weave-bottom"
                      width="20"
                      height="14"
                      patternUnits="userSpaceOnUse"
                    >
                      <path
                        d="M0 7 L10 1 L20 7 L10 13 Z"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="1"
                      />
                      <circle cx="10" cy="7" r="1.4" fill="currentColor" />
                    </pattern>
                  </defs>
                  <rect width="400" height="14" fill="url(#marwar-weave-bottom)" />
                </svg>

                <p className="mt-gutter-sm text-center font-mono text-[11px] uppercase tracking-[0.14em] text-light-primary">
                  MAP BORDER — A TRADITIONAL MARWAR WEAVE, FROM THE DESERT YOU
                  TRAVEL.
                </p>
              </div>

              <div className="w-full max-w-lg pt-gutter-sm flex flex-wrap items-center justify-between gap-gutter-xs border-t border-light-outline-variant">
                <div
                  className="flex flex-wrap items-center gap-1.5"
                  role="group"
                  aria-label="Journey route stops"
                >
                  {ROUTE_STOPS.map((stop, idx) => {
                    const isSelected = stop.id === selectedStop.id;
                    return (
                      <span
                        key={stop.id}
                        className="inline-flex items-center gap-1.5"
                      >
                        <button
                          type="button"
                          onClick={() => handleStopClick(stop.id)}
                          aria-pressed={isSelected}
                          className={`px-2 py-1 font-mono text-mono-sm transition-colors duration-state-change whitespace-nowrap shrink-0 cursor-pointer border-b focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary ${
                            isSelected
                              ? 'text-light-primary border-light-primary'
                              : 'text-light-on-surface-variant border-transparent hover:text-light-primary'
                          }`}
                        >
                          {stop.label}
                        </button>
                        {idx < ROUTE_STOPS.length - 1 && (
                          <span
                            aria-hidden="true"
                            className="text-light-on-surface-variant text-xs"
                          >
                            →
                          </span>
                        )}
                      </span>
                    );
                  })}
                </div>
                <span className="font-display italic text-title-lg text-light-on-surface">
                  {selectedStop.caption}
                </span>
              </div>
            </div>
          </div>

          {/* Wave Journey Band — Smooth Scroll-Coupled Wavy Line & One-by-One Place Reveal */}
          <div ref={waveSectionRef} className="py-8 flex flex-col gap-gutter-lg">
            <div className="flex flex-col md:flex-row md:items-baseline md:justify-between gap-gutter-sm reveal-slow">
              <h3 className="font-display italic text-headline-lg-mobile md:text-headline-lg text-light-on-surface">
                The shape of the journey
              </h3>
              <p className="font-mono text-[11px] sm:text-mono-sm uppercase tracking-[0.18em] text-light-on-surface-variant">
                JAISALMER → THE DUNES → KANOI → THE GOLDEN CITY → JAISALMER
              </p>
            </div>

            <div className="hidden md:block relative">
              <svg
                viewBox="0 0 1140 230"
                className="w-full h-auto overflow-visible"
                role="img"
                aria-label="Wave route across five journey waypoints from Jaisalmer pickup to the desert dunes, Kanoi village, Sonar Qila, and the old city food trail"
              >
                <path
                  d={JOURNEY_WAVE_PATH}
                  fill="none"
                  stroke="#CEB391"
                  strokeWidth="1.6"
                  strokeDasharray="3 7"
                  className="animate-route-dash opacity-35"
                />

                <path
                  ref={wavePathRef}
                  d={JOURNEY_WAVE_PATH}
                  fill="none"
                  stroke="#C48935"
                  strokeWidth="2.8"
                  strokeLinecap="round"
                  style={{
                    strokeDasharray: pathLength,
                    strokeDashoffset: Math.max(0, pathLength * (1 - waveProgress)),
                  }}
                />

                {waveProgress > 0.08 && (
                  <path
                    d={JOURNEY_WAVE_PATH}
                    fill="none"
                    stroke="#F2B863"
                    strokeWidth="2.8"
                    strokeLinecap="round"
                    className="animate-route-dash opacity-55"
                    style={{
                      clipPath: `inset(0 ${Math.max(
                        0,
                        100 - waveProgress * 100
                      )}% 0 0)`,
                    }}
                  />
                )}

                {tipPoint && (
                  <g
                    transform={`translate(${tipPoint.x}, ${tipPoint.y})`}
                    aria-hidden="true"
                  >
                    <circle r="11" fill="#C48935" opacity="0.24" />
                    <circle r="4" fill="#F2B863" />
                  </g>
                )}

                {SHAPE_OF_JOURNEY_STOPS.map((stop) => {
                  const isReached = waveProgress >= stop.threshold;
                  const isSelected = selectedWaveId === stop.id;

                  return (
                    <g
                      key={stop.id}
                      onClick={() => handleWaveStopClick(stop.id)}
                      className="cursor-pointer group"
                      role="button"
                      tabIndex={0}
                      aria-label={stop.label}
                      onKeyDown={(e) => {
                        if (e.key === 'Enter' || e.key === ' ') {
                          e.preventDefault();
                          handleWaveStopClick(stop.id);
                        }
                      }}
                    >
                      <circle cx={stop.x} cy={stop.y} r="26" fill="transparent" />
                      <circle
                        cx={stop.x}
                        cy={stop.y}
                        r={isSelected ? 18 : isReached ? 13 : 4}
                        fill="#C48935"
                        style={{
                          opacity: isSelected ? 0.25 : isReached ? 0.14 : 0,
                          transition:
                            'opacity 500ms ease-out, r 550ms cubic-bezier(0.16, 1, 0.3, 1)',
                        }}
                      />
                      <circle
                        cx={stop.x}
                        cy={stop.y}
                        r={isReached ? 7.5 : 0.5}
                        fill="#26180E"
                        className={isReached ? 'animate-waypoint-pulse' : ''}
                        style={{
                          opacity: isReached ? 1 : 0,
                          transition:
                            'opacity 450ms ease-out, r 500ms cubic-bezier(0.16, 1, 0.3, 1)',
                        }}
                      />
                      <circle
                        cx={stop.x}
                        cy={stop.y}
                        r={isReached ? 3 : 0}
                        fill="#E8AF4E"
                        style={{
                          opacity: isReached ? 1 : 0,
                          transition:
                            'opacity 450ms ease-out 60ms, r 450ms cubic-bezier(0.16, 1, 0.3, 1)',
                        }}
                      />
                      <text
                        x={stop.x}
                        y={stop.y - 22}
                        textAnchor="middle"
                        className="font-mono select-none"
                        fill={isSelected ? '#753E0B' : '#26180E'}
                        style={{
                          fontSize: '13.5px',
                          fontWeight: isSelected ? 600 : 500,
                          opacity: isReached ? 1 : 0,
                          transform: isReached
                            ? 'translateY(0px)'
                            : 'translateY(8px)',
                          transition:
                            'opacity 600ms cubic-bezier(0.22, 1, 0.36, 1), transform 600ms cubic-bezier(0.22, 1, 0.36, 1), fill 300ms ease',
                        }}
                      >
                        {stop.label}
                      </text>
                    </g>
                  );
                })}
              </svg>
            </div>

            <div className="md:hidden relative pl-6 flex flex-col gap-gutter-md">
              <div
                aria-hidden="true"
                className="absolute left-2.5 top-2 bottom-2 w-0.5 bg-light-outline-variant/45"
              />
              <div
                aria-hidden="true"
                className="absolute left-2.5 top-2 bottom-2 w-0.5 bg-[#C48935] origin-top"
                style={{ transform: `scaleY(${Math.max(0.03, waveProgress)})` }}
              />
              {SHAPE_OF_JOURNEY_STOPS.map((stop) => {
                const isReached = waveProgress >= stop.threshold;
                return (
                  <button
                    key={stop.id}
                    type="button"
                    onClick={() => handleWaveStopClick(stop.id)}
                    className="relative text-left py-gutter-xs cursor-pointer"
                  >
                    <span
                      aria-hidden="true"
                      className={`absolute -left-[22px] top-2.5 w-3.5 h-3.5 rounded-full bg-[#26180E] flex items-center justify-center transition-all duration-500 ${
                        isReached ? 'scale-100 opacity-100' : 'scale-50 opacity-0'
                      }`}
                    >
                      <span className="w-1.5 h-1.5 rounded-full bg-[#E8AF4E]" />
                    </span>
                    <span
                      className={`inline-block font-mono text-mono-sm transition-all duration-500 ${
                        isReached
                          ? 'text-light-on-surface opacity-100 translate-x-0'
                          : 'text-light-on-surface-variant opacity-0 translate-x-2'
                      }`}
                    >
                      {stop.label}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* 1. THREE THINGS ARE HELD ONLY FOR YOU — Three Separate Asymmetrical Desert Chapters */}
          <div className="relative flex flex-col gap-16 md:gap-24 pt-6">
            <div className="reveal-slow">
              <span className="font-label text-label-sm uppercase tracking-widest text-light-primary">
                THREE THINGS ARE HELD ONLY FOR YOU
              </span>
            </div>

            {/* Whispering diagonal desert wind trail linking Movement I -> II -> III */}
            <svg
              viewBox="0 0 1100 900"
              preserveAspectRatio="none"
              aria-hidden="true"
              className="hidden md:block pointer-events-none absolute inset-x-0 top-14 bottom-6 w-full h-[calc(100%-4rem)] text-light-primary/20"
              fill="none"
            >
              <path
                d="M 170 80 C 320 260, 740 240, 560 450 C 420 610, 760 660, 920 820"
                stroke="currentColor"
                strokeWidth="1.5"
                strokeDasharray="5 8"
                className="animate-route-dash"
              />
            </svg>

            {/* Movement I — Left-anchored dusk horizon with singing bowl ripple aura */}
            <article className="relative z-10 max-w-4xl md:mr-auto flex flex-col md:flex-row items-center gap-8 md:gap-12 reveal-slow">
              <div className="relative w-64 sm:w-72 shrink-0 flex items-center justify-center">
                <svg
                  viewBox="0 0 280 320"
                  aria-hidden="true"
                  className="pointer-events-none absolute -inset-5 w-[calc(100%+2.5rem)] h-[calc(100%+2.5rem)] text-light-primary/25"
                  fill="none"
                >
                  <circle
                    cx="140"
                    cy="170"
                    r="128"
                    stroke="currentColor"
                    strokeWidth="1"
                    className="animate-bowl-ripple"
                  />
                  <circle
                    cx="140"
                    cy="170"
                    r="102"
                    stroke="currentColor"
                    strokeWidth="0.9"
                    strokeDasharray="3 6"
                    className="animate-slow-orbit"
                  />
                </svg>
                <div className="w-full h-80 overflow-hidden palace-dome animate-slow-float">
                  <HeritageImage
                    src={IMAGES.rethSnaanBowls}
                    alt="Brass singing bowls resting on woven mats beside sun-warmed Thar dunes"
                    className="w-full h-full object-cover scroll-image-warmth transition-transform duration-dune-drift ease-out hover:scale-105"
                  />
                </div>
              </div>

              <div className="flex flex-col gap-gutter-md text-center md:text-left">
                <div className="flex items-baseline justify-center md:justify-start gap-4">
                  <span className="font-display italic text-[68px] leading-none text-light-primary/25 select-none">
                    {HELD_FOR_YOU[0].numeral}
                  </span>
                  <span className="font-mono text-mono-sm uppercase tracking-widest text-light-primary">
                    Dusk on Warm Sand
                  </span>
                </div>
                <h4 className="font-display text-headline-lg-mobile md:text-[36px] text-light-on-surface leading-tight">
                  {HELD_FOR_YOU[0].title}
                </h4>
                <p className="font-body text-body-lg text-light-on-surface-variant leading-relaxed max-w-md">
                  {HELD_FOR_YOU[0].description}
                </p>
                {HELD_FOR_YOU[0].soundType && HELD_FOR_YOU[0].soundLabel && (
                  <div>
                    <button
                      type="button"
                      onClick={() =>
                        handlePlaySound('held-I', HELD_FOR_YOU[0].soundType!)
                      }
                      className={`inline-flex items-center gap-2 py-1 border-b font-mono text-mono-sm transition-colors duration-state-change whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary ${
                        playingSound === 'held-I'
                          ? 'text-light-primary border-light-primary font-semibold'
                          : 'text-light-primary/85 border-light-outline-variant hover:text-light-primary hover:border-light-primary'
                      }`}
                    >
                      <span>♪</span>
                      <span>
                        {playingSound === 'held-I'
                          ? 'Resonating...'
                          : HELD_FOR_YOU[0].soundLabel}
                      </span>
                    </button>
                  </div>
                )}
              </div>
            </article>

            {/* Movement II — Center-stage night crest under constellation arcs */}
            <article
              className="relative z-10 max-w-2xl md:mx-auto flex flex-col items-center text-center gap-gutter-lg reveal-slow"
              style={{ transitionDelay: '160ms' }}
            >
              <div className="relative flex items-center justify-center">
                <svg
                  viewBox="0 0 420 260"
                  aria-hidden="true"
                  className="pointer-events-none hidden sm:block absolute -inset-x-16 top-2 w-[calc(100%+8rem)] h-64 text-light-primary/35"
                  fill="none"
                >
                  <path
                    d="M 14 140 Q 210 -10 406 140"
                    stroke="currentColor"
                    strokeWidth="0.9"
                    strokeDasharray="2 6"
                  />
                  <circle cx="48" cy="95" r="2.5" fill="#945418" className="animate-waypoint-pulse" />
                  <circle
                    cx="210"
                    cy="24"
                    r="3"
                    fill="#945418"
                    className="animate-waypoint-pulse"
                    style={{ animationDelay: '0.9s' }}
                  />
                  <circle
                    cx="372"
                    cy="95"
                    r="2.5"
                    fill="#945418"
                    className="animate-waypoint-pulse"
                    style={{ animationDelay: '1.7s' }}
                  />
                </svg>

                <div
                  className="w-72 sm:w-80 h-80 overflow-hidden palace-dome animate-slow-float"
                  style={{ animationDelay: '1.2s' }}
                >
                  <HeritageImage
                    src={IMAGES.bhavaiStargazing}
                    alt="Manganiyar folk music around firelight beneath the Thar Milky Way"
                    className="w-full h-full object-cover scroll-image-warmth transition-transform duration-dune-drift ease-out hover:scale-105"
                  />
                </div>
              </div>

              <div className="flex flex-col items-center gap-gutter-sm">
                <div className="flex items-baseline gap-3">
                  <span className="font-display italic text-[68px] leading-none text-light-primary/25 select-none">
                    {HELD_FOR_YOU[1].numeral}
                  </span>
                  <span className="font-mono text-mono-sm uppercase tracking-widest text-light-tertiary">
                    Firelight &amp; Dark Sky
                  </span>
                </div>
                <h4 className="font-display text-headline-lg-mobile md:text-[36px] text-light-on-surface leading-tight max-w-lg">
                  {HELD_FOR_YOU[1].title}
                </h4>
                <p className="font-body text-body-lg text-light-on-surface-variant leading-relaxed max-w-lg">
                  {HELD_FOR_YOU[1].description}
                </p>
                {HELD_FOR_YOU[1].soundType && HELD_FOR_YOU[1].soundLabel && (
                  <div className="pt-1">
                    <button
                      type="button"
                      onClick={() =>
                        handlePlaySound('held-II', HELD_FOR_YOU[1].soundType!)
                      }
                      className={`inline-flex items-center gap-2 py-1 border-b font-mono text-mono-sm transition-colors duration-state-change whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary ${
                        playingSound === 'held-II'
                          ? 'text-light-primary border-light-primary font-semibold'
                          : 'text-light-primary/85 border-light-outline-variant hover:text-light-primary hover:border-light-primary'
                      }`}
                    >
                      <span>♪</span>
                      <span>
                        {playingSound === 'held-II'
                          ? 'Resonating...'
                          : HELD_FOR_YOU[1].soundLabel}
                      </span>
                    </button>
                  </div>
                )}
              </div>
            </article>

            {/* Movement III — Right-anchored return through Kanoi village into Sonar Qila */}
            <article
              className="relative z-10 max-w-4xl md:ml-auto flex flex-col-reverse md:flex-row items-center gap-8 md:gap-12 reveal-slow"
              style={{ transitionDelay: '220ms' }}
            >
              <div className="flex flex-col gap-gutter-md text-center md:text-right md:items-end">
                <div className="flex items-baseline justify-center md:justify-end gap-4">
                  <span className="font-mono text-mono-sm uppercase tracking-widest text-light-primary">
                    Mud Courtyards &amp; Living Fort
                  </span>
                  <span className="font-display italic text-[68px] leading-none text-light-primary/25 select-none">
                    {HELD_FOR_YOU[2].numeral}
                  </span>
                </div>
                <h4 className="font-display text-headline-lg-mobile md:text-[36px] text-light-on-surface leading-tight">
                  {HELD_FOR_YOU[2].title}
                </h4>
                <p className="font-body text-body-lg text-light-on-surface-variant leading-relaxed max-w-md">
                  {HELD_FOR_YOU[2].description}
                </p>
              </div>

              <div className="relative w-64 sm:w-72 shrink-0 flex items-center justify-center">
                <svg
                  viewBox="0 0 280 320"
                  aria-hidden="true"
                  className="pointer-events-none absolute -inset-4 w-[calc(100%+2rem)] h-[calc(100%+2rem)] text-light-primary/25"
                  fill="none"
                >
                  <path
                    d="M 24 300 V 140 C 24 72, 90 48, 140 16 C 190 48, 256 72, 256 140 V 300"
                    stroke="currentColor"
                    strokeWidth="1"
                    strokeDasharray="4 6"
                  />
                </svg>
                <div
                  className="w-full h-80 overflow-hidden palace-dome animate-slow-float"
                  style={{ animationDelay: '2.2s' }}
                >
                  <HeritageImage
                    src={IMAGES.kanoiVillage}
                    alt="Mud-plastered desert courtyard in Kanoi village on the way back to Sonar Qila"
                    className="w-full h-full object-cover scroll-image-warmth transition-transform duration-dune-drift ease-out hover:scale-105"
                  />
                </div>
              </div>
            </article>
          </div>
        </div>
      </section>

      {/* Seamless Dune Transition into Section 2 */}
      <div className="bg-light-surface relative leading-none">
        <div className="max-w-6xl mx-auto px-gutter-lg md:px-page-margin flex justify-end pb-gutter-xs">
          <span className="font-mono text-mono-sm uppercase tracking-widest text-light-primary">
            ✦ {activeBeat.verb} · {activeBeat.title}
          </span>
        </div>
        <svg
          viewBox="0 0 1440 64"
          preserveAspectRatio="none"
          className={`w-full h-10 md:h-14 transition-colors duration-1000 ease-out ${sky.fill}`}
          aria-hidden="true"
        >
          <path d="M0,36 C320,68 620,6 960,42 C1180,64 1340,22 1440,34 L1440,64 L0,64 Z" />
        </svg>
      </div>

      {/* 2. THE EVENING THAT CARRIES IT — Sticky Celestial Dusk-to-Starlight Panorama with Gummat Silhouette */}
      <section
        id="experiences"
        data-scroll-label="The Evening That Carries It"
        data-scroll-sub="From warm sand to starlight"
        className={`relative ${sky.bg} ${
          sky.nocturnal ? 'text-dark-on-surface' : 'text-light-on-surface'
        } py-section px-gutter-lg md:px-page-margin overflow-x-clip transition-colors duration-1000 ease-out`}
      >
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 transition-opacity duration-1000 ease-out"
          style={{ background: sky.glow }}
        />

        {/* Beat 0 & 1: Warm afternoon sand grains & harmonic sound breathing */}
        <div
          className={`transition-opacity duration-1000 ${
            activeBeatIdx <= 1 ? 'opacity-100' : 'opacity-0'
          }`}
        >
          <DesertSandMotes subtle />
        </div>

        {/* Beat 1 (Sound Bathing): Soft concentric acoustic resonance waves */}
        <div
          aria-hidden="true"
          className={`pointer-events-none absolute inset-0 flex items-center justify-center transition-opacity duration-1000 ${
            activeBeatIdx === 1 ? 'opacity-100' : 'opacity-0'
          }`}
        >
          <svg
            viewBox="0 0 600 600"
            className="w-[38rem] h-[38rem] text-light-primary/15"
            fill="none"
          >
            <circle cx="300" cy="300" r="170" stroke="currentColor" strokeWidth="1" className="animate-bowl-ripple" />
            <circle
              cx="300"
              cy="300"
              r="235"
              stroke="currentColor"
              strokeWidth="0.9"
              className="animate-bowl-ripple"
              style={{ animationDelay: '1.8s' }}
            />
          </svg>
        </div>

        {/* Beat 2 (Bhavai & Folk Dance): Rising campfire ember sparks */}
        <div
          className={`transition-opacity duration-1000 ${
            activeBeatIdx === 2 ? 'opacity-100' : 'opacity-0'
          }`}
        >
          <CampfireEmbers />
        </div>

        {/* Beat 2 & 3: Starlight & Milky Way shooting star */}
        <div
          className={`transition-opacity duration-1000 ${
            sky.nocturnal ? 'opacity-100' : 'opacity-0'
          }`}
        >
          <StarlightMotes showShootingStar={activeBeatIdx === 3} />
        </div>

        <div className="relative z-10 max-w-6xl mx-auto flex flex-col gap-12 md:gap-16">
          {/* Narrative Opening */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-gutter-lg items-end">
            <div className="lg:col-span-7 flex flex-col gap-gutter-md">
              <div className="reveal-slow">
                <span
                  className={`font-label text-label-sm uppercase tracking-widest transition-colors duration-700 ${
                    sky.nocturnal ? 'text-dark-primary' : 'text-light-primary'
                  }`}
                >
                  THE EVENING THAT CARRIES IT
                </span>
              </div>

              <h2
                className="font-display text-display-md-mobile md:text-display-md leading-[1.12] text-balance reveal-slow"
                style={{ transitionDelay: '100ms' }}
              >
                Four unhurried hours from sun-warmed sand to starlight.
              </h2>
            </div>

            <div className="lg:col-span-5">
              <p
                className={`font-body text-body-lg text-pretty transition-colors duration-700 reveal-slow ${
                  sky.nocturnal
                    ? 'text-dark-on-surface-variant'
                    : 'text-light-on-surface-variant'
                }`}
                style={{ transitionDelay: '180ms' }}
              >
                Every journey Aaroh builds has one centre of gravity. On Reth,
                it is the transition from late-afternoon heat to deep desert
                night — no stage lights, no speakers, and nowhere else to be.
              </p>
            </div>
          </div>

          {/* Interactive Twilight Horizon Arc + Sticky Gummat (Palace-Dome) Stage */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
            <div className="hidden lg:flex lg:col-span-6 lg:sticky lg:top-16 lg:min-h-[calc(100vh-6rem)] flex-col items-center justify-center gap-gutter-md">
              <div className="w-full max-w-md">
                <svg
                  viewBox="0 0 400 106"
                  className="w-full h-auto overflow-visible"
                  role="tablist"
                  aria-label="Evening progression"
                >
                  <path
                    d="M 48 74 Q 200 10 352 74"
                    fill="none"
                    stroke={sky.nocturnal ? '#59402B' : '#CEB391'}
                    strokeWidth="1.5"
                    strokeDasharray="3 5"
                  />

                  <g
                    style={{
                      transform: `translate(${sky.arcPos.x}px, ${sky.arcPos.y}px)`,
                      transition: 'transform 700ms cubic-bezier(0.22, 1, 0.36, 1)',
                    }}
                    aria-hidden="true"
                  >
                    <circle r="15" fill={sky.orbColor} opacity="0.2" />
                    <circle r="6" fill={sky.orbColor} />
                  </g>

                  {EVENING_CARRIES_BEATS.map((beat, idx) => {
                    const pos = EVENING_SKY_THEME[idx].arcPos;
                    const isCurrent = idx === activeBeatIdx;
                    return (
                      <g
                        key={beat.id}
                        onClick={() => handleBeatJump(idx)}
                        className="cursor-pointer"
                        role="tab"
                        aria-selected={isCurrent}
                        tabIndex={0}
                        onKeyDown={(e) => {
                          if (e.key === 'Enter' || e.key === ' ') {
                            e.preventDefault();
                            handleBeatJump(idx);
                          }
                        }}
                      >
                        <circle cx={pos.x} cy={pos.y} r="20" fill="transparent" />
                        <circle
                          cx={pos.x}
                          cy={pos.y}
                          r={isCurrent ? 4 : 3}
                          fill={
                            isCurrent
                              ? sky.orbColor
                              : sky.nocturnal
                              ? '#9C7E62'
                              : '#8A6D51'
                          }
                        />
                        <text
                          x={pos.x}
                          y={pos.y + 24}
                          textAnchor="middle"
                          className="font-display italic select-none"
                          fill={
                            isCurrent
                              ? sky.nocturnal
                                ? '#F2B863'
                                : '#753E0B'
                              : sky.nocturnal
                              ? '#D9C2A7'
                              : '#543B27'
                          }
                          style={{
                            fontSize: isCurrent ? '16px' : '14px',
                            opacity: isCurrent ? 1 : 0.6,
                            transition: 'opacity 300ms ease, fill 500ms ease',
                          }}
                        >
                          {beat.verb}
                        </text>
                      </g>
                    );
                  })}
                </svg>
              </div>

              {/* Signature Gummat (Palace Dome) Image Silhouette matching Desert Camp */}
              <div className="relative w-full max-w-lg h-80 md:h-96 overflow-hidden palace-dome animate-slow-float">
                {EVENING_CARRIES_BEATS.map((beat, idx) => {
                  const isCurrent = idx === activeBeatIdx;
                  return (
                    <div
                      key={beat.id}
                      aria-hidden={!isCurrent}
                      className={`absolute inset-0 transition-all duration-1000 ease-out ${
                        isCurrent
                          ? 'opacity-100 scale-100'
                          : 'opacity-0 scale-105 pointer-events-none'
                      }`}
                    >
                      <HeritageImage
                        src={beat.image}
                        alt={beat.alt}
                        className="w-full h-full object-cover scroll-image-warmth"
                      />
                    </div>
                  );
                })}
              </div>

              <span
                className={`font-display italic text-headline-md transition-colors duration-700 ${
                  sky.nocturnal ? 'text-dark-primary' : 'text-light-primary'
                }`}
              >
                {activeBeat.title}
              </span>
            </div>

            <div className="lg:col-span-6 flex flex-col gap-16 lg:gap-12 py-4 lg:py-[16vh]">
              {EVENING_CARRIES_BEATS.map((beat, idx) => {
                const isCurrent = idx === activeBeatIdx;
                const soundKey = `evening-${beat.id}`;
                const isPlaying = playingSound === soundKey;

                return (
                  <article
                    key={beat.id}
                    ref={(el) => {
                      beatRefs.current[idx] = el;
                    }}
                    data-beat-index={idx}
                    onClick={() => handleBeatJump(idx)}
                    className={`group lg:min-h-[54vh] flex flex-col items-center justify-center text-center gap-gutter-md cursor-pointer transition-all duration-700 ease-out ${
                      isCurrent
                        ? 'opacity-100 scale-100'
                        : 'lg:opacity-35 lg:scale-95 hover:lg:opacity-75'
                    }`}
                  >
                    {/* Mobile Gummat (Palace Dome) Image */}
                    <div className="lg:hidden relative w-full max-w-md mx-auto h-72 overflow-hidden palace-dome">
                      <HeritageImage
                        src={beat.image}
                        alt={beat.alt}
                        className="w-full h-full object-cover scroll-image-warmth"
                      />
                    </div>

                    <div className="flex items-center justify-center gap-gutter-md">
                      <span
                        className={`font-display italic text-headline-lg transition-colors duration-700 ${
                          sky.nocturnal ? 'text-dark-primary' : 'text-light-primary'
                        }`}
                      >
                        {beat.verb}
                      </span>
                    </div>

                    <h3 className="font-display text-display-md-mobile md:text-[38px] leading-tight">
                      {beat.title}
                    </h3>

                    <p
                      className={`font-body text-body-lg leading-relaxed max-w-lg transition-colors duration-700 ${
                        sky.nocturnal
                          ? 'text-dark-on-surface-variant'
                          : 'text-light-on-surface-variant'
                      }`}
                    >
                      {beat.description}
                    </p>

                    {beat.soundType && beat.soundLabel && (
                      <div className="pt-1">
                        <button
                          type="button"
                          onClick={(e) => {
                            e.stopPropagation();
                            handlePlaySound(soundKey, beat.soundType!);
                          }}
                          className={`inline-flex items-center gap-2 py-1 border-b font-mono text-mono-sm transition-colors duration-state-change whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 ${
                            sky.nocturnal
                              ? `focus-visible:outline-dark-primary ${
                                  isPlaying
                                    ? 'text-dark-primary border-dark-primary font-semibold'
                                    : 'text-dark-primary/90 border-dark-outline-variant hover:text-dark-primary hover:border-dark-primary'
                                }`
                              : `focus-visible:outline-light-primary ${
                                  isPlaying
                                    ? 'text-light-primary border-light-primary font-semibold'
                                    : 'text-light-primary/85 border-light-outline-variant hover:text-light-primary hover:border-light-primary'
                                }`
                          }`}
                        >
                          <span>♪</span>
                          <span>
                            {isPlaying ? 'Resonating...' : beat.soundLabel}
                          </span>
                        </button>
                      </div>
                    )}
                  </article>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* Dawn Breaking Dune Wave into Day-by-Day Story */}
      <div
        className={`${sky.bg} relative leading-none transition-colors duration-1000 ease-out`}
      >
        <div className="max-w-6xl mx-auto px-gutter-lg md:px-page-margin flex justify-start pb-gutter-xs">
          <span
            className={`font-mono text-mono-sm uppercase tracking-widest transition-colors duration-700 ${
              sky.nocturnal ? 'text-dark-primary' : 'text-light-primary'
            }`}
          >
            ✦ Jaisalmer → Sam Dunes → Kanoi → Sonar Qila
          </span>
        </div>
        <svg
          viewBox="0 0 1440 64"
          preserveAspectRatio="none"
          className="w-full h-10 md:h-14 fill-light-surface-container"
          aria-hidden="true"
        >
          <path d="M0,28 C260,64 580,8 920,44 C1160,66 1320,18 1440,38 L1440,64 L0,64 Z" />
        </svg>
      </div>
    </>
  );
}

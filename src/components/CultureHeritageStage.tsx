import { useEffect, useRef, useState } from 'react';
import { desertAudio } from '../audio/desertAudio';
import { IMAGES } from '../data/journeyData';
import { HeritageImage } from './HeritageImage';
import { CampfireEmbers, DesertSandMotes } from './PageAtmosphere';

interface CultureAct {
  id: string;
  numeral: string;
  shortLabel: string;
  eraTag: string;
  hindiTag: string;
  title: string;
  poeticLine: string;
  story: string;
  image: string;
  alt: string;
  hasFolkAudio?: boolean;
}

const CULTURE_ACTS: CultureAct[] = [
  {
    id: 'sonar-qila',
    numeral: '01',
    shortLabel: 'Sonar Qila',
    eraTag: '1156 AD · Living Fort',
    hindiTag: 'स्वर्ण नगरी · सोनार किला',
    title: 'The Golden City & Patwon ki Haveli',
    poeticLine: 'Nine hundred years of honeyed sandstone breathing in desert light.',
    story:
      'Walk through Kanoi’s sandstone courtyards, ascend Rawal Jaisal’s living fort where four thousand residents still call ancient lanes home, and trace merchant filigree carved into yellow limestone balconies.',
    image: IMAGES.sonarQila,
    alt: 'Golden sandstone carvings of Patwon ki Haveli and Sonar Qila in Jaisalmer',
  },
  {
    id: 'bhavai-folk',
    numeral: '02',
    shortLabel: 'Bhavai Folk Dance',
    eraTag: 'Bhavai · Manganiyar',
    hindiTag: 'भवाई और मांगणियार',
    title: 'Firelight Equilibrium & Desert Ballads',
    poeticLine: 'Five stacked brass matkas poised on the edge of song and flame.',
    story:
      'As desert embers lift into cool evening air, Bhavai dancers glide gracefully balancing brass pots while Manganiyar elders bow unamplified kamaicha strings and snap wooden khartal rhythms.',
    image: IMAGES.bhavaiDance,
    alt: 'Rajasthani Bhavai folk dancer balancing brass pots by firelight in Jaisalmer',
    hasFolkAudio: true,
  },
  {
    id: 'safari-run',
    numeral: '03',
    shortLabel: 'Dune Safari Run',
    eraTag: 'Sam Ridges · 4x4 Track',
    hindiTag: 'रेत सफारी · सम के टीले',
    title: 'Cresting the Golden Wave in Open 4x4',
    poeticLine: 'Warm sand curling beneath rolling tires along the sunset spine.',
    story:
      'Leave paved roads behind as our open-top 4x4 climbs steep wind-sculpted ridges — sweeping past wild ker shrubs and rippled crests until only unbroken horizon remains.',
    image: IMAGES.jeepSafari,
    alt: 'Open-top 4x4 desert safari crossing golden sand dunes near Jaisalmer',
  },
];

const CHAPTER_ANCHORS = [0.08, 0.5, 0.88] as const;

export function CultureHeritageStage() {
  const sectionRef = useRef<HTMLElement | null>(null);
  const trackRef = useRef<HTMLDivElement | null>(null);
  const [revealed, setRevealed] = useState(false);
  const [activeIndex, setActiveIndex] = useState(0);
  const [scrollRatio, setScrollRatio] = useState(0);
  const [folkAudioOn, setFolkAudioOn] = useState(false);

  // Lazy-load / sandstone mist reveal on viewport entry
  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;

    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (prefersReduced) {
      setRevealed(true);
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          setRevealed(true);
          observer.disconnect();
        }
      },
      { threshold: 0.08 }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  // Scroll-driven 1-by-1 progression across all 3 topics
  useEffect(() => {
    let rafId = 0;

    const syncFromScroll = () => {
      const track = trackRef.current;
      if (track) {
        const rect = track.getBoundingClientRect();
        const vh = window.innerHeight || 800;
        const stickyOffset = vh >= 768 ? 56 : 40;
        const scrollableSpan = Math.max(1, rect.height - (vh - stickyOffset));
        const progressed = Math.min(
          1,
          Math.max(0, (stickyOffset - rect.top) / scrollableSpan)
        );
        setScrollRatio(progressed);

        const nextIdx =
          progressed >= 0.67 ? 2 : progressed >= 0.34 ? 1 : 0;
        setActiveIndex(nextIdx);
      }
      rafId = 0;
    };

    const onScroll = () => {
      if (!rafId) {
        rafId = window.requestAnimationFrame(syncFromScroll);
      }
    };

    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll, { passive: true });
    syncFromScroll();

    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
      if (rafId) window.cancelAnimationFrame(rafId);
    };
  }, []);

  const activeAct = CULTURE_ACTS[activeIndex];

  function handleSelectAct(index: number) {
    setActiveIndex(index);
    const track = trackRef.current;
    if (!track) return;

    const rect = track.getBoundingClientRect();
    const vh = window.innerHeight || 800;
    const stickyOffset = vh >= 768 ? 56 : 40;
    const scrollableSpan = Math.max(1, rect.height - (vh - stickyOffset));
    const trackAbsTop = window.scrollY + rect.top;
    const targetScrollY =
      trackAbsTop - stickyOffset + scrollableSpan * CHAPTER_ANCHORS[index];

    window.scrollTo({
      top: Math.max(0, targetScrollY),
      behavior: 'smooth',
    });
  }

  function handleToggleFolkAudio() {
    desertAudio.playKamaichaNote();
    setFolkAudioOn(true);
    window.setTimeout(() => setFolkAudioOn(false), 1800);
  }

  return (
    <section
      ref={sectionRef}
      id="culture-heritage"
      data-scroll-label="Culture & Folk Dance"
      data-scroll-sub="Jaisalmer · Rajasthan"
      className="relative overflow-x-clip pt-section pb-gutter-xl bg-light-surface-container-low text-light-on-surface"
    >
      {/* Preserved Header Block */}
      <div className="relative z-10 px-gutter-lg md:px-page-margin pb-gutter-xl">
        <div className="max-w-3xl mx-auto text-center flex flex-col items-center gap-gutter-sm reveal-slow">
          <div className="flex items-center gap-gutter-md">
            <span className="w-10 h-px bg-light-outline" />
            <span className="font-label text-label-sm uppercase tracking-widest text-light-primary">
              Culture &amp; Heritage · लोक नृत्य और स्वर्ण नगरी
            </span>
            <span className="w-10 h-px bg-light-outline" />
          </div>
          <h2 className="font-display text-display-md-mobile md:text-display-md text-balance text-light-on-surface">
            Living sandstone &amp; the folk rhythms of Jaisalmer.
          </h2>
          <p className="font-body text-body-lg text-pretty text-light-on-surface-variant">
            From the 1156 AD ramparts of Sonar Qila and the carved{' '}
            <em>jharokhas</em> of Patwon ki Haveli to Bhavai dancers balancing
            brass pots by firelight — Rajasthan’s desert heritage is lived, not
            staged.
          </p>
        </div>
      </div>

      {/* Scroll-Pinned 3-Chapter Cultural Horizon Track */}
      <div
        ref={trackRef}
        className="relative min-h-[215vh] md:min-h-[245vh]"
      >
        <div
          className={`sticky top-10 md:top-14 min-h-[calc(100vh-4rem)] flex flex-col justify-center py-gutter-lg transition-all duration-[1100ms] ease-out ${
            revealed
              ? 'opacity-100 blur-0 translate-y-0 scale-100'
              : 'opacity-0 blur-md translate-y-6 scale-[0.985]'
          }`}
        >
          {/* Atmospheric Sensory Layer per Act */}
          {activeAct.id === 'bhavai-folk' ? (
            <CampfireEmbers />
          ) : (
            <DesertSandMotes subtle />
          )}

          {/* Full-Width Living Thar Horizon Panorama Canvas */}
          <div className="relative w-full py-gutter-md md:py-gutter-lg overflow-hidden">
            {/* Foreground Undulating Sand Dune Ridge Track (gently parallax-shifted by scroll) */}
            <svg
              viewBox="0 0 1440 240"
              preserveAspectRatio="none"
              aria-hidden="true"
              className="pointer-events-none absolute inset-x-0 bottom-0 w-[108%] -left-[4%] h-40 md:h-52 text-[#DFC59F] transition-transform duration-300 ease-out"
              style={{ transform: `translate3d(${-scrollRatio * 4}%, 0, 0)` }}
            >
              <path
                d="M0,152 C240,86 480,176 740,114 C980,58 1220,148 1440,94 L1440,240 L0,240 Z"
                fill="currentColor"
                fillOpacity="0.5"
              />
              <path
                d="M0,186 C310,124 620,206 940,146 C1170,104 1320,162 1440,136 L1440,240 L0,240 Z"
                fill="currentColor"
                fillOpacity="0.85"
              />
            </svg>

            <div className="relative z-10 max-w-6xl mx-auto px-gutter-lg md:px-page-margin grid grid-cols-1 lg:grid-cols-12 items-center gap-gutter-lg md:gap-gutter-xl">
              {/* Left Editorial Story + Live Animated Heritage Figure */}
              <div className="lg:col-span-5 flex flex-col gap-gutter-sm md:gap-gutter-md text-center lg:text-left items-center lg:items-start">
                <div className="flex items-center gap-gutter-sm">
                  <span className="font-mono text-mono-sm uppercase tracking-widest text-light-primary">
                    Chapter {activeAct.numeral} of 03 · {activeAct.eraTag}
                  </span>
                </div>

                <span className="font-devanagari text-title-md text-light-primary/85">
                  {activeAct.hindiTag}
                </span>

                <h3
                  key={activeAct.id}
                  className="font-display text-headline-lg-mobile md:text-headline-lg text-balance text-light-on-surface transition-opacity duration-500"
                >
                  {activeAct.title}
                </h3>

                <p className="font-display italic text-title-md text-pretty text-light-primary">
                  “{activeAct.poeticLine}”
                </p>

                <p className="font-body text-body-md text-pretty max-w-md text-light-on-surface-variant">
                  {activeAct.story}
                </p>

                {activeAct.hasFolkAudio && (
                  <button
                    type="button"
                    onClick={handleToggleFolkAudio}
                    className="mt-1 inline-flex items-center gap-2 border-b border-light-primary pb-0.5 font-mono text-mono-sm uppercase tracking-wider text-light-primary hover:opacity-75 transition-opacity whitespace-nowrap shrink-0 cursor-pointer"
                  >
                    <span>
                      {folkAudioOn ? '♪ Kamaicha Strings Resonating…' : '♪ Hear Kamaicha & Khartal'}
                    </span>
                  </button>
                )}

                {/* Dedicated Living Animation Emblem per Act */}
                <div className="w-full max-w-sm pt-gutter-xs" aria-hidden="true">
                  {activeAct.id === 'sonar-qila' && (
                    <svg viewBox="0 0 320 96" className="w-full h-24 overflow-visible">
                      <path
                        d="M12,86 L12,48 L24,48 L24,56 L36,56 L36,44 L54,44 L54,56 L68,56 L68,36 Q84,20 100,36 L100,56 L118,56 L118,46 L136,46 L136,58 L156,58 L156,30 Q176,10 196,30 L196,58 L216,58 L216,44 L236,44 L236,56 L254,56 L254,46 L278,46 L278,86 Z"
                        fill="#753E0B"
                        fillOpacity="0.16"
                        stroke="#753E0B"
                        strokeOpacity="0.45"
                        strokeWidth="1.2"
                      />
                      <g className="animate-fort-swallow" stroke="#753E0B" strokeWidth="1.4" fill="none">
                        <path d="M90,26 Q96,19 102,25 Q108,19 114,26" />
                        <path d="M128,18 Q133,12 138,17 Q143,12 148,18" />
                      </g>
                      <circle cx="246" cy="24" r="10" fill="#F2B863" fillOpacity="0.45" />
                    </svg>
                  )}

                  {activeAct.id === 'bhavai-folk' && (
                    <svg viewBox="0 0 320 112" className="w-full h-28 overflow-visible">
                      <ellipse cx="160" cy="96" rx="74" ry="12" fill="#F2B863" fillOpacity="0.22" />
                      <g className="animate-bhavai-sway">
                        <path
                          d="M160,54 L132,96 Q160,104 188,96 Z"
                          fill="#753E0B"
                          fillOpacity="0.72"
                        />
                        <path
                          d="M160,54 L160,40 M160,44 Q142,38 134,46 M160,44 Q178,38 186,46"
                          stroke="#753E0B"
                          strokeWidth="2.4"
                          strokeLinecap="round"
                          fill="none"
                        />
                        <circle cx="160" cy="34" r="4.5" fill="#753E0B" />
                        <g className="animate-matka-balance">
                          <ellipse cx="160" cy="27" rx="5.5" ry="3.2" fill="#C97D28" />
                          <ellipse cx="160" cy="21.5" rx="4.8" ry="2.8" fill="#E39B3E" />
                          <ellipse cx="160" cy="16.5" rx="4.1" ry="2.5" fill="#C97D28" />
                          <ellipse cx="160" cy="12" rx="3.4" ry="2.1" fill="#F2B863" />
                          <ellipse cx="160" cy="8.2" rx="2.5" ry="1.7" fill="#C97D28" />
                        </g>
                      </g>
                      <path
                        d="M42,82 Q72,72 102,82 T124,82"
                        stroke="#753E0B"
                        strokeOpacity="0.35"
                        strokeWidth="1.2"
                        strokeDasharray="3 5"
                        fill="none"
                      />
                      <path
                        d="M198,82 Q228,72 258,82 T284,82"
                        stroke="#753E0B"
                        strokeOpacity="0.35"
                        strokeWidth="1.2"
                        strokeDasharray="3 5"
                        fill="none"
                      />
                    </svg>
                  )}

                  {activeAct.id === 'safari-run' && (
                    <svg viewBox="0 0 340 104" className="w-full h-24 overflow-visible">
                      <path
                        d="M0,84 Q78,62 156,78 T340,70"
                        fill="none"
                        stroke="#753E0B"
                        strokeOpacity="0.36"
                        strokeWidth="2"
                        strokeDasharray="6 6"
                      />
                      <circle
                        cx="126"
                        cy="66"
                        r="5"
                        fill="#C98A4B"
                        fillOpacity="0.45"
                        className="animate-dust-cloud"
                      />
                      <circle
                        cx="116"
                        cy="68"
                        r="7"
                        fill="#C98A4B"
                        fillOpacity="0.35"
                        style={{ animationDelay: '0.7s' }}
                        className="animate-dust-cloud"
                      />
                      <circle
                        cx="132"
                        cy="63"
                        r="4"
                        fill="#F2B863"
                        fillOpacity="0.45"
                        style={{ animationDelay: '1.3s' }}
                        className="animate-dust-cloud"
                      />
                      <g className="animate-safari-drive">
                        <path
                          d="M142,60 L142,46 L176,46 L186,33 L210,33 L218,46 L236,48 L236,60 Z"
                          fill="#753E0B"
                          fillOpacity="0.86"
                        />
                        <path
                          d="M150,46 L154,32 L185,32"
                          fill="none"
                          stroke="#753E0B"
                          strokeWidth="2"
                          strokeLinecap="round"
                        />
                        <polygon
                          points="237,51 284,42 284,62"
                          fill="#F2B863"
                          fillOpacity="0.28"
                        />
                        <g className="animate-wheel-spin">
                          <circle cx="160" cy="61" r="9.5" fill="#2A1D12" />
                          <circle cx="160" cy="61" r="4.5" fill="#F2B863" />
                          <line x1="160" y1="53" x2="160" y2="69" stroke="#F6EBDC" strokeWidth="1.2" />
                          <line x1="152" y1="61" x2="168" y2="61" stroke="#F6EBDC" strokeWidth="1.2" />
                        </g>
                        <g className="animate-wheel-spin">
                          <circle cx="218" cy="61" r="9.5" fill="#2A1D12" />
                          <circle cx="218" cy="61" r="4.5" fill="#F2B863" />
                          <line x1="218" y1="53" x2="218" y2="69" stroke="#F6EBDC" strokeWidth="1.2" />
                          <line x1="210" y1="61" x2="226" y2="61" stroke="#F6EBDC" strokeWidth="1.2" />
                        </g>
                      </g>
                    </svg>
                  )}
                </div>
              </div>

              {/* Right Focal Unboxed Gummat (.palace-dome) Stage */}
              <div className="lg:col-span-7 flex flex-col items-center justify-center relative">
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute w-72 h-72 md:w-[26rem] md:h-[26rem] rounded-full blur-3xl bg-[#D9954E]/25 animate-ambient-breathe"
                />

                <div className="relative w-full max-w-[24rem] md:max-w-[29rem] aspect-[4/3] overflow-hidden palace-dome shadow-xl">
                  {revealed &&
                    CULTURE_ACTS.map((act, idx) => (
                      <HeritageImage
                        key={act.id}
                        src={act.image}
                        alt={act.alt}
                        className={`absolute inset-0 w-full h-full object-cover scroll-image-warmth transition-all duration-1000 ease-out ${
                          idx === activeIndex
                            ? 'opacity-100 scale-100'
                            : 'opacity-0 scale-105 pointer-events-none'
                        }`}
                      />
                    ))}
                </div>
              </div>
            </div>
          </div>

          {/* Unboxed Scroll-Synced & Clickable 3-Chapter Horizon Bar */}
          <div className="relative z-10 w-full max-w-6xl mx-auto px-gutter-lg md:px-page-margin pt-gutter-md">
            <div className="flex items-center justify-between gap-gutter-md mb-gutter-sm">
              <span className="font-mono text-mono-sm uppercase tracking-widest text-light-on-surface-variant">
                Scroll or Select Chapter
              </span>
              <span className="font-mono text-mono-sm text-light-primary tabular-nums">
                0{activeIndex + 1} / 03
              </span>
            </div>

            <div
              role="tablist"
              aria-label="Jaisalmer Culture & Heritage Chapters"
              className="relative grid grid-cols-1 sm:grid-cols-3 border-t border-light-outline-variant"
            >
              {/* Continuous Scroll Progress Sweeper along Top Edge */}
              <span
                aria-hidden="true"
                className="pointer-events-none hidden sm:block absolute top-0 left-0 right-0 h-[2px] origin-left bg-light-primary/30 transition-transform duration-150 ease-out"
                style={{ transform: `scaleX(${scrollRatio})` }}
              />

              {CULTURE_ACTS.map((act, idx) => {
                const selected = idx === activeIndex;
                return (
                  <button
                    key={act.id}
                    type="button"
                    role="tab"
                    aria-selected={selected}
                    onClick={() => handleSelectAct(idx)}
                    className={`relative text-left pt-gutter-md pb-gutter-xs pr-gutter-md transition-opacity duration-300 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary ${
                      selected ? 'opacity-100' : 'opacity-50 hover:opacity-85'
                    }`}
                  >
                    <span
                      aria-hidden="true"
                      className={`absolute top-0 left-0 right-4 h-[2px] bg-light-primary transition-transform duration-500 origin-left ${
                        selected ? 'scale-x-100' : 'scale-x-0'
                      }`}
                    />
                    <span className="font-mono text-mono-sm block text-light-primary">
                      {act.numeral}
                    </span>
                    <span className="font-title text-title-md block mt-0.5 text-light-on-surface">
                      {act.shortLabel}
                    </span>
                    <span className="font-body text-body-sm block mt-0.5 line-clamp-1 text-light-on-surface-variant">
                      {act.eraTag}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

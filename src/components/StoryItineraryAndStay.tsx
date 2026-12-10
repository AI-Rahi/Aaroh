import { useEffect, useRef, useState } from 'react';
import { desertAudio } from '../audio/desertAudio';
import { IMAGES } from '../data/journeyData';
import { CultureHeritageStage } from './CultureHeritageStage';
import { HeritageImage } from './HeritageImage';
import { DesertWindRibbons, StarlightMotes } from './PageAtmosphere';

type ChapterMood = 'ch1' | 'ch2' | 'ch3';

const CHAPTER_BG: Record<ChapterMood, string> = {
  ch1: 'bg-[#E7D2B3]',
  ch2: 'bg-[#E3C7A3]',
  ch3: 'bg-[#EAD6BA]',
};

export function StoryItineraryAndStay() {
  const [activeChapter, setActiveChapter] = useState<ChapterMood>('ch1');
  const [railProgress, setRailProgress] = useState<[number, number, number]>([0, 0, 0]);
  const ch1RailRef = useRef<HTMLDivElement | null>(null);
  const ch2RailRef = useRef<HTMLDivElement | null>(null);
  const ch3RailRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    let rafId = 0;

    const measure = () => {
      const vh = window.innerHeight || 800;
      const anchor = vh * 0.58;
      const calcRatio = (el: HTMLDivElement | null) => {
        if (!el) return 0;
        const rect = el.getBoundingClientRect();
        if (rect.height <= 0) return 0;
        const filled = (anchor - rect.top) / rect.height;
        return Math.min(1, Math.max(0, filled));
      };

      const p1 = calcRatio(ch1RailRef.current);
      const p2 = calcRatio(ch2RailRef.current);
      const p3 = calcRatio(ch3RailRef.current);
      setRailProgress([p1, p2, p3]);

      if (p3 > 0.08) {
        setActiveChapter('ch3');
      } else if (p2 > 0.08) {
        setActiveChapter('ch2');
      } else {
        setActiveChapter('ch1');
      }
      rafId = 0;
    };

    const onScroll = () => {
      if (!rafId) {
        rafId = window.requestAnimationFrame(measure);
      }
    };

    window.addEventListener('scroll', onScroll, { passive: true });
    measure();

    return () => {
      window.removeEventListener('scroll', onScroll);
      if (rafId) window.cancelAnimationFrame(rafId);
    };
  }, []);

  return (
    <>
      <section
        id="days"
        data-scroll-label="Pickup to Drop · 3 Days"
        data-scroll-sub="11:00 Pickup to 18:30 Drop"
        className={`relative ${CHAPTER_BG[activeChapter]} text-light-on-surface py-section px-gutter-lg md:px-page-margin transition-colors duration-700 overflow-hidden`}
      >
        <DesertWindRibbons />
        <div className="relative z-10 max-w-6xl mx-auto flex flex-col gap-section">
          <div className="max-w-3xl mx-auto text-center flex flex-col items-center gap-gutter-sm pb-gutter-xl border-b border-light-outline-variant">
            <div className="flex items-center gap-gutter-md">
              <span className="w-10 h-px bg-light-outline" />
              <span className="font-label text-label-sm uppercase text-light-primary tracking-widest">
                The Journey · Pickup to Drop
              </span>
              <span className="w-10 h-px bg-light-outline" />
            </div>
            <h2 className="font-display text-display-md-mobile md:text-display-md text-light-on-surface text-balance">
              Three days. A different world.
            </h2>
            <p className="font-body text-body-lg text-light-on-surface-variant text-pretty">
              Every hour on Reth flows as one unbroken story — from our 11:00
              pickup in Jaisalmer, across two silent nights on the dunes, to your
              18:30 drop in the old city.
            </p>
          </div>

          {/* Chapter 01 */}
          <div className="flex flex-col gap-gutter-xl">
            <div className="max-w-3xl flex flex-col gap-gutter-sm">
              <span className="font-label text-label-sm uppercase text-light-primary tracking-widest">
                Chapter 01 · Day One · रेगिस्तान की ओर
              </span>
              <h3 className="font-headline text-headline-lg-mobile md:text-headline-lg text-light-on-surface text-balance">
                You leave Jaisalmer at eleven, rest through the midday heat, and
                meet the desert at dusk.
              </h3>
            </div>

            <div
              ref={ch1RailRef}
              className="relative border-l-2 border-light-outline-variant flex flex-col gap-gutter-xl"
            >
              <span
                aria-hidden="true"
                className="pointer-events-none absolute -left-[2px] top-0 bottom-0 w-[2px] origin-top bg-gradient-to-b from-light-primary via-light-primary-container to-light-tertiary transition-transform duration-150 ease-out"
                style={{ transform: `scaleY(${railProgress[0]})` }}
              />
              <div className="relative pl-gutter-lg md:pl-gutter-xl grid grid-cols-1 lg:grid-cols-12 gap-gutter-lg items-start timeline-milestone reveal-slow">
                <span
                  aria-hidden="true"
                  className="timeline-milestone-dot absolute -left-[9px] top-2 w-4 h-4 rounded-full bg-light-primary border-2 border-light-surface-container"
                />
                <div className="lg:col-span-3 flex flex-col gap-gutter-xs">
                  <span className="font-mono text-mono-sm text-light-primary tabular-nums">
                    11:00 – 15:30
                  </span>
                  <h4 className="font-title text-title-lg text-light-on-surface">
                    Pickup, Camp Arrival &amp; Midday Stillness
                  </h4>
                </div>
                <div className="lg:col-span-9">
                  <p className="font-body text-body-md text-light-on-surface-variant text-pretty">
                    Your journey begins at{' '}
                    <strong className="font-semibold text-light-on-surface">
                      11:00
                    </strong>{' '}
                    in Jaisalmer, where we meet you and drive west as fort walls
                    give way to open scrubland and wind-sculpted ridges. By{' '}
                    <strong className="font-semibold text-light-on-surface">
                      12:30
                    </strong>{' '}
                    you unpack once at our quiet Sam dunes camp, share a warm
                    Rajasthani vegetarian lunch at{' '}
                    <strong className="font-semibold text-light-on-surface">
                      13:30
                    </strong>
                    , and let the afternoon slow down inside your tent while the
                    desert heat peaks.
                  </p>
                </div>
              </div>

              <div className="relative pl-gutter-lg md:pl-gutter-xl grid grid-cols-1 lg:grid-cols-12 gap-gutter-lg items-center timeline-milestone reveal-slow">
                <span
                  aria-hidden="true"
                  className="timeline-milestone-dot absolute -left-[9px] top-2 w-4 h-4 rounded-full bg-light-primary border-2 border-light-surface-container"
                />
                <div className="lg:col-span-7 flex flex-col items-start gap-gutter-sm">
                  <span className="font-mono text-mono-sm text-light-primary tabular-nums">
                    16:30 · The Transition
                  </span>
                  <h4 className="font-title text-title-lg text-light-on-surface">
                    Reth Snan &amp; Brass Singing Bowls
                  </h4>
                  <p className="font-body text-body-md text-light-on-surface-variant text-pretty">
                    As the sun softens, you step onto the dune ridge to sink into
                    sun-warmed sand for <em>Reth Snan</em> — an old desert
                    practice that draws out travel fatigue — before resting on
                    woven mats as brass singing bowls and acoustic desert
                    instruments quiet the mind.
                  </p>
                  <button
                    type="button"
                    onClick={() => desertAudio.playSingingBowl()}
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full border border-light-outline-variant bg-light-surface text-light-primary font-mono text-mono-sm transition-colors duration-state-change hover:bg-light-primary hover:text-light-on-primary whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary"
                  >
                    <span>♪</span>
                    <span>Play Singing Bowl</span>
                  </button>
                </div>
                <figure className="lg:col-span-5 overflow-hidden palace-dome">
                  <HeritageImage
                    src={IMAGES.rethSnaanBowls}
                    alt="Brass singing bowls on a woven mat beside sun-warmed Thar sand dunes"
                    className="w-full h-64 object-cover scroll-image-warmth transition-transform duration-dune-drift ease-out hover:scale-105"
                  />
                </figure>
              </div>

              <div className="relative pl-gutter-lg md:pl-gutter-xl grid grid-cols-1 lg:grid-cols-12 gap-gutter-lg items-center timeline-milestone reveal-slow">
                <span
                  aria-hidden="true"
                  className="timeline-milestone-dot timeline-milestone-dot-night absolute -left-[9px] top-2 w-4 h-4 rounded-full bg-light-tertiary border-2 border-light-surface-container"
                />
                <figure className="lg:col-span-5 order-2 lg:order-1 overflow-hidden palace-dome">
                  <HeritageImage
                    src={IMAGES.bhavaiStargazing}
                    alt="Rajasthani folk musician by lantern light under the Thar Milky Way"
                    className="w-full h-64 object-cover scroll-image-warmth transition-transform duration-dune-drift ease-out hover:scale-105"
                  />
                </figure>
                <div className="lg:col-span-7 order-1 lg:order-2 flex flex-col gap-gutter-sm">
                  <span className="font-mono text-mono-sm text-light-tertiary tabular-nums">
                    18:00 – 22:30 · Firelight to Milky Way
                  </span>
                  <h4 className="font-title text-title-lg text-light-on-surface">
                    Sunset Chai, Bhavai Dance &amp; Dark-Ridge Telescopes
                  </h4>
                  <p className="font-body text-body-md text-light-on-surface-variant text-pretty">
                    High tea and hot masala chai arrive on the crest at{' '}
                    <strong className="font-semibold text-light-on-surface">
                      18:00
                    </strong>{' '}
                    as shadows stretch across the sand. At{' '}
                    <strong className="font-semibold text-light-on-surface">
                      19:00
                    </strong>
                    , Bhavai dancers balancing brass pots perform by firelight
                    before an unhurried{' '}
                    <strong className="font-semibold text-light-on-surface">
                      20:00
                    </strong>{' '}
                    dinner — ending at{' '}
                    <strong className="font-semibold text-light-on-surface">
                      21:30
                    </strong>{' '}
                    on a dark ridge with telescopes pointed at the Milky Way.
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Chapter 02 */}
          <div className="flex flex-col gap-gutter-xl pt-gutter-xl border-t border-light-outline-variant">
            <div className="max-w-3xl flex flex-col gap-gutter-sm">
              <span className="font-label text-label-sm uppercase text-light-primary tracking-widest">
                Chapter 02 · Day Two · A Day on the Dunes
              </span>
              <h3 className="font-headline text-headline-lg-mobile md:text-headline-lg text-light-on-surface text-balance">
                First light on camelback, Manganiyar melodies at noon, and a
                lantern-lit table on the sand.
              </h3>
            </div>

            <div
              ref={ch2RailRef}
              className="relative border-l-2 border-light-outline-variant flex flex-col gap-gutter-xl"
            >
              <span
                aria-hidden="true"
                className="pointer-events-none absolute -left-[2px] top-0 bottom-0 w-[2px] origin-top bg-gradient-to-b from-light-primary via-light-primary-container to-light-tertiary transition-transform duration-150 ease-out"
                style={{ transform: `scaleY(${railProgress[1]})` }}
              />
              <div className="relative pl-gutter-lg md:pl-gutter-xl grid grid-cols-1 lg:grid-cols-12 gap-gutter-lg items-center timeline-milestone reveal-slow">
                <span
                  aria-hidden="true"
                  className="timeline-milestone-dot absolute -left-[9px] top-2 w-4 h-4 rounded-full bg-light-primary border-2 border-light-surface-container"
                />
                <div className="lg:col-span-7 flex flex-col gap-gutter-sm">
                  <span className="font-mono text-mono-sm text-light-primary tabular-nums">
                    06:30 – 09:30 · Dawn on the Crest
                  </span>
                  <h4 className="font-title text-title-lg text-light-on-surface">
                    Sunrise Camel Safari &amp; Morning Yoga
                  </h4>
                  <p className="font-body text-body-md text-light-on-surface-variant text-pretty">
                    Before the desert warms, camels carry you across untouched
                    wind ripples to a quiet ridge for sunrise yoga and
                    breathwork. You ride back into camp as the sun clears the
                    horizon for a fresh{' '}
                    <strong className="font-semibold text-light-on-surface">
                      08:30
                    </strong>{' '}
                    breakfast.
                  </p>
                </div>
                <figure className="lg:col-span-5 overflow-hidden palace-dome">
                  <HeritageImage
                    src={IMAGES.camelSunrise}
                    alt="Camel silhouette along a sand dune crest in Jaisalmer at dawn"
                    className="w-full h-64 object-cover scroll-image-warmth transition-transform duration-dune-drift ease-out hover:scale-105"
                  />
                </figure>
              </div>

              <div className="relative pl-gutter-lg md:pl-gutter-xl grid grid-cols-1 lg:grid-cols-12 gap-gutter-lg items-center timeline-milestone reveal-slow">
                <span
                  aria-hidden="true"
                  className="timeline-milestone-dot absolute -left-[9px] top-2 w-4 h-4 rounded-full bg-light-primary border-2 border-light-surface-container"
                />
                <figure className="lg:col-span-5 order-2 lg:order-1 overflow-hidden palace-dome">
                  <HeritageImage
                    src={IMAGES.manganiyarInstruments}
                    alt="Traditional Rajasthani kamaicha and khartal instruments beside a brass lantern"
                    className="w-full h-64 object-cover scroll-image-warmth transition-transform duration-dune-drift ease-out hover:scale-105"
                  />
                </figure>
                <div className="lg:col-span-7 order-1 lg:order-2 flex flex-col items-start gap-gutter-sm">
                  <span className="font-mono text-mono-sm text-light-primary tabular-nums">
                    10:00 – 15:30 · Play, Table &amp; Folk Heritage
                  </span>
                  <h4 className="font-title text-title-lg text-light-on-surface">
                    Dune Games, Midday Rest &amp; Kamaicha Ballads
                  </h4>
                  <p className="font-body text-body-md text-light-on-surface-variant text-pretty">
                    At{' '}
                    <strong className="font-semibold text-light-on-surface">
                      10:00
                    </strong>
                    , the cool sand turns into a playground for family dune
                    cricket and tug of war. After a slow{' '}
                    <strong className="font-semibold text-light-on-surface">
                      13:00
                    </strong>{' '}
                    lunch and afternoon rest in your tent, unamplified
                    Manganiyar <em>kamaicha</em> and <em>khartal</em> rhythms set
                    the mood for late afternoon.
                  </p>
                  <button
                    type="button"
                    onClick={() => desertAudio.playKamaichaNote()}
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full border border-light-outline-variant bg-light-surface text-light-primary font-mono text-mono-sm transition-colors duration-state-change hover:bg-light-primary hover:text-light-on-primary whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary"
                  >
                    <span>♪</span>
                    <span>Play Kamaicha Note</span>
                  </button>
                </div>
              </div>

              <div className="relative pl-gutter-lg md:pl-gutter-xl grid grid-cols-1 lg:grid-cols-12 gap-gutter-lg items-center timeline-milestone reveal-slow">
                <span
                  aria-hidden="true"
                  className="timeline-milestone-dot absolute -left-[9px] top-2 w-4 h-4 rounded-full bg-light-primary border-2 border-light-surface-container"
                />
                <div className="lg:col-span-7 flex flex-col gap-gutter-sm">
                  <span className="font-mono text-mono-sm text-light-primary tabular-nums">
                    16:00 – 18:30 · High Ridges
                  </span>
                  <h4 className="font-title text-title-lg text-light-on-surface">
                    4x4 Jeep Safari &amp; Sunset High Tea
                  </h4>
                  <p className="font-body text-body-md text-light-on-surface-variant text-pretty">
                    An open-top 4x4 climbs the sweeping outer Thar crests at{' '}
                    <strong className="font-semibold text-light-on-surface">
                      16:00
                    </strong>
                    , reaching viewpoints far from the camp trail before
                    returning at{' '}
                    <strong className="font-semibold text-light-on-surface">
                      17:30
                    </strong>{' '}
                    for hot chai and evening snacks as the horizon glows copper.
                  </p>
                </div>
                <figure className="lg:col-span-5 overflow-hidden palace-dome">
                  <HeritageImage
                    src={IMAGES.jeepSafari}
                    alt="4x4 open-top desert safari jeep paused on a golden Thar sand dune crest"
                    className="w-full h-64 object-cover scroll-image-warmth transition-transform duration-dune-drift ease-out hover:scale-105"
                  />
                </figure>
              </div>

              <div className="relative pl-gutter-lg md:pl-gutter-xl grid grid-cols-1 lg:grid-cols-12 gap-gutter-lg items-center timeline-milestone reveal-slow">
                <span
                  aria-hidden="true"
                  className="timeline-milestone-dot timeline-milestone-dot-night absolute -left-[9px] top-2 w-4 h-4 rounded-full bg-light-tertiary border-2 border-light-surface-container"
                />
                <div className="lg:col-span-12 grid grid-cols-1 md:grid-cols-2 gap-gutter-lg">
                  <figure className="overflow-hidden palace-dome">
                    <HeritageImage
                      src={IMAGES.dinnerOnDunes}
                      alt="Lantern-lit Rajasthani dinner table set on the Thar sand dunes at night"
                      className="w-full h-64 object-cover scroll-image-warmth transition-transform duration-dune-drift ease-out hover:scale-105"
                    />
                  </figure>
                  <figure className="overflow-hidden palace-dome">
                    <HeritageImage
                      src={IMAGES.desertCampStargazing}
                      alt="Lantern-lit canvas desert camp tent with a brass telescope under the Thar Milky Way"
                      className="w-full h-64 object-cover scroll-image-warmth transition-transform duration-dune-drift ease-out hover:scale-105"
                    />
                  </figure>
                </div>
                <div className="lg:col-span-12 flex flex-col gap-gutter-sm">
                  <span className="font-mono text-mono-sm text-light-tertiary tabular-nums">
                    19:30 · Night Two on the Sand
                  </span>
                  <h4 className="font-title text-title-lg text-light-on-surface">
                    Lantern-Lit Dinner on the Dunes &amp; Canvas Stargazing
                  </h4>
                  <p className="font-body text-body-md text-light-on-surface-variant text-pretty max-w-3xl">
                    Your second evening culminates at{' '}
                    <strong className="font-semibold text-light-on-surface">
                      19:30
                    </strong>{' '}
                    around a table laid directly on the sand, ringed by brass
                    lanterns and served with slow-cooked Marwar dishes under open
                    sky — before retiring to your canvas tent beneath the stars.
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Chapter 03 */}
          <div className="flex flex-col gap-gutter-xl pt-gutter-xl border-t border-light-outline-variant">
            <div className="max-w-3xl flex flex-col gap-gutter-sm">
              <span className="font-label text-label-sm uppercase text-light-primary tracking-widest">
                Chapter 03 · Day Three · Toward the Golden City
              </span>
              <h3 className="font-headline text-headline-lg-mobile md:text-headline-lg text-light-on-surface text-balance">
                From Kanoi’s mud-plastered courtyards into India’s living fort,
                ending with an old-city food trail.
              </h3>
            </div>

            <div
              ref={ch3RailRef}
              className="relative border-l-2 border-light-outline-variant flex flex-col gap-gutter-xl"
            >
              <span
                aria-hidden="true"
                className="pointer-events-none absolute -left-[2px] top-0 bottom-0 w-[2px] origin-top bg-gradient-to-b from-light-primary via-light-primary-container to-light-tertiary transition-transform duration-150 ease-out"
                style={{ transform: `scaleY(${railProgress[2]})` }}
              />
              <div className="relative pl-gutter-lg md:pl-gutter-xl grid grid-cols-1 lg:grid-cols-12 gap-gutter-lg items-start timeline-milestone reveal-slow">
                <span
                  aria-hidden="true"
                  className="timeline-milestone-dot absolute -left-[9px] top-2 w-4 h-4 rounded-full bg-light-primary border-2 border-light-surface-container"
                />
                <div className="lg:col-span-3 flex flex-col gap-gutter-xs">
                  <span className="font-mono text-mono-sm text-light-primary tabular-nums">
                    08:30 – 11:30
                  </span>
                  <h4 className="font-title text-title-lg text-light-on-surface">
                    Farewell Breakfast &amp; Kanoi Village Walk
                  </h4>
                </div>
                <div className="lg:col-span-9">
                  <p className="font-body text-body-md text-light-on-surface-variant text-pretty">
                    After an{' '}
                    <strong className="font-semibold text-light-on-surface">
                      08:30
                    </strong>{' '}
                    breakfast at camp, we pack up and drive into{' '}
                    <strong className="font-semibold text-light-on-surface">
                      Kanoi
                    </strong>{' '}
                    at{' '}
                    <strong className="font-semibold text-light-on-surface">
                      10:00
                    </strong>
                    . Walking through mud-plastered courtyards with local hosts,
                    you see how desert households harvest scarce rain, weave, and
                    cook with the rhythms of the Thar.
                  </p>
                </div>
              </div>

              <div className="relative pl-gutter-lg md:pl-gutter-xl grid grid-cols-1 lg:grid-cols-12 gap-gutter-lg items-center timeline-milestone reveal-slow">
                <span
                  aria-hidden="true"
                  className="timeline-milestone-dot absolute -left-[9px] top-2 w-4 h-4 rounded-full bg-light-primary border-2 border-light-surface-container"
                />
                <figure className="lg:col-span-5 overflow-hidden palace-dome">
                  <HeritageImage
                    src={IMAGES.sonarQila}
                    alt="Carved yellow sandstone facades of Jaisalmer Fort and Patwon ki Haveli"
                    className="w-full h-72 object-cover scroll-image-warmth transition-transform duration-dune-drift ease-out hover:scale-105"
                  />
                </figure>
                <div className="lg:col-span-7 flex flex-col gap-gutter-sm">
                  <span className="font-mono text-mono-sm text-light-primary tabular-nums">
                    12:30 – 15:30 · Living Sandstone
                  </span>
                  <h4 className="font-title text-title-lg text-light-on-surface">
                    Sonar Qila &amp; Patwon ki Haveli
                  </h4>
                  <p className="font-body text-body-md text-light-on-surface-variant text-pretty">
                    By{' '}
                    <strong className="font-semibold text-light-on-surface">
                      12:30
                    </strong>{' '}
                    we enter{' '}
                    <strong className="font-semibold text-light-on-surface">
                      Sonar Qila
                    </strong>{' '}
                    (est. 1156 AD), where nearly 4,000 people still live inside
                    golden limestone ramparts among carved Jain temples. At{' '}
                    <strong className="font-semibold text-light-on-surface">
                      14:30
                    </strong>
                    , step inside the five merchant mansions of{' '}
                    <strong className="font-semibold text-light-on-surface">
                      Patwon ki Haveli
                    </strong>{' '}
                    to trace their lace-like <em>jharokha</em> stonework.
                  </p>
                </div>
              </div>

              <div className="relative pl-gutter-lg md:pl-gutter-xl grid grid-cols-1 lg:grid-cols-12 gap-gutter-lg items-start timeline-milestone reveal-slow">
                <span
                  aria-hidden="true"
                  className="timeline-milestone-dot timeline-milestone-dot-night absolute -left-[9px] top-2 w-4 h-4 rounded-full bg-light-tertiary border-2 border-light-surface-container"
                />
                <div className="lg:col-span-3 flex flex-col gap-gutter-xs">
                  <span className="font-mono text-mono-sm text-light-tertiary tabular-nums">
                    16:00 – 18:30
                  </span>
                  <h4 className="font-title text-title-lg text-light-on-surface">
                    Old-City Food Trail &amp; City Centre Drop
                  </h4>
                </div>
                <div className="lg:col-span-9">
                  <p className="font-body text-body-md text-light-on-surface-variant text-pretty">
                    Before the sun sets, we follow the aroma of Jaisalmer’s old
                    lanes at{' '}
                    <strong className="font-semibold text-light-on-surface">
                      16:00
                    </strong>{' '}
                    — tasting crisp <em>pyaaz kachoris</em>, saffron-rich{' '}
                    <em>makhaniya lassi</em>, and slow-roasted{' '}
                    <em>ghotua laddoos</em> — bringing your three-day circle to a
                    close with an{' '}
                    <strong className="font-semibold text-light-on-surface">
                      18:30
                    </strong>{' '}
                    drop in Jaisalmer city centre.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Section 1: Desert Camp Stay */}
      <section
        id="stay"
        data-scroll-label="Desert Camp Stay"
        data-scroll-sub="Two Nights · Sam Dunes"
        className="relative bg-dark-surface text-dark-on-surface py-section px-gutter-lg md:px-page-margin border-t border-dark-outline-variant overflow-hidden"
      >
        <StarlightMotes showShootingStar />
        <div className="relative z-10 max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl items-center">
          <div className="lg:col-span-6 relative flex justify-center reveal-slow">
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -bottom-10 w-72 h-40 rounded-full animate-lantern-breathe"
              style={{
                background:
                  'radial-gradient(ellipse at center, rgba(242, 184, 99, 0.24) 0%, transparent 72%)',
              }}
            />
            <div className="w-full max-w-lg animate-slow-float">
              <HeritageImage
                src={IMAGES.desertCampStargazing}
                alt="Lantern-lit canvas desert camp tent under the Thar Milky Way"
                className="w-full h-80 md:h-96 object-cover palace-dome scroll-image-warmth"
              />
            </div>
          </div>

          <div className="lg:col-span-6 flex flex-col gap-gutter-lg">
            <div className="flex flex-col gap-gutter-xs reveal-slow">
              <span className="font-label text-label-sm uppercase text-dark-primary tracking-widest">
                Stay · निवास
              </span>
              <h2 className="font-display text-display-md-mobile md:text-display-md text-dark-on-surface text-balance">
                Desert Camp
              </h2>
              <p className="font-body text-body-lg text-dark-on-surface-variant text-pretty">
                A quiet home in the heart of the Thar. You unpack once for both
                nights beside the Sam dunes — far from highway noise and
                stage-lit party camps.
              </p>
            </div>

            <div className="divide-y divide-dark-outline-variant border-y border-dark-outline-variant">
              <div
                className="py-gutter-md flex items-baseline justify-between gap-gutter-md reveal-slow"
                style={{ transitionDelay: '120ms' }}
              >
                <span className="font-title text-title-lg text-dark-on-surface">
                  Canvas &amp; Winter Bedding
                </span>
                <span className="font-mono text-mono-sm text-dark-primary whitespace-nowrap">
                  Unpack Once
                </span>
              </div>
              <div
                className="py-gutter-md flex items-baseline justify-between gap-gutter-md reveal-slow"
                style={{ transitionDelay: '240ms' }}
              >
                <span className="font-title text-title-lg text-dark-on-surface">
                  Open-Air Brass Lantern Dining
                </span>
                <span className="font-mono text-mono-sm text-dark-primary whitespace-nowrap">
                  Marwar Table
                </span>
              </div>
              <div
                className="py-gutter-md flex items-baseline justify-between gap-gutter-md reveal-slow"
                style={{ transitionDelay: '360ms' }}
              >
                <span className="font-title text-title-lg text-dark-on-surface">
                  Private Dark-Ridge Stargazing
                </span>
                <span className="font-mono text-mono-sm text-dark-tertiary whitespace-nowrap">
                  Milky Way
                </span>
              </div>
            </div>
          </div>
        </div>
      </section>

      <div className="bg-dark-surface relative leading-none">
        <div className="max-w-6xl mx-auto px-gutter-lg md:px-page-margin flex justify-end pb-gutter-xs">
          <span className="font-mono text-mono-sm uppercase tracking-widest text-dark-primary">
            ✦ Sonar Qila · Patwon ki Haveli · Bhavai Folk Dance
          </span>
        </div>
        <svg
          viewBox="0 0 1440 64"
          preserveAspectRatio="none"
          className="w-full h-10 md:h-14 fill-light-surface-container-low"
          aria-hidden="true"
        >
          <path d="M0,32 C340,68 680,10 1020,44 C1220,62 1350,20 1440,34 L1440,64 L0,64 Z" />
        </svg>
      </div>

      {/* Section 2: Culture, Heritage & Folk Dance of Jaisalmer */}
      <CultureHeritageStage />
    </>
  );
}

import { useRef, useState } from 'react';
import { desertAudio } from '../audio/desertAudio';
import { DAY_TABS, HERITAGE_SPOTLIGHTS } from '../data/journeyData';
import { HeritageImage } from './HeritageImage';
import { DesertSandMotes } from './PageAtmosphere';

const DAY_BG_THEME: Record<string, { section: string; card: string; glow: string }> = {
  'day-1': {
    section: 'bg-[#F5E9D6]',
    card: 'bg-[#FBF3E6]',
    glow: 'radial-gradient(ellipse 70% 50% at 80% 10%, rgba(148, 84, 24, 0.10), transparent 70%)',
  },
  'day-2': {
    section: 'bg-[#EFE0C9]',
    card: 'bg-[#F8EBDA]',
    glow: 'radial-gradient(ellipse 70% 50% at 50% 10%, rgba(19, 77, 100, 0.11), transparent 70%)',
  },
  'day-3': {
    section: 'bg-[#EAD8BE]',
    card: 'bg-[#F5E7D2]',
    glow: 'radial-gradient(ellipse 70% 50% at 20% 10%, rgba(117, 62, 11, 0.12), transparent 70%)',
  },
};

export function TimelineSpotlightFacts() {
  const [activeTabId, setActiveTabId] = useState<string>(DAY_TABS[0].id);
  const tabRefs = useRef<Array<HTMLButtonElement | null>>([]);

  const activeDay = DAY_TABS.find((t) => t.id === activeTabId) ?? DAY_TABS[0];
  const dayTheme = DAY_BG_THEME[activeDay.id] ?? DAY_BG_THEME['day-1'];

  function selectTab(tabId: string) {
    setActiveTabId(tabId);
    desertAudio.playSoftChime();
  }

  function handleTabKeyDown(idx: number, key: string) {
    if (key === 'ArrowRight') {
      const nextIdx = (idx + 1) % DAY_TABS.length;
      tabRefs.current[nextIdx]?.focus();
      selectTab(DAY_TABS[nextIdx].id);
    } else if (key === 'ArrowLeft') {
      const prevIdx = (idx - 1 + DAY_TABS.length) % DAY_TABS.length;
      tabRefs.current[prevIdx]?.focus();
      selectTab(DAY_TABS[prevIdx].id);
    }
  }

  return (
    <>
      <section
        id="timeline"
        data-scroll-label="Day-by-Day Timeline"
        data-scroll-sub="Hour by Hour · Jaisalmer"
        className={`relative ${dayTheme.section} text-light-on-surface py-section px-gutter-lg md:px-page-margin border-t border-light-outline-variant transition-colors duration-700 overflow-hidden`}
      >
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 transition-opacity duration-700"
          style={{ background: dayTheme.glow }}
        />
        <div className="relative z-10 max-w-5xl mx-auto flex flex-col gap-gutter-xl">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-gutter-md reveal-slow">
            <div className="flex flex-col gap-gutter-xs">
              <span className="font-label text-label-sm uppercase text-light-primary tracking-widest">
                Day-by-Day Activity Timeline
              </span>
              <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-light-on-surface">
                Three days, hour by hour
              </h2>
            </div>
            <span className="font-mono text-mono-sm text-light-on-surface-variant">
              Jaisalmer → Desert Camp → Kanoi → Jaisalmer
            </span>
          </div>

          <div className="w-full reveal-slow">
            <div
              role="tablist"
              aria-label="Journey days"
              className="flex flex-wrap items-center gap-gutter-lg border-b border-light-outline-variant mb-gutter-xl"
            >
              {DAY_TABS.map((tab, idx) => {
                const isSelected = tab.id === activeDay.id;
                return (
                  <button
                    key={tab.id}
                    ref={(el) => {
                      tabRefs.current[idx] = el;
                    }}
                    role="tab"
                    id={`tab-${tab.id}`}
                    aria-selected={isSelected}
                    aria-controls={`panel-${tab.id}`}
                    tabIndex={isSelected ? 0 : -1}
                    onClick={() => selectTab(tab.id)}
                    onKeyDown={(e) => handleTabKeyDown(idx, e.key)}
                    className={`pb-gutter-md border-b-2 font-label text-label-lg uppercase tracking-wider transition-colors duration-state-change whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-light-primary ${
                      isSelected
                        ? 'border-light-primary text-light-primary'
                        : 'border-transparent text-light-on-surface-variant hover:text-light-on-surface'
                    }`}
                  >
                    <span>{tab.tabLabel}</span>
                  </button>
                );
              })}
            </div>

            <div
              role="tabpanel"
              id={`panel-${activeDay.id}`}
              aria-labelledby={`tab-${activeDay.id}`}
              tabIndex={0}
              className="flex flex-col gap-gutter-lg"
            >
              <div
                className={`p-gutter-lg rounded-md ${dayTheme.card} border border-light-outline-variant grid grid-cols-1 md:grid-cols-3 gap-gutter-md transition-colors duration-700`}
              >
                <div>
                  <span className="font-label text-label-sm uppercase text-light-on-surface-variant block">
                    Stay
                  </span>
                  <span className="font-title text-title-lg text-light-on-surface">
                    {activeDay.stay}
                  </span>
                </div>
                <div>
                  <span className="font-label text-label-sm uppercase text-light-on-surface-variant block">
                    Meals
                  </span>
                  <span className="font-title text-title-lg text-light-on-surface">
                    {activeDay.meals}
                  </span>
                </div>
                <div>
                  <span className="font-label text-label-sm uppercase text-light-on-surface-variant block">
                    Chapter
                  </span>
                  <span className="font-title text-title-lg text-light-primary">
                    {activeDay.chapter}
                  </span>
                </div>
              </div>

              <div className="divide-y divide-light-outline-variant border-y border-light-outline-variant">
                {activeDay.items.map((item, idx) => (
                  <div
                    key={`${activeDay.id}-${item.time}`}
                    style={{ animationDelay: `${idx * 75}ms` }}
                    className="timeline-row-enter py-gutter-md px-gutter-sm -mx-gutter-sm rounded-sm grid grid-cols-1 md:grid-cols-12 gap-gutter-sm items-baseline transition-colors duration-300 hover:bg-light-surface-container/45"
                  >
                    <span
                      className={`md:col-span-2 font-mono text-mono-md tabular-nums ${
                        item.isEvening ? 'text-light-tertiary' : 'text-light-primary'
                      }`}
                    >
                      {item.time}
                    </span>
                    <span className="md:col-span-4 font-title text-title-lg text-light-on-surface">
                      {item.title}
                    </span>
                    <p className="md:col-span-6 font-body text-body-md text-light-on-surface-variant">
                      {item.description}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Local Heritage & History Spotlight */}
      <section
        id="history-spotlight"
        data-scroll-label="Heritage & History"
        data-scroll-sub="1156 AD · Living Thar"
        className="relative bg-light-surface-container-low text-light-on-surface py-section px-gutter-lg md:px-page-margin border-t border-light-outline-variant overflow-hidden"
      >
        <DesertSandMotes subtle />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-24 left-1/4 w-[34rem] h-[24rem] rounded-full animate-ambient-breathe"
          style={{
            background:
              'radial-gradient(ellipse at center, rgba(148, 84, 24, 0.08) 0%, transparent 72%)',
          }}
        />
        <div className="relative z-10 max-w-6xl mx-auto flex flex-col gap-section">
          <div className="max-w-3xl flex flex-col gap-gutter-sm reveal-slow">
            <span className="font-label text-label-sm uppercase text-light-primary tracking-widest">
              Local Heritage &amp; History Spotlight
            </span>
            <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-light-on-surface text-balance">
              Nine centuries of sandstone, trade routes, and desert craft.
            </h2>
          </div>

          <div className="flex flex-col gap-section">
            {HERITAGE_SPOTLIGHTS.map((item) => (
              <article
                key={item.id}
                className="group grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl items-center reveal-slow"
              >
                <figure
                  className={`lg:col-span-5 overflow-hidden palace-dome ${
                    item.imageFirst ? '' : 'order-1 lg:order-2'
                  }`}
                >
                  <HeritageImage
                    src={item.image}
                    alt={item.alt}
                    className="w-full h-72 md:h-80 object-cover scroll-image-warmth transition-transform duration-dune-drift ease-out group-hover:scale-105"
                  />
                </figure>
                <div
                  className={`lg:col-span-7 flex flex-col gap-gutter-sm border-l border-light-outline-variant pl-gutter-md lg:pl-gutter-lg ${
                    item.imageFirst ? '' : 'order-2 lg:order-1'
                  }`}
                >
                  <div className="flex items-baseline gap-gutter-md flex-wrap">
                    <span className="font-display text-display-md-mobile md:text-display-md text-light-primary tabular-nums">
                      {item.badge}
                    </span>
                    <span className="font-mono text-mono-sm uppercase tracking-widest text-light-on-surface-variant">
                      {item.meta}
                    </span>
                  </div>
                  <h3 className="font-title text-title-lg text-light-on-surface">
                    {item.title}
                  </h3>
                  <p className="font-body text-body-lg text-light-on-surface-variant text-pretty">
                    {item.description}
                  </p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Before You Come */}
      <section
        id="facts"
        className="bg-light-surface text-light-on-surface py-section px-gutter-lg md:px-page-margin border-t border-light-outline-variant"
      >
        <div className="max-w-5xl mx-auto flex flex-col gap-gutter-xl">
          <div className="max-w-2xl flex flex-col gap-gutter-xs reveal-slow">
            <span className="font-label text-label-sm uppercase text-light-primary tracking-widest">
              Before You Come
            </span>
            <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-light-on-surface">
              Stated plainly, from Jaisalmer to Jaisalmer
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-gutter-xl pt-gutter-md border-t border-light-outline-variant">
            <div
              className="flex flex-col gap-gutter-md reveal-slow"
              style={{ transitionDelay: '100ms' }}
            >
              <h3 className="font-title text-title-lg text-light-on-surface">
                What is included
              </h3>
              <ul className="flex flex-col gap-gutter-sm font-body text-body-md text-light-on-surface-variant">
                <li className="flex items-start gap-gutter-sm">
                  <span className="font-mono text-mono-sm text-light-primary pt-1 tabular-nums">
                    01
                  </span>
                  <span>
                    Two nights at our desert camp beside the Sam dunes, with
                    midday rest built into every afternoon.
                  </span>
                </li>
                <li className="flex items-start gap-gutter-sm">
                  <span className="font-mono text-mono-sm text-light-primary pt-1 tabular-nums">
                    02
                  </span>
                  <span>
                    All camp meals, high tea, lantern-lit dinner on the dunes,
                    and the Day 3 Jaisalmer old-city food trail.
                  </span>
                </li>
                <li className="flex items-start gap-gutter-sm">
                  <span className="font-mono text-mono-sm text-light-primary pt-1 tabular-nums">
                    03
                  </span>
                  <span>
                    Reth Snan &amp; singing bowls, Bhavai folk evening, telescope
                    stargazing, sunrise camel ride, and 4x4 jeep safari.
                  </span>
                </li>
                <li className="flex items-start gap-gutter-sm">
                  <span className="font-mono text-mono-sm text-light-primary pt-1 tabular-nums">
                    04
                  </span>
                  <span>
                    Guided walks through Kanoi village, Sonar Qila, and Patwon ki
                    Haveli, with Jaisalmer pickup and drop.
                  </span>
                </li>
              </ul>
            </div>

            <div
              className="flex flex-col gap-gutter-md reveal-slow"
              style={{ transitionDelay: '220ms' }}
            >
              <h3 className="font-title text-title-lg text-light-on-surface">
                Good to know
              </h3>
              <ul className="flex flex-col gap-gutter-sm font-body text-body-md text-light-on-surface-variant">
                <li className="flex items-start gap-gutter-sm">
                  <span className="font-mono text-mono-sm text-light-primary pt-1">
                    ·
                  </span>
                  <span>
                    <strong className="font-semibold text-light-on-surface">
                      Who it suits:
                    </strong>{' '}
                    Families, small groups, and solo travellers seeking the Thar
                    without party camps or loudspeakers.
                  </span>
                </li>
                <li className="flex items-start gap-gutter-sm">
                  <span className="font-mono text-mono-sm text-light-primary pt-1">
                    ·
                  </span>
                  <span>
                    <strong className="font-semibold text-light-on-surface">
                      The table:
                    </strong>{' '}
                    Traditional Rajasthani vegetarian meals throughout camp stays,
                    plus curated old-city street tastings.
                  </span>
                </li>
                <li className="flex items-start gap-gutter-sm">
                  <span className="font-mono text-mono-sm text-light-primary pt-1">
                    ·
                  </span>
                  <span>
                    <strong className="font-semibold text-light-on-surface">
                      Desert nights:
                    </strong>{' '}
                    Winter evenings drop quickly after sunset — pack a warm
                    layer for stargazing on the ridge.
                  </span>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}

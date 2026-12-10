import { useState } from 'react';
import { Menu, X } from 'lucide-react';
import { HERO_IMAGE } from '../data/journeyData';
import { AarohWordmark } from './AarohMark';
import { HeritageImage } from './HeritageImage';
import { DesertSandMotes } from './PageAtmosphere';

const NAV_LINKS = [
  { href: '#days', label: 'Journeys' },
  { href: '#essence', label: 'How we travel' },
  { href: '#history-spotlight', label: 'About' },
  { href: '#reserve', label: 'Contact' },
];

export function HeroAndNav() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <>
      <header className="relative z-20 w-full">
        <nav
          aria-label="Primary"
          className="max-w-6xl mx-auto px-gutter-lg md:px-page-margin py-gutter-lg flex items-center justify-between gap-8"
        >
          <a
            href="#top"
            className="flex items-center gap-gutter-sm text-dark-on-surface group whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-dark-primary rounded-sm"
          >
            <AarohWordmark size={34} />
          </a>

          <div className="hidden md:flex items-center gap-gutter-xl text-dark-on-surface">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="font-label text-label-sm uppercase tracking-widest text-dark-on-surface hover:text-dark-primary transition-colors duration-state-change whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-dark-primary rounded-sm"
              >
                {link.label}
              </a>
            ))}
          </div>

          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            aria-expanded={mobileMenuOpen}
            aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            className="md:hidden inline-flex items-center justify-center w-11 h-11 rounded-full border border-dark-outline-variant bg-dark-surface/70 text-dark-on-surface cursor-pointer focus-visible:outline-2 focus-visible:outline-dark-primary"
          >
            {mobileMenuOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </nav>

        {mobileMenuOpen && (
          <div className="md:hidden mx-gutter-lg mb-gutter-md p-gutter-lg rounded-md bg-dark-surface-container border border-dark-outline-variant shadow-xl flex flex-col gap-gutter-md">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setMobileMenuOpen(false)}
                className="font-label text-label-sm uppercase tracking-widest text-dark-on-surface hover:text-dark-primary py-2 border-b border-dark-outline-variant/60 last:border-b-0"
              >
                {link.label}
              </a>
            ))}
          </div>
        )}
      </header>

      <section
        id="top"
        data-scroll-label="Jaisalmer · Chhatri Ridge"
        data-scroll-sub="Aaroh Original · 3 Days"
        className="relative -mt-24 min-h-screen flex items-center justify-center overflow-hidden bg-dark-surface text-dark-on-surface"
      >
        <HeritageImage
          src={HERO_IMAGE}
          alt="Golden sandstone walls of Sonar Qila and carved Jaisalmer chhatri overlooking sweeping Thar desert dunes at dusk"
          className="absolute inset-0 w-full h-full object-cover object-center animate-hero-desert"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-dark-surface/75 via-dark-surface/50 to-dark-surface/85" />

        {/* Atmospheric Desert Sand Drift, Sunlit Wind Grains & Camel Caravan Silhouette */}
        <div
          aria-hidden="true"
          className="absolute inset-0 pointer-events-none overflow-hidden"
        >
          <DesertSandMotes />
          <div
            className="absolute right-[10%] top-[28%] w-56 h-56 rounded-full animate-lantern-breathe"
            style={{
              background:
                'radial-gradient(circle, rgba(242, 184, 99, 0.20) 0%, transparent 70%)',
            }}
          />
          <div
            className="absolute inset-x-0 bottom-[14%] h-40 animate-desert-shimmer"
            style={{
              background:
                'radial-gradient(ellipse 65% 45% at 50% 60%, rgba(242, 184, 99, 0.22) 0%, rgba(242, 184, 99, 0.06) 55%, transparent 100%)',
            }}
          />

          <div className="absolute bottom-[13%] md:bottom-[15%] left-0 animate-camel-caravan">
            <svg
              width="340"
              height="92"
              viewBox="0 0 340 92"
              fill="none"
              className="w-64 md:w-80 h-auto drop-shadow-[0_2px_10px_rgba(20,13,8,0.6)]"
            >
              {/* Subtle connecting lead ropes */}
              <path
                d="M52 46 Q92 54 132 42 M186 44 Q216 52 246 42"
                stroke="#F2B863"
                strokeOpacity="0.45"
                strokeWidth="1.1"
              />

              {/* Guide walking ahead on foot (leftmost, leading caravan leftward) */}
              <g className="animate-camel-stride" style={{ animationDelay: '0s' }}>
                <circle cx="38" cy="40" r="4.2" fill="#1D130C" stroke="#F2B863" strokeOpacity="0.4" strokeWidth="0.6" />
                <path
                  d="M34 38 C35 34, 41 34, 42 38 Z"
                  fill="#945418"
                />
                <path
                  d="M35 45 L41 45 L43 63 L39 63 L38 77 L35 77 L36 63 L33 76 L30 75 L34 60 Z"
                  fill="#1D130C"
                />
              </g>

              {/* Lead Camel + Rider */}
              <g className="animate-camel-stride" style={{ animationDelay: '0.25s' }}>
                <path
                  d="M120 42 C125 32, 134 26, 144 26 C152 26, 158 34, 165 37 C171 39, 176 37, 179 42 C181 47, 180 54, 177 58 L175 78 L171 78 L171 58 L164 58 L162 78 L158 78 L158 58 C150 58, 141 58, 134 57 L132 78 L128 78 L128 57 L122 77 L118 76 L122 55 C115 53, 108 46, 104 38 C101 32, 97 31, 93 33 C91 34, 90 31, 92 29 C96 26, 102 27, 107 34 C111 40, 115 44, 120 42 Z"
                  fill="#1D130C"
                  stroke="#F2B863"
                  strokeOpacity="0.32"
                  strokeWidth="0.7"
                />
                {/* Rider silhouette */}
                <circle cx="143" cy="17" r="3.4" fill="#1D130C" />
                <path d="M139 21 L147 21 L149 30 L138 30 Z" fill="#1D130C" />
              </g>

              {/* Second Camel + Rider */}
              <g className="animate-camel-stride" style={{ animationDelay: '0.6s' }}>
                <path
                  d="M214 45 C219 36, 227 31, 236 31 C243 31, 249 38, 255 41 C260 42, 265 41, 268 45 C269 50, 268 56, 265 59 L263 78 L260 78 L260 60 L253 60 L251 78 L248 78 L248 60 C241 60, 233 60, 227 59 L225 78 L221 78 L221 59 L216 77 L212 76 L216 57 C210 55, 203 49, 200 42 C197 36, 193 35, 189 37 C187 38, 186 35, 188 33 C192 31, 198 32, 202 38 C206 43, 210 47, 214 45 Z"
                  fill="#1D130C"
                  stroke="#F2B863"
                  strokeOpacity="0.28"
                  strokeWidth="0.65"
                />
                <circle cx="235" cy="23" r="3.1" fill="#1D130C" />
                <path d="M232 26 L239 26 L241 34 L231 34 Z" fill="#1D130C" />
              </g>

              {/* Third Pack Camel */}
              <g className="animate-camel-stride" style={{ animationDelay: '0.95s' }}>
                <path
                  d="M294 48 C298 40, 305 36, 313 36 C319 36, 324 42, 329 44 C333 45, 337 44, 339 48 C340 52, 339 57, 337 60 L335 77 L332 77 L332 61 L326 61 L325 77 L322 77 L322 61 C316 61, 310 61, 305 60 L303 77 L300 77 L300 60 L295 76 L292 75 L295 58 C290 56, 285 51, 282 45 C279 40, 276 39, 273 41 C271 42, 270 39, 272 37 C275 35, 280 36, 284 42 C287 46, 290 49, 294 48 Z"
                  fill="#1D130C"
                  stroke="#F2B863"
                  strokeOpacity="0.24"
                  strokeWidth="0.6"
                />
              </g>
            </svg>
          </div>
        </div>

        <div className="relative z-10 w-full max-w-4xl mx-auto px-gutter-lg md:px-page-margin py-section text-center flex flex-col items-center gap-gutter-lg">
          <div
            className="flex items-center gap-gutter-md hero-rise"
            style={{ animationDelay: '750ms' }}
          >
            <span className="hidden sm:inline-block w-10 h-px bg-dark-primary/70" />
            <span className="font-label text-label-sm uppercase tracking-widest text-dark-on-surface">
              Aaroh Original · Jaisalmer
            </span>
            <span className="hidden sm:inline-block w-10 h-px bg-dark-primary/70" />
          </div>

          <h1
            className="font-display text-display-lg-mobile md:text-display-lg text-dark-on-surface tracking-tight text-balance hero-rise"
            style={{ animationDelay: '900ms' }}
          >
            Reth
          </h1>

          <div
            className="flex items-center gap-gutter-md w-full max-w-xs justify-center hero-rise"
            style={{ animationDelay: '1050ms' }}
          >
            <span className="flex-1 h-px bg-dark-on-surface/50" />
            <span className="font-devanagari text-headline-md text-dark-on-surface">
              रेत
            </span>
            <span className="flex-1 h-px bg-dark-on-surface/50" />
          </div>

          <p
            className="font-display italic text-headline-md text-dark-on-surface max-w-xl text-balance hero-rise"
            style={{ animationDelay: '1200ms' }}
          >
            The desert has a way of bringing you back to yourself.
          </p>

          <p
            className="font-mono text-mono-sm text-dark-on-surface tracking-wide tabular-nums hero-rise"
            style={{ animationDelay: '1350ms' }}
          >
            3 Days · 2 Desert Camp Nights · Jaisalmer to Jaisalmer · January 2027
          </p>

          <div
            className="pt-gutter-sm flex flex-wrap items-center justify-center gap-gutter-md hero-rise"
            style={{ animationDelay: '1500ms' }}
          >
            <a
              href="#days"
              className="inline-flex items-center justify-center px-gutter-xl py-gutter-md rounded-full border border-dark-on-surface/70 bg-dark-surface/45 text-dark-on-surface font-label text-label-sm uppercase tracking-widest transition-colors duration-state-change hover:bg-dark-primary hover:text-dark-on-primary hover:border-dark-primary whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-dark-primary"
            >
              <span>Discover the Journey ↓</span>
            </a>
          </div>
        </div>

        <div
          aria-hidden="true"
          className="absolute bottom-0 inset-x-0 w-full overflow-hidden leading-none pointer-events-none"
        >
          <svg
            viewBox="0 0 1440 80"
            preserveAspectRatio="none"
            className="w-full h-12 md:h-16 fill-light-surface"
          >
            <path d="M0,48 C280,10 540,76 860,36 C1120,4 1300,48 1440,28 L1440,80 L0,80 Z" />
          </svg>
        </div>
      </section>
    </>
  );
}

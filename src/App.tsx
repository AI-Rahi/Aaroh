import { useEffect, useState } from 'react';
import { desertAudio } from './audio/desertAudio';
import { PalaceDomeClipDef } from './components/AarohMark';
import { ClosingAndEnquiryModal } from './components/ClosingAndEnquiryModal';
import { EssenceAndExperiences } from './components/EssenceAndExperiences';
import { HeroAndNav } from './components/HeroAndNav';
import { OpeningCurtain } from './components/PageAtmosphere';
import { StoryItineraryAndStay } from './components/StoryItineraryAndStay';
import { TimelineSpotlightFacts } from './components/TimelineSpotlightFacts';

export default function App() {
  const [waypointLabel, setWaypointLabel] = useState('Jaisalmer · Chhatri Ridge');
  const [waypointSub, setWaypointSub] = useState('Aaroh Original · 3 Days');
  const [enquiryOpen, setEnquiryOpen] = useState(false);

  const [scrollProgress, setScrollProgress] = useState(0);

  useEffect(() => {
    const cleanupAudio = desertAudio.initAutoLightMusic();

    const scrollSections = Array.from(
      document.querySelectorAll<HTMLElement>('[data-scroll-label]')
    );
    const revealEls = Array.from(
      document.querySelectorAll<HTMLElement>(
        '.reveal-slow, .timeline-milestone, .scroll-image-warmth'
      )
    );

    let rafId = 0;
    const updateProgress = () => {
      const maxScroll =
        document.documentElement.scrollHeight - window.innerHeight;
      const ratio = maxScroll > 0 ? Math.min(1, Math.max(0, window.scrollY / maxScroll)) : 0;
      setScrollProgress(ratio);
      rafId = 0;
    };

    const handleScroll = () => {
      if (!rafId) {
        rafId = window.requestAnimationFrame(updateProgress);
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    updateProgress();

    if (!('IntersectionObserver' in window)) {
      revealEls.forEach((el) => el.classList.add('is-visible'));
      return () => {
        cleanupAudio();
        window.removeEventListener('scroll', handleScroll);
        if (rafId) window.cancelAnimationFrame(rafId);
      };
    }

    const sectionObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const lbl = entry.target.getAttribute('data-scroll-label');
            const sub = entry.target.getAttribute('data-scroll-sub');
            if (lbl) setWaypointLabel(lbl);
            if (sub) setWaypointSub(sub);
          }
        });
      },
      { threshold: 0.3 }
    );

    scrollSections.forEach((sec) => sectionObserver.observe(sec));

    const revealObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
          }
        });
      },
      { threshold: 0.12 }
    );

    revealEls.forEach((el) => revealObserver.observe(el));

    return () => {
      cleanupAudio();
      window.removeEventListener('scroll', handleScroll);
      if (rafId) window.cancelAnimationFrame(rafId);
      sectionObserver.disconnect();
      revealObserver.disconnect();
    };
  }, []);

  return (
    <div className="min-h-screen flex flex-col">
      <OpeningCurtain />
      <div
        aria-hidden="true"
        className="fixed top-0 inset-x-0 z-50 h-[2px] pointer-events-none bg-transparent"
      >
        <div
          className="h-full origin-left bg-gradient-to-r from-dark-primary via-light-primary to-light-tertiary transition-transform duration-150 ease-out"
          style={{ transform: `scaleX(${scrollProgress})` }}
        />
      </div>
      <PalaceDomeClipDef />
      <HeroAndNav />
      <main>
        <EssenceAndExperiences />
        <StoryItineraryAndStay />
        <TimelineSpotlightFacts />
      </main>
      <ClosingAndEnquiryModal
        waypointLabel={waypointLabel}
        waypointSub={waypointSub}
        enquiryOpen={enquiryOpen}
        onOpenEnquiry={() => setEnquiryOpen(true)}
        onCloseEnquiry={() => setEnquiryOpen(false)}
      />
    </div>
  );
}

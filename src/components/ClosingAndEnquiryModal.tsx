import { FormEvent, useEffect, useState } from 'react';
import { CheckCircle2, Compass, Music2, X } from 'lucide-react';
import { desertAudio } from '../audio/desertAudio';
import { HERO_IMAGE } from '../data/journeyData';
import { AarohWordmark } from './AarohMark';
import { DesertSandMotes, StarlightMotes } from './PageAtmosphere';

interface SavedEnquiry {
  id: string;
  name: string;
  email: string;
  phone: string;
  guests: string;
  preferredMonth: string;
  notes: string;
  submittedAt: string;
}

interface ClosingAndEnquiryModalProps {
  waypointLabel: string;
  waypointSub: string;
  enquiryOpen: boolean;
  onOpenEnquiry: () => void;
  onCloseEnquiry: () => void;
}

const STORAGE_KEY = 'aaroh_reth_enquiries';

export function ClosingAndEnquiryModal({
  waypointLabel,
  waypointSub,
  enquiryOpen,
  onOpenEnquiry,
  onCloseEnquiry,
}: ClosingAndEnquiryModalProps) {
  const [windOn, setWindOn] = useState(false);

  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [guests, setGuests] = useState('2 Travellers');
  const [preferredMonth, setPreferredMonth] = useState('January 2027');
  const [notes, setNotes] = useState('');
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [submittedEnquiry, setSubmittedEnquiry] = useState<SavedEnquiry | null>(
    null
  );
  const [recentEnquiries, setRecentEnquiries] = useState<SavedEnquiry[]>(() => {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      return raw ? (JSON.parse(raw) as SavedEnquiry[]) : [];
    } catch {
      return [];
    }
  });

  useEffect(() => {
    return desertAudio.subscribe(setWindOn);
  }, []);

  useEffect(() => {
    if (!enquiryOpen) return;
    function onKeyDown(e: KeyboardEvent) {
      if (e.key === 'Escape') {
        onCloseEnquiry();
      }
    }
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [enquiryOpen, onCloseEnquiry]);

  function handleToggleSound() {
    const nextState = desertAudio.toggleWindAmbience();
    setWindOn(nextState);
  }

  function handleSubmit(e: FormEvent) {
    e.preventDefault();
    setErrorMsg(null);

    const trimmedName = name.trim();
    const trimmedEmail = email.trim();
    const trimmedPhone = phone.trim();

    if (trimmedName.length < 2) {
      setErrorMsg('Please enter your name.');
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmedEmail)) {
      setErrorMsg('Please enter a valid email address.');
      return;
    }
    if (trimmedPhone.length > 0 && trimmedPhone.replace(/\D/g, '').length < 7) {
      setErrorMsg('Please enter a valid phone number or leave it blank.');
      return;
    }

    const record: SavedEnquiry = {
      id: `${Date.now()}`,
      name: trimmedName,
      email: trimmedEmail,
      phone: trimmedPhone,
      guests,
      preferredMonth,
      notes: notes.trim(),
      submittedAt: new Date().toLocaleDateString('en-IN', {
        day: 'numeric',
        month: 'short',
        year: 'numeric',
      }),
    };

    const updated = [record, ...recentEnquiries].slice(0, 5);
    setRecentEnquiries(updated);
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(updated));
    } catch {
      // Ignore storage quota issues
    }
    setSubmittedEnquiry(record);
    setName('');
    setEmail('');
    setPhone('');
    setNotes('');
  }

  return (
    <>
      <div className="bg-light-surface relative leading-none">
        <div className="max-w-6xl mx-auto px-gutter-lg md:px-page-margin flex justify-end pb-gutter-xs">
          <span className="font-mono text-mono-sm uppercase tracking-widest text-light-primary">
            ✦ Nightfall on the Dunes · Leave the Noise Behind
          </span>
        </div>
        <svg
          viewBox="0 0 1440 64"
          preserveAspectRatio="none"
          className="w-full h-10 md:h-14 fill-dark-surface"
          aria-hidden="true"
        >
          <path d="M0,40 C300,8 640,68 980,26 C1180,4 1340,44 1440,22 L1440,64 L0,64 Z" />
        </svg>
      </div>

      <section
        id="reserve"
        data-scroll-label="Leave the Noise Behind"
        data-scroll-sub="Enquire · Jaisalmer"
        className="relative bg-dark-surface text-dark-on-surface py-section px-gutter-lg md:px-page-margin overflow-hidden"
      >
        <StarlightMotes />
        <div className="relative z-10 max-w-3xl mx-auto text-center flex flex-col items-center gap-gutter-lg">
          <span className="font-devanagari text-headline-lg-mobile md:text-headline-lg text-dark-primary reveal-slow">
            रेत · Reth
          </span>
          <h2
            className="font-display text-display-md-mobile md:text-display-md text-dark-on-surface text-balance reveal-slow"
            style={{ transitionDelay: '120ms' }}
          >
            Leave the noise behind.
          </h2>
          <p
            className="font-display italic text-headline-md text-dark-on-surface-variant reveal-slow"
            style={{ transitionDelay: '240ms' }}
          >
            Travel Towards Your Real Self.
          </p>

          <div
            className="flex flex-wrap items-center justify-center gap-gutter-md pt-gutter-sm reveal-slow"
            style={{ transitionDelay: '340ms' }}
          >
            <button
              type="button"
              onClick={() => {
                setSubmittedEnquiry(null);
                onOpenEnquiry();
              }}
              className="inline-flex items-center justify-center px-gutter-xl py-gutter-md rounded-full bg-dark-primary text-dark-on-primary font-label text-label-sm uppercase tracking-widest transition-colors duration-state-change hover:bg-light-primary-container hover:text-light-on-primary-container whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-dark-primary"
            >
              <span>Enquire About Reth</span>
            </button>

            <a
              href="mailto:aarohescapes@gmail.com"
              className="inline-flex items-center justify-center px-gutter-xl py-gutter-md rounded-full border border-dark-outline-variant text-dark-on-surface font-label text-label-sm uppercase tracking-widest transition-colors duration-state-change hover:bg-dark-surface-container-high whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-dark-primary"
            >
              <span>Write to Aaroh</span>
            </a>
          </div>

          <p
            className="font-mono text-mono-sm text-dark-on-surface-variant pt-gutter-md tabular-nums reveal-slow"
            style={{ transitionDelay: '440ms' }}
          >
            +91 97270 27061 · aarohescapes@gmail.com · @aarohescapes
          </p>
        </div>
      </section>

      <footer className="relative overflow-hidden bg-[#120D08] text-dark-on-surface-variant">
        {/* Clean Warm Dusk Desert Horizon Photography Layer + Soft Sandstone Vignette */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 overflow-hidden"
        >
          <img
            src={HERO_IMAGE}
            alt=""
            referrerPolicy="no-referrer"
            className="w-full h-full object-cover object-center opacity-28 animate-hero-desert"
          />
          <div
            className="absolute inset-0"
            style={{
              background:
                'linear-gradient(to bottom, #1A130D 0%, rgba(18, 13, 8, 0.68) 45%, rgba(14, 10, 6, 0.92) 100%)',
            }}
          />
        </div>

        {/* Carved Sonar Qila & Thar Dune Silhouette Border along Top of Footer */}
        <svg
          viewBox="0 0 1440 56"
          preserveAspectRatio="none"
          aria-hidden="true"
          className="relative z-10 w-full h-8 md:h-11 block text-[#1A130D] fill-current"
        >
          <path d="M0,0 L1440,0 L1440,22 C1310,36 1160,12 980,28 C820,42 740,14 680,14 L672,14 L672,22 L658,22 L658,12 Q646,2 634,12 L634,22 L620,22 L620,16 L604,16 L604,28 C440,46 210,12 0,32 Z" />
        </svg>

        <DesertSandMotes />

        <div className="relative z-10 max-w-6xl mx-auto px-gutter-lg md:px-page-margin py-gutter-xl flex flex-col md:flex-row items-center justify-between gap-gutter-lg">
          <a
            href="#top"
            className="flex items-center gap-gutter-sm group focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-dark-primary rounded-sm"
          >
            <AarohWordmark size={28} />
          </a>

          <nav
            aria-label="Footer navigation"
            className="flex flex-wrap items-center justify-center gap-x-gutter-lg gap-y-2 font-label text-label-sm uppercase tracking-widest text-dark-on-surface-variant"
          >
            <a href="#essence" className="hover:text-dark-primary transition-colors">
              Essence
            </a>
            <a href="#experiences" className="hover:text-dark-primary transition-colors">
              The Evening
            </a>
            <a href="#days" className="hover:text-dark-primary transition-colors">
              Itinerary
            </a>
            <a href="#culture-heritage" className="hover:text-dark-primary transition-colors">
              Heritage
            </a>
          </nav>

          <span className="font-mono text-mono-sm text-dark-primary/90">
            Jaisalmer · Rajasthan · India
          </span>
        </div>
      </footer>

      {/* Floating Desert Soundscape Toggle */}
      <button
        type="button"
        aria-pressed={windOn}
        onClick={handleToggleSound}
        className="fixed bottom-6 left-6 z-40 hidden md:inline-flex items-center gap-gutter-sm px-gutter-md py-gutter-sm rounded-full bg-dark-surface/95 text-dark-on-surface border border-dark-primary/50 shadow-lg backdrop-blur-sm transition-all duration-surface-enter hover:border-dark-primary whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-dark-primary"
      >
        <Music2
          size={14}
          className={windOn ? 'text-dark-primary' : 'text-dark-outline'}
          aria-hidden="true"
        />
        <span className="font-mono text-mono-sm text-dark-on-surface">
          {windOn ? 'Desert Sound · On' : 'Desert Sound · Off'}
        </span>
      </button>

      {/* Floating Scroll-Triggered Desert Waypoint */}
      <aside
        aria-live="polite"
        className="fixed bottom-6 right-6 z-40 hidden md:flex items-center gap-gutter-sm px-gutter-md py-gutter-sm rounded-full bg-dark-surface/95 text-dark-on-surface border border-dark-primary/50 shadow-lg backdrop-blur-sm transition-all duration-surface-enter"
      >
        <Compass size={14} className="text-dark-primary shrink-0" aria-hidden="true" />
        <span className="font-title text-body-md text-dark-on-surface whitespace-nowrap">
          {waypointLabel}
        </span>
        <span className="text-dark-outline" aria-hidden="true">
          ·
        </span>
        <span className="font-mono text-mono-sm text-dark-primary whitespace-nowrap">
          {waypointSub}
        </span>
      </aside>

      {/* Heritage Enquiry Modal */}
      {enquiryOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="enquiry-modal-title"
          className="fixed inset-0 z-50 flex items-center justify-center p-gutter-md bg-dark-surface-dim/80 backdrop-blur-sm"
        >
          <div className="relative w-full max-w-lg rounded-md bg-light-surface text-light-on-surface border border-light-outline-variant shadow-2xl p-gutter-xl max-h-[90vh] overflow-y-auto">
            <button
              type="button"
              onClick={onCloseEnquiry}
              aria-label="Close enquiry dialog"
              className="absolute top-gutter-md right-gutter-md w-10 h-10 inline-flex items-center justify-center rounded-full border border-light-outline-variant text-light-on-surface-variant hover:text-light-primary hover:border-light-primary transition-colors cursor-pointer"
            >
              <X size={18} />
            </button>

            <div className="flex flex-col gap-gutter-xs pr-8 mb-gutter-lg">
              <span className="font-label text-label-sm uppercase tracking-widest text-light-primary">
                Aaroh Escapes · Jaisalmer
              </span>
              <h3
                id="enquiry-modal-title"
                className="font-display text-headline-lg text-light-on-surface"
              >
                Enquire About Reth
              </h3>
              <p className="font-body text-body-md text-light-on-surface-variant">
                Share your preferred dates and group size, or reach us directly on
                WhatsApp for January 2027 camp availability.
              </p>
            </div>

            {submittedEnquiry ? (
              <div className="flex flex-col gap-gutter-md p-gutter-lg rounded-md bg-light-surface-container-low border border-light-outline-variant">
                <div className="flex items-center gap-gutter-sm text-light-primary">
                  <CheckCircle2 size={22} aria-hidden="true" />
                  <h4 className="font-title text-title-lg text-light-on-surface">
                    Enquiry Saved
                  </h4>
                </div>
                <p className="font-body text-body-md text-light-on-surface-variant">
                  Thank you,{' '}
                  <strong className="font-semibold text-light-on-surface">
                    {submittedEnquiry.name}
                  </strong>
                  . Your note for{' '}
                  <span className="font-mono text-mono-sm text-light-primary">
                    {submittedEnquiry.guests} · {submittedEnquiry.preferredMonth}
                  </span>{' '}
                  is ready. You can also send it directly via WhatsApp or email.
                </p>
                <div className="flex flex-wrap gap-gutter-sm pt-gutter-xs">
                  <a
                    href={`https://wa.me/919727027061?text=${encodeURIComponent(
                      `Namaste Aaroh Escapes, I would like to enquire about Reth (Jaisalmer Heritage Edition) for ${submittedEnquiry.guests} in ${submittedEnquiry.preferredMonth}. Name: ${submittedEnquiry.name} (${submittedEnquiry.email}).`
                    )}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center px-gutter-lg py-gutter-sm rounded-full bg-light-primary text-light-on-primary font-label text-label-sm uppercase tracking-widest hover:bg-light-primary-container transition-colors whitespace-nowrap"
                  >
                    Continue on WhatsApp
                  </a>
                  <button
                    type="button"
                    onClick={() => setSubmittedEnquiry(null)}
                    className="inline-flex items-center justify-center px-gutter-lg py-gutter-sm rounded-full border border-light-outline-variant text-light-on-surface font-label text-label-sm uppercase tracking-widest hover:bg-light-surface-container transition-colors whitespace-nowrap cursor-pointer"
                  >
                    New Enquiry
                  </button>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="flex flex-col gap-gutter-md" noValidate>
                {errorMsg && (
                  <p
                    role="alert"
                    className="px-gutter-md py-gutter-sm rounded-sm bg-light-secondary-container text-light-on-secondary-container font-body text-body-md border border-light-outline-variant"
                  >
                    {errorMsg}
                  </p>
                )}

                <div className="flex flex-col gap-1">
                  <label
                    htmlFor="enquiry-name"
                    className="font-label text-label-sm uppercase tracking-wider text-light-on-surface-variant"
                  >
                    Full Name
                  </label>
                  <input
                    id="enquiry-name"
                    type="text"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Ananya Sharma"
                    className="w-full px-gutter-md py-gutter-sm rounded-sm bg-light-surface-container-lowest border border-light-outline-variant text-light-on-surface font-body text-body-md focus:outline-none focus:border-light-primary"
                  />
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-gutter-md">
                  <div className="flex flex-col gap-1">
                    <label
                      htmlFor="enquiry-email"
                      className="font-label text-label-sm uppercase tracking-wider text-light-on-surface-variant"
                    >
                      Email
                    </label>
                    <input
                      id="enquiry-email"
                      type="email"
                      required
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="you@example.com"
                      className="w-full px-gutter-md py-gutter-sm rounded-sm bg-light-surface-container-lowest border border-light-outline-variant text-light-on-surface font-body text-body-md focus:outline-none focus:border-light-primary"
                    />
                  </div>
                  <div className="flex flex-col gap-1">
                    <label
                      htmlFor="enquiry-phone"
                      className="font-label text-label-sm uppercase tracking-wider text-light-on-surface-variant"
                    >
                      Phone / WhatsApp (Optional)
                    </label>
                    <input
                      id="enquiry-phone"
                      type="tel"
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      placeholder="+91 98..."
                      className="w-full px-gutter-md py-gutter-sm rounded-sm bg-light-surface-container-lowest border border-light-outline-variant text-light-on-surface font-body text-body-md focus:outline-none focus:border-light-primary"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-gutter-md">
                  <div className="flex flex-col gap-1">
                    <label
                      htmlFor="enquiry-guests"
                      className="font-label text-label-sm uppercase tracking-wider text-light-on-surface-variant"
                    >
                      Group Size
                    </label>
                    <select
                      id="enquiry-guests"
                      value={guests}
                      onChange={(e) => setGuests(e.target.value)}
                      className="w-full px-gutter-md py-gutter-sm rounded-sm bg-light-surface-container-lowest border border-light-outline-variant text-light-on-surface font-body text-body-md focus:outline-none focus:border-light-primary"
                    >
                      <option>1 Solo Traveller</option>
                      <option>2 Travellers</option>
                      <option>3–4 Family / Small Group</option>
                      <option>5–8 Private Group</option>
                    </select>
                  </div>
                  <div className="flex flex-col gap-1">
                    <label
                      htmlFor="enquiry-month"
                      className="font-label text-label-sm uppercase tracking-wider text-light-on-surface-variant"
                    >
                      Preferred Window
                    </label>
                    <select
                      id="enquiry-month"
                      value={preferredMonth}
                      onChange={(e) => setPreferredMonth(e.target.value)}
                      className="w-full px-gutter-md py-gutter-sm rounded-sm bg-light-surface-container-lowest border border-light-outline-variant text-light-on-surface font-body text-body-md focus:outline-none focus:border-light-primary"
                    >
                      <option>January 2027</option>
                      <option>February 2027</option>
                      <option>November 2027</option>
                      <option>December 2027</option>
                    </select>
                  </div>
                </div>

                <div className="flex flex-col gap-1">
                  <label
                    htmlFor="enquiry-notes"
                    className="font-label text-label-sm uppercase tracking-wider text-light-on-surface-variant"
                  >
                    Notes or Questions
                  </label>
                  <textarea
                    id="enquiry-notes"
                    rows={3}
                    value={notes}
                    onChange={(e) => setNotes(e.target.value)}
                    placeholder="Dietary notes, arrival time in Jaisalmer, or questions about the desert camp..."
                    className="w-full px-gutter-md py-gutter-sm rounded-sm bg-light-surface-container-lowest border border-light-outline-variant text-light-on-surface font-body text-body-md focus:outline-none focus:border-light-primary"
                  />
                </div>

                <div className="flex flex-wrap items-center justify-between gap-gutter-md pt-gutter-sm border-t border-light-outline-variant">
                  <a
                    href="https://wa.me/919727027061"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="font-mono text-mono-sm text-light-primary hover:underline"
                  >
                    Direct WhatsApp →
                  </a>
                  <button
                    type="submit"
                    className="inline-flex items-center justify-center px-gutter-xl py-gutter-sm rounded-full bg-light-primary text-light-on-primary font-label text-label-sm uppercase tracking-widest hover:bg-light-primary-container transition-colors whitespace-nowrap cursor-pointer"
                  >
                    Submit Enquiry
                  </button>
                </div>
              </form>
            )}

            {recentEnquiries.length > 0 && (
              <div className="mt-gutter-lg pt-gutter-md border-t border-light-outline-variant">
                <span className="font-label text-label-sm uppercase tracking-wider text-light-on-surface-variant block mb-gutter-xs">
                  Your Recent Saved Enquiries
                </span>
                <ul className="flex flex-col gap-1.5">
                  {recentEnquiries.slice(0, 2).map((item) => (
                    <li
                      key={item.id}
                      className="flex items-center justify-between font-mono text-mono-sm text-light-on-surface-variant"
                    >
                      <span>
                        {item.name} · {item.guests}
                      </span>
                      <span className="text-light-primary">{item.preferredMonth}</span>
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </div>
        </div>
      )}
    </>
  );
}

export function PalaceDomeClipDef() {
  return (
    <svg
      width="0"
      height="0"
      className="absolute pointer-events-none"
      aria-hidden="true"
    >
      <defs>
        <clipPath id="palace-dome-clip" clipPathUnits="objectBoundingBox">
          <path d="M 0,1 L 0,0.42 C 0,0.28 0.10,0.22 0.18,0.19 C 0.25,0.16 0.32,0.11 0.39,0.06 C 0.44,0.025 0.48,0.005 0.50,0 C 0.52,0.005 0.56,0.025 0.61,0.06 C 0.68,0.11 0.75,0.16 0.82,0.19 C 0.90,0.22 1,0.28 1,0.42 L 1,1 Z" />
        </clipPath>
      </defs>
    </svg>
  );
}

interface AarohLogoProps {
  size?: number;
  className?: string;
}

export function AarohLogoIcon({ size = 34, className = '' }: AarohLogoProps) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 100 96"
      fill="currentColor"
      aria-hidden="true"
      className={className}
    >
      <path d="M50 6 C46 19 39 29 31 38 C40 33 46 27 50 20 C54 27 60 33 69 38 C61 29 54 19 50 6 Z" />
      <path d="M50 28 C44 41 34 52 22 62 C34 56 44 49 50 41 C56 49 66 56 78 62 C66 52 56 41 50 28 Z" />
      <path d="M50 50 C42 64 29 76 13 86 C29 79 42 71 50 63 C58 71 71 79 87 86 C71 76 58 64 50 50 Z" />
    </svg>
  );
}

export function AarohWordmark({ size = 34 }: { size?: number }) {
  return (
    <span className="inline-flex items-center gap-gutter-sm shrink-0">
      <AarohLogoIcon
        size={size}
        className="text-dark-on-surface transition-transform duration-state-change group-hover:scale-105 shrink-0"
      />
      <span className="flex flex-col items-center leading-none">
        <span className="font-display text-title-lg tracking-wider text-dark-on-surface whitespace-nowrap">
          Aaroh
        </span>
        <span className="flex items-center gap-1.5 mt-0.5">
          <span className="w-2.5 h-px bg-dark-primary" />
          <span className="font-label text-[10px] leading-none uppercase tracking-widest text-dark-primary whitespace-nowrap">
            Escapes
          </span>
          <span className="w-2.5 h-px bg-dark-primary" />
        </span>
      </span>
    </span>
  );
}

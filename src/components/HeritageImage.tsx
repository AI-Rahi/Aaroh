import { useState } from 'react';

interface HeritageImageProps {
  src: string;
  alt: string;
  className?: string;
}

export function HeritageImage({ src, alt, className = '' }: HeritageImageProps) {
  const [failed, setFailed] = useState(false);

  if (failed) {
    return (
      <div
        role="img"
        aria-label={alt}
        className={`flex flex-col items-center justify-center bg-gradient-to-br from-light-surface-container to-light-surface-dim text-light-on-surface-variant p-gutter-lg text-center ${className}`}
      >
        <span className="font-devanagari text-headline-md text-light-primary mb-1">
          रेत
        </span>
        <span className="font-display italic text-body-md max-w-xs text-balance">
          {alt}
        </span>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      referrerPolicy="no-referrer"
      onError={() => setFailed(true)}
      className={className}
    />
  );
}

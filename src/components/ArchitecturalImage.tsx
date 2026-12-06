import { useState } from 'react';
import { Compass } from 'lucide-react';

interface ArchitecturalImageProps {
  src?: string;
  alt: string;
  className?: string;
  fallbackTitle?: string;
  fallbackSubtitle?: string;
  dark?: boolean;
}

export function ArchitecturalImage({
  src,
  alt,
  className = '',
  fallbackTitle,
  fallbackSubtitle,
  dark = false,
}: ArchitecturalImageProps) {
  const [hasError, setHasError] = useState(false);

  if (!src || hasError) {
    return (
      <div
        className={`relative flex flex-col items-center justify-center overflow-hidden p-8 text-center ${
          dark
            ? 'bg-gradient-to-br from-neutral-950 via-neutral-900 to-neutral-800 text-neutral-300'
            : 'bg-gradient-to-br from-neutral-100 via-neutral-200/70 to-neutral-100 text-neutral-700'
        } ${className}`}
        role="img"
        aria-label={alt}
      >
        <div
          className="absolute inset-0 opacity-20"
          style={{
            backgroundImage: dark
              ? 'linear-gradient(rgba(255,255,255,0.12) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.12) 1px, transparent 1px)'
              : 'linear-gradient(rgba(0,0,0,0.08) 1px, transparent 1px), linear-gradient(90deg, rgba(0,0,0,0.08) 1px, transparent 1px)',
            backgroundSize: '32px 32px',
          }}
        />
        <Compass className="relative z-10 mb-3 h-6 w-6 opacity-50" strokeWidth={1.5} />
        {fallbackTitle && (
          <span className="display-font relative z-10 text-sm font-medium tracking-tight">
            {fallbackTitle}
          </span>
        )}
        {fallbackSubtitle && (
          <span className="relative z-10 mt-1 text-xs opacity-60">{fallbackSubtitle}</span>
        )}
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      referrerPolicy="no-referrer"
      onError={() => setHasError(true)}
      className={className}
    />
  );
}

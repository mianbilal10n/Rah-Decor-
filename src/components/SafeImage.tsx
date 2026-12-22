import { useState } from 'react';
import { RahDecorLogo } from './RahDecorLogo';

interface SafeImageProps {
  src: string;
  alt: string;
  className?: string;
  loading?: 'lazy' | 'eager';
  fallbackTitle?: string;
}

/**
 * Resilient editorial image component.
 * Renders a calm champagne-and-ivory monogram fallback if an image ever fails to load.
 */
export function SafeImage({
  src,
  alt,
  className = '',
  loading = 'lazy',
  fallbackTitle,
}: SafeImageProps) {
  const [hasError, setHasError] = useState(false);

  if (hasError) {
    return (
      <div
        role="img"
        aria-label={alt}
        className={`flex flex-col items-center justify-center bg-gradient-to-br from-[#F2EEE7] via-[#E8DCC5]/70 to-[#FAF8F3] p-6 text-center ${className}`}
      >
        <RahDecorLogo variant="monogram" className="h-12 w-12 opacity-80" />
        {fallbackTitle && (
          <p className="mt-3 font-serif text-lg tracking-wide text-[#352E28]">{fallbackTitle}</p>
        )}
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      loading={loading}
      referrerPolicy="no-referrer"
      onError={() => setHasError(true)}
      className={className}
    />
  );
}

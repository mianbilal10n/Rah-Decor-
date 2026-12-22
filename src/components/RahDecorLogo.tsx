interface RahDecorLogoProps {
  variant?: 'primary' | 'monogram' | 'light' | 'dark' | 'favicon';
  tone?: 'light-bg' | 'dark-bg';
  className?: string;
}

/**
 * Bespoke scalable vector identity for Rah Decor.
 * - primary: Horizontal lockup with refined RD monogram and RAH DECOR wordmark
 * - monogram: Compact framed RD crest with delicate botanical flourish
 * - light / dark: Explicit background-tuned horizontal lockups
 * - favicon: Simplified geometric crest optimised for small icons
 */
export function RahDecorLogo({
  variant = 'primary',
  tone = 'light-bg',
  className = '',
}: RahDecorLogoProps) {
  const isDarkBg = variant === 'dark' || (variant !== 'light' && tone === 'dark-bg');

  const inkColor = isDarkBg ? '#FAF8F3' : '#242321';
  const goldColor = isDarkBg ? '#D5BD8A' : '#B89658';
  const subtleGold = isDarkBg ? 'rgba(213, 189, 138, 0.55)' : 'rgba(184, 150, 88, 0.65)';

  if (variant === 'favicon') {
    return (
      <svg
        viewBox="0 0 64 64"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className={className || 'h-8 w-8'}
        role="img"
        aria-label="Rah Decor monogram icon"
      >
        <rect width="64" height="64" fill="#242321" />
        <rect x="6" y="6" width="52" height="52" stroke="#B89658" strokeWidth="1.2" />
        <text
          x="32"
          y="39"
          textAnchor="middle"
          fill="#FAF8F3"
          fontFamily="Cormorant Garamond, Georgia, serif"
          fontSize="24"
          fontWeight="500"
          letterSpacing="1.5"
        >
          RD
        </text>
        <path d="M20 47H44" stroke="#D5BD8A" strokeWidth="0.9" />
      </svg>
    );
  }

  if (variant === 'monogram') {
    return (
      <svg
        viewBox="0 0 72 72"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className={className || 'h-12 w-12'}
        role="img"
        aria-label="Rah Decor RD Monogram"
      >
        {/* Outer fine architectural diamond frame */}
        <path
          d="M36 5L67 36L36 67L5 36L36 5Z"
          stroke={goldColor}
          strokeWidth="0.9"
        />
        <path
          d="M36 10.5L61.5 36L36 61.5L10.5 36L36 10.5Z"
          stroke={subtleGold}
          strokeWidth="0.6"
        />
        {/* Delicate floral stem ticks */}
        <path
          d="M36 14C34.5 16.5 34.5 18 36 19.5C37.5 18 37.5 16.5 36 14Z"
          fill={goldColor}
        />
        <path
          d="M36 58C34.5 55.5 34.5 54 36 52.5C37.5 54 37.5 55.5 36 58Z"
          fill={goldColor}
        />
        {/* Intertwined RD editorial lettering */}
        <text
          x="36"
          y="43"
          textAnchor="middle"
          fill={inkColor}
          fontFamily="Cormorant Garamond, Georgia, serif"
          fontSize="24"
          fontWeight="500"
          letterSpacing="1.5"
        >
          RD
        </text>
      </svg>
    );
  }

  // primary, light, dark horizontal wordmark
  return (
    <span className={`inline-flex items-center gap-3 select-none whitespace-nowrap shrink-0 ${className}`}>
      <svg
        viewBox="0 0 44 44"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="h-9 w-9 shrink-0"
        aria-hidden="true"
      >
        <rect x="2" y="2" width="40" height="40" stroke={goldColor} strokeWidth="0.9" />
        <rect x="5.5" y="5.5" width="33" height="33" stroke={subtleGold} strokeWidth="0.5" />
        <path
          d="M22 8.5L23.2 10.8L22 12.2L20.8 10.8L22 8.5Z"
          fill={goldColor}
        />
        <text
          x="22"
          y="27.5"
          textAnchor="middle"
          fill={inkColor}
          fontFamily="Cormorant Garamond, Georgia, serif"
          fontSize="16"
          fontWeight="500"
          letterSpacing="1"
        >
          RD
        </text>
        <path d="M13 33.5H31" stroke={goldColor} strokeWidth="0.7" />
      </svg>
      <span
        className="font-serif text-[1.375rem] font-medium tracking-[0.2em] leading-none"
        style={{ color: inkColor }}
      >
        RAH DECOR
      </span>
    </span>
  );
}

import { MessageCircle } from 'lucide-react';
import { BusinessConfig, buildGeneralWhatsAppMessage, buildWhatsAppUrl } from '../data/BusinessConfig';

interface WhatsAppButtonProps {
  message?: string;
  label?: string;
  variant?: 'solid' | 'outline' | 'dark' | 'link' | 'floating';
  className?: string;
}

/**
 * Reusable contextual WhatsApp enquiry action targeting +1 236-234-3300.
 */
export function WhatsAppButton({
  message,
  label = 'Inquire on WhatsApp',
  variant = 'solid',
  className = '',
}: WhatsAppButtonProps) {
  const href = buildWhatsAppUrl(message ?? buildGeneralWhatsAppMessage());

  if (variant === 'floating') {
    return (
      <a
        href={href}
        target="_blank"
        rel="noopener noreferrer"
        aria-label={`Inquire with ${BusinessConfig.business.name} on WhatsApp (${BusinessConfig.business.displayPhone})`}
        style={{
          bottom: 'max(1.25rem, env(safe-area-inset-bottom))',
          right: 'max(1.25rem, env(safe-area-inset-right))',
        }}
        className={`fixed z-40 flex h-14 w-14 items-center justify-center rounded-full bg-[#25D366] text-white shadow-[0_8px_24px_rgba(36,35,33,0.22)] transition-transform duration-200 hover:scale-105 hover:bg-[#20be5b] focus-visible:outline-offset-4 md:h-[60px] md:w-[60px] ${className}`}
      >
        <svg
          viewBox="0 0 24 24"
          className="h-7 w-7 fill-current"
          aria-hidden="true"
        >
          <path d="M12.04 2C6.58 2 2.13 6.45 2.13 11.91c0 1.75.46 3.45 1.32 4.95L2.05 22l5.25-1.38a9.87 9.87 0 0 0 4.74 1.21h.01c5.46 0 9.91-4.45 9.91-9.91C21.96 6.45 17.5 2 12.04 2Zm5.79 14.01c-.24.68-1.42 1.31-1.95 1.38-.51.07-1.15.1-1.85-.12-.42-.14-.97-.32-1.67-.62-2.94-1.27-4.86-4.23-5.01-4.43-.15-.2-1.2-1.59-1.2-3.04 0-1.44.75-2.15 1.02-2.44.27-.29.59-.37.78-.37.2 0 .39 0 .56.01.18.01.42-.07.66.5.24.59.83 2.02.9 2.17.07.15.12.32.02.52-.1.2-.15.32-.29.49-.15.17-.31.38-.44.51-.15.15-.3.31-.13.6.17.29.76 1.25 1.63 2.02 1.12 1 2.06 1.31 2.35 1.46.29.15.46.12.63-.07.17-.2.73-.85.92-1.14.2-.29.39-.24.66-.15.27.1 1.71.81 2 .95.29.15.49.22.56.34.07.12.07.71-.17 1.39Z" />
        </svg>
      </a>
    );
  }

  if (variant === 'link') {
    return (
      <a
        href={href}
        target="_blank"
        rel="noopener noreferrer"
        className={`group inline-flex items-center gap-2 border-b border-[#B89658]/60 pb-0.5 text-[13px] font-medium tracking-[0.04em] text-[#242321] transition-colors duration-200 hover:border-[#242321] hover:text-[#352E28] whitespace-nowrap shrink-0 ${className}`}
      >
        <MessageCircle className="h-3.5 w-3.5 text-[#B89658] transition-transform duration-200 group-hover:translate-x-0.5" aria-hidden="true" />
        <span>{label}</span>
      </a>
    );
  }

  const baseStyles =
    'inline-flex items-center justify-center gap-2.5 px-7 py-3.5 text-[13px] font-medium tracking-[0.08em] uppercase transition-all duration-200 whitespace-nowrap shrink-0 cursor-pointer';

  const variantStyles = {
    solid: 'bg-[#B89658] text-[#FAF8F3] hover:bg-[#9f7f44]',
    dark: 'bg-[#242321] text-[#FAF8F3] hover:bg-[#352E28]',
    outline:
      'border border-[#FAF8F3]/75 bg-transparent text-[#FAF8F3] hover:bg-[#FAF8F3] hover:text-[#242321]',
  };

  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className={`${baseStyles} ${variantStyles[variant]} ${className}`}
    >
      <MessageCircle className="h-4 w-4 shrink-0" aria-hidden="true" />
      <span>{label}</span>
    </a>
  );
}

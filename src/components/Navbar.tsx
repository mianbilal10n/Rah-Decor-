import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Menu, X } from 'lucide-react';
import { RahDecorLogo } from './RahDecorLogo';
import { BusinessConfig, buildGeneralWhatsAppMessage, buildWhatsAppUrl } from '../data/BusinessConfig';

const NAV_LINKS = [
  { label: 'Home', href: '#home' },
  { label: 'About', href: '#about' },
  { label: 'Wedding Planning', href: '#wedding-planning' },
  { label: 'Wedding Decoration', href: '#wedding-decoration' },
  { label: 'Our Work', href: '#our-work' },
  { label: 'FAQs', href: '#faqs' },
  { label: 'Contact', href: '#contact' },
];

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 36);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setMenuOpen(false);
    };
    if (menuOpen) {
      document.addEventListener('keydown', onKeyDown);
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.removeEventListener('keydown', onKeyDown);
      document.body.style.overflow = '';
    };
  }, [menuOpen]);

  const isSolid = scrolled || menuOpen;

  return (
    <>
      <header
        className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${
          isSolid
            ? 'border-b border-[#E7E0D5] bg-[#FAF8F3]/95 backdrop-blur-md'
            : 'border-b border-[#FAF8F3]/20 bg-[#242321]/35 backdrop-blur-[2px]'
        }`}
      >
        <div className="mx-auto flex h-[72px] max-w-[1320px] items-center justify-between gap-6 px-5 sm:px-8 lg:h-[82px]">
          {/* Zone 1: Clean single-element logo lockup */}
          <a
            href="#home"
            onClick={() => setMenuOpen(false)}
            aria-label={`${BusinessConfig.business.name} — Home`}
            className="shrink-0 whitespace-nowrap"
          >
            <RahDecorLogo tone={isSolid ? 'light-bg' : 'dark-bg'} />
          </a>

          {/* Zone 2: Horizontal navigation on desktop */}
          <nav
            aria-label="Primary navigation"
            className="hidden items-center gap-6 xl:flex 2xl:gap-7"
          >
            {NAV_LINKS.map((item) => (
              <a
                key={item.href}
                href={item.href}
                className={`relative whitespace-nowrap shrink-0 text-[13px] font-medium tracking-[0.04em] transition-colors duration-200 after:absolute after:-bottom-1 after:left-0 after:h-px after:w-0 after:bg-[#B89658] after:transition-all after:duration-200 hover:after:w-full ${
                  isSolid
                    ? 'text-[#352E28] hover:text-[#242321]'
                    : 'text-[#FAF8F3]/95 hover:text-[#FFFFFF]'
                }`}
              >
                {item.label}
              </a>
            ))}
          </nav>

          {/* Zone 3: Single primary CTA + mobile drawer button */}
          <div className="flex shrink-0 items-center gap-3">
            <a
              href="#enquiry"
              className={`hidden items-center justify-center whitespace-nowrap shrink-0 px-6 py-2.5 text-[12px] font-medium uppercase tracking-[0.12em] transition-colors duration-200 sm:inline-flex ${
                isSolid
                  ? 'bg-[#242321] text-[#FAF8F3] hover:bg-[#352E28]'
                  : 'border border-[#D5BD8A] bg-[#B89658]/90 text-[#FAF8F3] hover:bg-[#B89658]'
              }`}
            >
              Inquire Now
            </a>
            <button
              type="button"
              onClick={() => setMenuOpen((prev) => !prev)}
              aria-expanded={menuOpen}
              aria-controls="mobile-navigation-drawer"
              aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
              className={`inline-flex h-11 w-11 items-center justify-center transition-colors xl:hidden ${
                isSolid
                  ? 'text-[#242321] hover:bg-[#F2EEE7]'
                  : 'text-[#FAF8F3] hover:bg-[#FAF8F3]/15'
              }`}
            >
              {menuOpen ? <X className="h-5 w-5" aria-hidden="true" /> : <Menu className="h-5 w-5" aria-hidden="true" />}
            </button>
          </div>
        </div>
      </header>

      {/* Mobile / Tablet Drawer */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            id="mobile-navigation-drawer"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.22 }}
            className="fixed inset-0 z-40 bg-[#FAF8F3] pt-[72px] lg:pt-[82px] xl:hidden"
          >
            <motion.nav
              aria-label="Mobile navigation"
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 8 }}
              transition={{ duration: 0.26, ease: [0.16, 1, 0.3, 1] }}
              className="flex h-full flex-col justify-between overflow-y-auto px-6 pb-10 pt-8 sm:px-10"
            >
              <div className="divide-y divide-[#E7E0D5]">
                {NAV_LINKS.map((item) => (
                  <a
                    key={item.href}
                    href={item.href}
                    onClick={() => setMenuOpen(false)}
                    className="flex min-h-[54px] items-center justify-between font-serif text-[1.65rem] font-normal tracking-[0.02em] text-[#242321] transition-colors hover:text-[#B89658]"
                  >
                    <span>{item.label}</span>
                    <span className="text-[#B89658]" aria-hidden="true">
                      →
                    </span>
                  </a>
                ))}
              </div>

              <div className="mt-8 space-y-3 border-t border-[#E7E0D5] pt-6">
                <a
                  href="#enquiry"
                  onClick={() => setMenuOpen(false)}
                  className="flex min-h-[48px] w-full items-center justify-center bg-[#242321] px-6 text-[13px] font-medium uppercase tracking-[0.12em] text-[#FAF8F3]"
                >
                  Inquire Now
                </a>
                <a
                  href={buildWhatsAppUrl(buildGeneralWhatsAppMessage())}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => setMenuOpen(false)}
                  className="flex min-h-[48px] w-full items-center justify-center border border-[#B89658] px-6 text-[13px] font-medium uppercase tracking-[0.12em] text-[#242321]"
                >
                  Inquire on WhatsApp
                </a>
                <p className="pt-2 text-center text-[13px] text-[#81776B]">
                  {BusinessConfig.business.locationDisplay} · {BusinessConfig.business.displayPhone}
                </p>
              </div>
            </motion.nav>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}

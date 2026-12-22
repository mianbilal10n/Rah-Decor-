import { motion, useReducedMotion } from 'framer-motion';
import { INSPIRATION_MEDIA, BusinessConfig, buildGeneralWhatsAppMessage } from '../data/BusinessConfig';
import { SafeImage } from './SafeImage';
import { WhatsAppButton } from './WhatsAppButton';

export function HeroSection() {
  const prefersReducedMotion = useReducedMotion();

  return (
    <section
      id="home"
      aria-label="Rah Decor Vancouver wedding planning and decoration hero"
      className="relative flex min-h-[92vh] w-full items-center justify-center overflow-hidden bg-[#242321] pt-24 pb-16 sm:min-h-screen sm:pt-28 sm:pb-20"
    >
      {/* Full-bleed inspiration background image with subtle scale motion */}
      <motion.div
        aria-hidden="true"
        initial={prefersReducedMotion ? false : { scale: 1.04 }}
        animate={prefersReducedMotion ? undefined : { scale: 1.0 }}
        transition={{ duration: 1.6, ease: [0.16, 1, 0.3, 1] }}
        className="absolute inset-0"
      >
        <SafeImage
          src={INSPIRATION_MEDIA.heroReception}
          alt="Luxury glass-atrium wedding reception styled with sheer ivory drapery, floral arrangements, and warm candlelight — aesthetic inspiration"
          loading="eager"
          className="h-full w-full object-cover object-center"
        />
      </motion.div>

      {/* Measured contrast scrim ensuring accessible legibility across centre-aligned copy */}
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-gradient-to-b from-[#242321]/72 via-[#242321]/56 to-[#242321]/78"
      />
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(36,35,33,0.42)_0%,rgba(36,35,33,0.18)_70%)]"
      />

      {/* Subtle architectural hairline border framing the editorial viewport */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-4 hidden border border-[#D5BD8A]/25 sm:inset-7 md:block"
      />

      {/* STRICTLY CENTRE-ALIGNED hero content on desktop, tablet, and mobile */}
      <div className="relative z-10 mx-auto flex w-full max-w-[920px] flex-col items-center px-6 text-center sm:px-10">
        {/* Eyebrow */}
        <motion.div
          initial={prefersReducedMotion ? false : { opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
          className="mb-6 flex items-center justify-center gap-4 text-[12px] font-medium uppercase tracking-[0.26em] text-[#E8DCC5]"
        >
          <span className="hidden h-px w-10 bg-[#D5BD8A]/70 sm:block" aria-hidden="true" />
          <span>Rah Decor · Vancouver, BC</span>
          <span className="hidden h-px w-10 bg-[#D5BD8A]/70 sm:block" aria-hidden="true" />
        </motion.div>

        {/* Main H1 headline */}
        <motion.h1
          initial={prefersReducedMotion ? false : { opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.85, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
          className="font-serif text-[clamp(2.65rem,6.4vw,5.15rem)] font-normal leading-[1.06] tracking-[-0.01em] text-[#FAF8F3]"
        >
          Your Dream Wedding,{' '}
          <span className="block font-editorial italic font-normal text-[#E8DCC5] sm:inline">
            Beautifully Planned.
          </span>
        </motion.h1>

        {/* Supporting text */}
        <motion.p
          initial={prefersReducedMotion ? false : { opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.16, ease: [0.16, 1, 0.3, 1] }}
          className="mt-7 max-w-[640px] text-[15px] leading-[1.75] text-[#FAF8F3]/92 sm:text-[17px]"
        >
          From thoughtful wedding planning to beautifully styled celebrations, Rah Decor brings your
          vision together with creativity, elegance and attention to every detail.
        </motion.p>

        {/* Centre-aligned CTAs */}
        <motion.div
          initial={prefersReducedMotion ? false : { opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.24, ease: [0.16, 1, 0.3, 1] }}
          className="mt-10 flex w-full flex-col items-center justify-center gap-4 sm:w-auto sm:flex-row"
        >
          <WhatsAppButton
            label="Inquire on WhatsApp"
            variant="solid"
            message={buildGeneralWhatsAppMessage()}
            className="w-full sm:w-auto min-h-[50px]"
          />
          <a
            href="#our-work"
            className="inline-flex min-h-[50px] w-full items-center justify-center border border-[#FAF8F3]/70 bg-transparent px-7 py-3.5 text-[13px] font-medium uppercase tracking-[0.08em] text-[#FAF8F3] transition-colors duration-200 hover:bg-[#FAF8F3] hover:text-[#242321] whitespace-nowrap sm:w-auto"
          >
            Explore Our Work
          </a>
        </motion.div>

        {/* Quiet bottom location label */}
        <motion.div
          initial={prefersReducedMotion ? false : { opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.9, delay: 0.34 }}
          className="mt-12 flex flex-col items-center gap-2"
        >
          <span className="h-8 w-px bg-[#D5BD8A]/60" aria-hidden="true" />
          <p className="text-[11px] font-medium uppercase tracking-[0.22em] text-[#E8DCC5]/90">
            Proudly Serving {BusinessConfig.business.city}, {BusinessConfig.business.province}
          </p>
          <p className="text-[11px] text-[#FAF8F3]/60">
            Editorial wedding photography shown as visual inspiration
          </p>
        </motion.div>
      </div>
    </section>
  );
}

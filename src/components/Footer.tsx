import { BusinessConfig, buildGeneralWhatsAppMessage, buildWhatsAppUrl } from '../data/BusinessConfig';
import { RahDecorLogo } from './RahDecorLogo';

interface FooterProps {
  onOpenPrivacy: () => void;
  onOpenTerms: () => void;
}

export function Footer({ onOpenPrivacy, onOpenTerms }: FooterProps) {
  const currentYear = new Intl.DateTimeFormat('en-CA', {
    timeZone: BusinessConfig.business.timezone,
    year: 'numeric',
  }).format(new Date());

  return (
    <footer className="bg-[#242321] text-[#FAF8F3]">
      <div className="mx-auto max-w-[1320px] px-5 pb-12 pt-16 sm:px-8 sm:pt-20">
        {/* Main columns */}
        <div className="grid grid-cols-1 gap-12 border-b border-[#D5BD8A]/20 pb-14 md:grid-cols-2 lg:grid-cols-12">
          {/* Brand introduction */}
          <div className="lg:col-span-4">
            <a href="#home" aria-label="Rah Decor home">
              <RahDecorLogo variant="dark" />
            </a>
            <p className="mt-5 max-w-[340px] text-[14.5px] leading-[1.72] text-[#E8DCC5]/80">
              Wedding planning and wedding decoration serving couples in Vancouver, British
              Columbia, Canada with thoughtful coordination and refined visual styling.
            </p>
            <p className="mt-5 text-[13.5px] text-[#E8DCC5]">
              {BusinessConfig.business.locationDisplay}
            </p>
            <p className="mt-1 tabular-nums">
              <a
                href={BusinessConfig.business.telUrl}
                className="text-[14px] text-[#FAF8F3] underline-offset-4 transition-colors hover:text-[#D5BD8A] hover:underline"
              >
                {BusinessConfig.business.displayPhone}
              </a>
            </p>
            <p className="mt-2">
              <a
                href={buildWhatsAppUrl(buildGeneralWhatsAppMessage())}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-block border-b border-[#D5BD8A]/60 pb-0.5 text-[13px] tracking-[0.06em] text-[#D5BD8A] transition-colors hover:border-[#FAF8F3] hover:text-[#FAF8F3]"
              >
                Inquire on WhatsApp
              </a>
            </p>
          </div>

          {/* Quick navigation */}
          <div className="lg:col-span-2">
            <h3 className="text-[11px] font-medium uppercase tracking-[0.2em] text-[#D5BD8A]">
              Navigation
            </h3>
            <ul className="mt-5 space-y-3 text-[14px] text-[#E8DCC5]/85">
              <li><a href="#home" className="transition-colors hover:text-[#FAF8F3]">Home</a></li>
              <li><a href="#about" className="transition-colors hover:text-[#FAF8F3]">About</a></li>
              <li><a href="#our-work" className="transition-colors hover:text-[#FAF8F3]">Our Work</a></li>
              <li><a href="#faqs" className="transition-colors hover:text-[#FAF8F3]">FAQs</a></li>
              <li><a href="#contact" className="transition-colors hover:text-[#FAF8F3]">Contact</a></li>
            </ul>
          </div>

          {/* Planning services */}
          <div className="lg:col-span-3">
            <h3 className="text-[11px] font-medium uppercase tracking-[0.2em] text-[#D5BD8A]">
              Wedding Planning
            </h3>
            <ul className="mt-5 space-y-3 text-[14px] text-[#E8DCC5]/85">
              <li><a href="#wedding-planning" className="transition-colors hover:text-[#FAF8F3]">Full Wedding Planning</a></li>
              <li><a href="#wedding-planning" className="transition-colors hover:text-[#FAF8F3]">Partial Wedding Planning</a></li>
              <li><a href="#wedding-planning" className="transition-colors hover:text-[#FAF8F3]">Wedding Day Coordination</a></li>
              <li><a href="#wedding-planning" className="transition-colors hover:text-[#FAF8F3]">Wedding Timeline Planning</a></li>
              <li><a href="#wedding-planning" className="transition-colors hover:text-[#FAF8F3]">Wedding Design Consultation</a></li>
            </ul>
          </div>

          {/* Decoration services */}
          <div className="lg:col-span-3">
            <h3 className="text-[11px] font-medium uppercase tracking-[0.2em] text-[#D5BD8A]">
              Wedding Decoration
            </h3>
            <ul className="mt-5 space-y-3 text-[14px] text-[#E8DCC5]/85">
              <li><a href="#wedding-decoration" className="transition-colors hover:text-[#FAF8F3]">Wedding Ceremony Decoration</a></li>
              <li><a href="#wedding-decoration" className="transition-colors hover:text-[#FAF8F3]">Wedding Reception Decoration</a></li>
              <li><a href="#wedding-decoration" className="transition-colors hover:text-[#FAF8F3]">Wedding Stage Decoration</a></li>
              <li><a href="#wedding-decoration" className="transition-colors hover:text-[#FAF8F3]">Floral Decoration</a></li>
              <li><a href="#wedding-decoration" className="transition-colors hover:text-[#FAF8F3]">Table Styling &amp; Entrances</a></li>
            </ul>
          </div>
        </div>

        {/* Closing statement */}
        <div className="border-b border-[#D5BD8A]/20 py-10 text-center">
          <p className="font-serif text-[clamp(1.5rem,3vw,2.2rem)] font-normal italic text-[#E8DCC5]">
            “{BusinessConfig.business.tagline}”
          </p>
        </div>

        {/* Bottom bar */}
        <div className="mt-8 flex flex-col items-center justify-between gap-4 text-[12.5px] text-[#E8DCC5]/70 sm:flex-row">
          <p>
            © {currentYear} {BusinessConfig.business.name}. All rights reserved.
          </p>
          <div className="flex items-center gap-6">
            <button
              type="button"
              onClick={onOpenPrivacy}
              className="transition-colors hover:text-[#FAF8F3] cursor-pointer"
            >
              Privacy Policy
            </button>
            <button
              type="button"
              onClick={onOpenTerms}
              className="transition-colors hover:text-[#FAF8F3] cursor-pointer"
            >
              Terms and Conditions
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
}

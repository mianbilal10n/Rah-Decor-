import { useState } from 'react';
import { Check, Copy, Phone } from 'lucide-react';
import { BusinessConfig, buildGeneralWhatsAppMessage } from '../data/BusinessConfig';
import { WhatsAppButton } from './WhatsAppButton';

export function ContactSection() {
  const [copied, setCopied] = useState(false);

  const handleCopyPhone = async () => {
    try {
      await navigator.clipboard.writeText(BusinessConfig.business.displayPhone);
      setCopied(true);
      setTimeout(() => setCopied(false), 2600);
    } catch {
      // Clipboard API unavailable
    }
  };

  return (
    <section
      id="contact"
      aria-labelledby="contact-heading"
      className="bg-[#F2EEE7] py-20 sm:py-28 lg:py-32"
    >
      <div className="mx-auto max-w-[1320px] px-5 sm:px-8">
        <div className="grid grid-cols-1 items-center gap-12 border border-[#E7E0D5] bg-[#FAF8F3] p-8 sm:p-12 lg:grid-cols-12 lg:p-16">
          <div className="lg:col-span-7">
            <p className="text-[12px] font-medium uppercase tracking-[0.22em] text-[#B89658]">
              Contact Rah Decor
            </p>
            <h2
              id="contact-heading"
              className="mt-3 font-serif text-[clamp(2.1rem,4vw,3.4rem)] font-normal leading-[1.12] text-[#242321]"
            >
              Let’s Start Planning{' '}
              <span className="font-editorial italic text-[#352E28]">Something Beautiful.</span>
            </h2>
            <p className="mt-5 max-w-[54ch] text-[15.5px] leading-[1.75] text-[#81776B]">
              Reach out directly by WhatsApp or telephone to discuss your wedding planning and
              decoration requirements in Vancouver, British Columbia.
            </p>

            <div className="mt-9 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
              <WhatsAppButton
                variant="solid"
                label="Inquire on WhatsApp"
                message={buildGeneralWhatsAppMessage()}
              />
              <a
                href={BusinessConfig.business.telUrl}
                className="inline-flex min-h-[50px] items-center justify-center gap-2.5 bg-[#242321] px-7 text-[13px] font-medium uppercase tracking-[0.08em] text-[#FAF8F3] transition-colors hover:bg-[#352E28] whitespace-nowrap"
              >
                <Phone className="h-4 w-4" aria-hidden="true" />
                <span>Call Now</span>
              </a>
              <button
                type="button"
                onClick={handleCopyPhone}
                className="inline-flex min-h-[50px] items-center justify-center gap-2.5 border border-[#242321]/30 bg-transparent px-6 text-[13px] font-medium uppercase tracking-[0.08em] text-[#242321] transition-colors hover:border-[#242321] whitespace-nowrap cursor-pointer"
              >
                {copied ? (
                  <>
                    <Check className="h-4 w-4 text-[#B89658]" aria-hidden="true" />
                    <span>Phone Copied</span>
                  </>
                ) : (
                  <>
                    <Copy className="h-4 w-4" aria-hidden="true" />
                    <span>Copy Phone Number</span>
                  </>
                )}
              </button>
            </div>
          </div>

          {/* Right verified business card */}
          <div className="border-t border-[#E7E0D5] pt-8 lg:col-span-5 lg:border-l lg:border-t-0 lg:pl-12 lg:pt-0">
            <p className="font-serif text-[2rem] font-normal text-[#242321]">
              {BusinessConfig.business.name}
            </p>
            <p className="mt-1 text-[14px] text-[#81776B]">
              {BusinessConfig.business.category}
            </p>

            <dl className="mt-7 space-y-5 border-t border-[#E7E0D5] pt-6 text-[14.5px]">
              <div>
                <dt className="text-[11px] font-medium uppercase tracking-[0.18em] text-[#B89658]">
                  Service Market
                </dt>
                <dd className="mt-1 text-[#242321]">
                  {BusinessConfig.business.locationDisplay}
                </dd>
              </div>
              <div>
                <dt className="text-[11px] font-medium uppercase tracking-[0.18em] text-[#B89658]">
                  Phone &amp; WhatsApp
                </dt>
                <dd className="mt-1 tabular-nums">
                  <a
                    href={BusinessConfig.business.telUrl}
                    className="font-serif text-[1.45rem] text-[#242321] transition-colors hover:text-[#B89658]"
                  >
                    {BusinessConfig.business.displayPhone}
                  </a>
                </dd>
              </div>
            </dl>
          </div>
        </div>
      </div>
    </section>
  );
}

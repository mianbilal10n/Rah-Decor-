import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Minus, Plus } from 'lucide-react';
import { BusinessConfig, buildGeneralWhatsAppMessage } from '../data/BusinessConfig';
import { WhatsAppButton } from './WhatsAppButton';

export function FAQSection() {
  const [openId, setOpenId] = useState<string | null>(BusinessConfig.faqs[0]?.id ?? null);

  return (
    <section
      id="faqs"
      aria-labelledby="faqs-heading"
      className="border-b border-[#E7E0D5] bg-[#FAF8F3] py-20 sm:py-28 lg:py-32"
    >
      <div className="mx-auto max-w-[1320px] px-5 sm:px-8">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-16">
          {/* Left column intro */}
          <div className="lg:col-span-4">
            <p className="text-[12px] font-medium uppercase tracking-[0.22em] text-[#B89658]">
              Questions &amp; Answers
            </p>
            <h2
              id="faqs-heading"
              className="mt-3 font-serif text-[clamp(2.1rem,3.8vw,3.1rem)] font-normal leading-[1.12] text-[#242321]"
            >
              Frequently Asked{' '}
              <span className="font-editorial italic text-[#352E28]">Questions.</span>
            </h2>
            <p className="mt-4 text-[15px] leading-[1.72] text-[#81776B]">
              Helpful guidance for couples planning a wedding in Vancouver, British Columbia. Have
              a question specific to your celebration? Reach out directly.
            </p>
            <div className="mt-8">
              <WhatsAppButton
                variant="dark"
                label="Ask on WhatsApp"
                message={buildGeneralWhatsAppMessage()}
              />
            </div>
          </div>

          {/* Right column accordion */}
          <div className="border-t border-[#E7E0D5] lg:col-span-8">
            {BusinessConfig.faqs.map((item) => {
              const isOpen = openId === item.id;
              return (
                <div key={item.id} className="border-b border-[#E7E0D5]">
                  <h3>
                    <button
                      type="button"
                      id={`faq-trigger-${item.id}`}
                      aria-expanded={isOpen}
                      aria-controls={`faq-panel-${item.id}`}
                      onClick={() => setOpenId(isOpen ? null : item.id)}
                      className="flex min-h-[64px] w-full items-center justify-between gap-6 py-5 text-left transition-colors hover:text-[#B89658] cursor-pointer"
                    >
                      <span className="font-serif text-[1.35rem] font-normal leading-[1.3] text-[#242321] sm:text-[1.5rem]">
                        {item.question}
                      </span>
                      <span className="shrink-0 text-[#B89658]" aria-hidden="true">
                        {isOpen ? <Minus className="h-4 w-4" /> : <Plus className="h-4 w-4" />}
                      </span>
                    </button>
                  </h3>

                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div
                        id={`faq-panel-${item.id}`}
                        role="region"
                        aria-labelledby={`faq-trigger-${item.id}`}
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: 'auto' }}
                        exit={{ opacity: 0, height: 0 }}
                        transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
                        className="overflow-hidden"
                      >
                        <div className="max-w-[66ch] pb-6 pr-8 text-[15px] leading-[1.75] text-[#81776B]">
                          <p>{item.answer}</p>
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}

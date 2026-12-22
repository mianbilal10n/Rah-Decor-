import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { BusinessConfig } from '../data/BusinessConfig';

/**
 * Editable testimonial carousel component.
 * Automatically stays hidden while `BusinessConfig.testimonials` is empty so
 * unverified or fabricated customer reviews are never published.
 */
export function Testimonials() {
  const items = BusinessConfig.testimonials;
  const [activeIndex, setActiveIndex] = useState(0);

  if (items.length === 0) {
    return null;
  }

  const current = items[activeIndex] ?? items[0];

  const handlePrev = () => {
    setActiveIndex((prev) => (prev - 1 + items.length) % items.length);
  };

  const handleNext = () => {
    setActiveIndex((prev) => (prev + 1) % items.length);
  };

  return (
    <section
      id="testimonials"
      aria-labelledby="testimonials-heading"
      className="border-b border-[#E7E0D5] bg-[#FAF8F3] py-20 sm:py-28"
    >
      <div className="mx-auto max-w-[920px] px-5 text-center sm:px-8">
        <p className="text-[12px] font-medium uppercase tracking-[0.22em] text-[#B89658]">
          Kind Words
        </p>
        <h2
          id="testimonials-heading"
          className="mt-3 font-serif text-[clamp(2rem,3.6vw,3rem)] font-normal text-[#242321]"
        >
          From Our Couples
        </h2>

        <div className="mt-10 min-h-[180px]">
          <AnimatePresence mode="wait">
            <motion.blockquote
              key={current.id}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.35 }}
              className="mx-auto"
            >
              <p className="font-editorial text-[clamp(1.35rem,2.4vw,1.85rem)] italic leading-[1.5] text-[#242321]">
                “{current.quote}”
              </p>
              <footer className="mt-6 text-[13px] text-[#81776B]">
                <span className="font-medium tracking-[0.06em] uppercase text-[#352E28]">
                  {current.coupleName}
                </span>
                {current.eventLocation && (
                  <>
                    <span className="mx-2" aria-hidden="true">·</span>
                    <span>{current.eventLocation}</span>
                  </>
                )}
                {current.eventDate && (
                  <>
                    <span className="mx-2" aria-hidden="true">·</span>
                    <span>{current.eventDate}</span>
                  </>
                )}
              </footer>
            </motion.blockquote>
          </AnimatePresence>
        </div>

        {items.length > 1 && (
          <div className="mt-8 flex items-center justify-center gap-5">
            <button
              type="button"
              onClick={handlePrev}
              aria-label="Previous testimonial"
              className="inline-flex h-11 w-11 items-center justify-center border border-[#E7E0D5] text-[#242321] transition-colors hover:border-[#B89658] cursor-pointer"
            >
              <ChevronLeft className="h-4 w-4" aria-hidden="true" />
            </button>
            <div className="flex items-center gap-2" role="tablist" aria-label="Choose testimonial">
              {items.map((item, idx) => (
                <button
                  key={item.id}
                  type="button"
                  role="tab"
                  aria-selected={idx === activeIndex}
                  aria-label={`View testimonial ${idx + 1}`}
                  onClick={() => setActiveIndex(idx)}
                  className={`h-2 w-2 rounded-full transition-colors cursor-pointer ${
                    idx === activeIndex ? 'bg-[#B89658]' : 'bg-[#E7E0D5]'
                  }`}
                />
              ))}
            </div>
            <button
              type="button"
              onClick={handleNext}
              aria-label="Next testimonial"
              className="inline-flex h-11 w-11 items-center justify-center border border-[#E7E0D5] text-[#242321] transition-colors hover:border-[#B89658] cursor-pointer"
            >
              <ChevronRight className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>
        )}
      </div>
    </section>
  );
}

import { motion } from 'framer-motion';
import { BusinessConfig, buildServiceWhatsAppMessage } from '../data/BusinessConfig';
import { SafeImage } from './SafeImage';
import { WhatsAppButton } from './WhatsAppButton';

export function WeddingStyleInspiration() {
  return (
    <section
      id="wedding-styles"
      aria-labelledby="styles-heading"
      className="border-b border-[#E7E0D5] bg-[#F2EEE7] py-20 sm:py-28 lg:py-32"
    >
      <div className="mx-auto max-w-[1320px] px-5 sm:px-8">
        {/* Centered editorial heading */}
        <div className="mx-auto max-w-[700px] text-center">
          <p className="text-[12px] font-medium uppercase tracking-[0.22em] text-[#B89658]">
            Visual Inspiration
          </p>
          <h2
            id="styles-heading"
            className="mt-3 font-serif text-[clamp(2.1rem,4.2vw,3.4rem)] font-normal leading-[1.12] text-[#242321]"
          >
            Discover Your{' '}
            <span className="font-editorial italic text-[#352E28]">Wedding Aesthetic.</span>
          </h2>
          <p className="mt-4 text-[15px] leading-[1.72] text-[#81776B]">
            Explore four visual directions to spark ideas for your celebration. These serve as
            creative inspiration rather than fixed packages.
          </p>
        </div>

        {/* Asymmetric editorial 2x2 showcase */}
        <div className="mt-14 grid grid-cols-1 gap-x-8 gap-y-12 md:grid-cols-2">
          {BusinessConfig.styleInspirations.map((style, index) => (
            <motion.article
              key={style.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.6, delay: (index % 2) * 0.08 }}
              className="group flex h-full flex-col bg-[#FAF8F3] border border-[#E7E0D5]"
            >
              <div className="relative aspect-[16/11] w-full overflow-hidden bg-[#E8DCC5]/40">
                <SafeImage
                  src={style.image}
                  alt={style.imageAlt}
                  fallbackTitle={style.title}
                  className="h-full w-full object-cover object-center transition-transform duration-700 ease-out group-hover:scale-[1.03]"
                />
              </div>
              <div className="flex flex-1 flex-col justify-between p-7 sm:p-8">
                <div>
                  <p className="text-[11px] font-medium uppercase tracking-[0.2em] text-[#B89658]">
                    {style.subtitle}
                  </p>
                  <h3 className="mt-2 font-serif text-[2rem] font-normal leading-[1.15] text-[#242321]">
                    {style.title}
                  </h3>
                  <p className="mt-3 text-[14.5px] leading-[1.72] text-[#81776B]">
                    {style.description}
                  </p>
                </div>
                <div className="mt-6 flex items-center justify-between border-t border-[#E7E0D5] pt-5">
                  <WhatsAppButton
                    variant="link"
                    label="Discuss This Aesthetic"
                    message={buildServiceWhatsAppMessage(style.whatsappContext)}
                  />
                  <span className="text-[11px] uppercase tracking-[0.14em] text-[#81776B]">
                    Inspiration Only
                  </span>
                </div>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}

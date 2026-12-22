import { useState } from 'react';
import { motion } from 'framer-motion';
import { BusinessConfig, buildServiceWhatsAppMessage } from '../data/BusinessConfig';
import { WhatsAppButton } from './WhatsAppButton';

export function WeddingPlanningServices() {
  const [showAll, setShowAll] = useState(false);

  const confirmedServices = BusinessConfig.planningServices.filter((s) => s.confirmed);
  const visibleServices = showAll ? confirmedServices : confirmedServices.slice(0, 6);

  return (
    <section
      id="wedding-planning"
      aria-labelledby="planning-heading"
      className="border-b border-[#E7E0D5] bg-[#FFFFFF] py-20 sm:py-28 lg:py-32"
    >
      <div className="mx-auto max-w-[1320px] px-5 sm:px-8">
        {/* Section header */}
        <div className="flex flex-col justify-between gap-6 border-b border-[#E7E0D5] pb-10 lg:flex-row lg:items-end">
          <div className="max-w-[680px]">
            <p className="text-[12px] font-medium uppercase tracking-[0.22em] text-[#B89658]">
              Wedding Planning · Service 01
            </p>
            <h2
              id="planning-heading"
              className="mt-3 font-serif text-[clamp(2.1rem,4vw,3.35rem)] font-normal leading-[1.12] text-[#242321]"
            >
              Thoughtful Planning for{' '}
              <span className="font-editorial italic text-[#352E28]">Your Special Day.</span>
            </h2>
          </div>
          <p className="max-w-[440px] text-[15px] leading-[1.7] text-[#81776B]">
            Planning services are distinct from decoration styling. Enquire directly to confirm
            which planning options best suit your wedding in Vancouver, BC.
          </p>
        </div>

        {/* Clean editorial ledger grid */}
        <div className="grid grid-cols-1 divide-y divide-[#E7E0D5] md:grid-cols-2 md:divide-y-0">
          {visibleServices.map((service, index) => (
            <motion.article
              key={service.id}
              initial={{ opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.5, delay: (index % 2) * 0.05 }}
              className={`group flex flex-col justify-between py-9 transition-colors duration-200 md:border-b md:border-[#E7E0D5] ${
                index % 2 === 0 ? 'md:pr-10 lg:pr-14' : 'md:border-l md:border-[#E7E0D5] md:pl-10 lg:pl-14'
              }`}
            >
              <div>
                <div className="flex items-baseline justify-between gap-4">
                  <span className="font-serif text-[1.25rem] tabular-nums text-[#B89658]">
                    {service.number}.
                  </span>
                  <span className="text-[11px] uppercase tracking-[0.16em] text-[#81776B]">
                    Planning
                  </span>
                </div>
                <h3 className="mt-3 font-serif text-[1.85rem] font-normal leading-[1.2] text-[#242321] transition-colors group-hover:text-[#B89658]">
                  {service.title}
                </h3>
                <p className="mt-3.5 max-w-[54ch] text-[15px] leading-[1.72] text-[#81776B]">
                  {service.description}
                </p>
              </div>

              <div className="mt-6">
                <WhatsAppButton
                  variant="link"
                  label={`Inquire about ${service.title.replace('Wedding ', '')}`}
                  message={buildServiceWhatsAppMessage(service.whatsappContext)}
                />
              </div>
            </motion.article>
          ))}
        </div>

        {/* Toggle for remaining editable planning options */}
        {confirmedServices.length > 6 && (
          <div className="mt-10 flex flex-col items-center justify-between gap-4 sm:flex-row">
            <button
              type="button"
              onClick={() => setShowAll((prev) => !prev)}
              className="inline-flex min-h-[46px] items-center justify-center border border-[#242321]/25 px-7 text-[12px] font-medium uppercase tracking-[0.14em] text-[#242321] transition-colors hover:border-[#242321] hover:bg-[#FAF8F3] cursor-pointer"
            >
              {showAll
                ? 'Show Fewer Planning Services'
                : `View All ${confirmedServices.length} Planning Services`}
            </button>
            <p className="text-[12.5px] text-[#81776B]">
              Service scope and availability are confirmed directly with Rah Decor.
            </p>
          </div>
        )}
      </div>
    </section>
  );
}

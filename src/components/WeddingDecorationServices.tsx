import { motion } from 'framer-motion';
import { BusinessConfig, buildServiceWhatsAppMessage } from '../data/BusinessConfig';
import { SafeImage } from './SafeImage';
import { WhatsAppButton } from './WhatsAppButton';

export function WeddingDecorationServices() {
  const confirmed = BusinessConfig.decorationServices.filter((s) => s.confirmed);
  const featured = confirmed.filter((s) => s.featured && s.image);
  const additional = confirmed.filter((s) => !s.featured || !s.image);

  return (
    <section
      id="wedding-decoration"
      aria-labelledby="decoration-heading"
      className="border-b border-[#E7E0D5] bg-[#FAF8F3] py-20 sm:py-28 lg:py-32"
    >
      <div className="mx-auto max-w-[1320px] px-5 sm:px-8">
        {/* Header */}
        <div className="flex flex-col justify-between gap-6 border-b border-[#E7E0D5] pb-10 lg:flex-row lg:items-end">
          <div className="max-w-[700px]">
            <p className="text-[12px] font-medium uppercase tracking-[0.22em] text-[#B89658]">
              Wedding Decoration · Service 02
            </p>
            <h2
              id="decoration-heading"
              className="mt-3 font-serif text-[clamp(2.1rem,4vw,3.35rem)] font-normal leading-[1.12] text-[#242321]"
            >
              Beautifully Styled Weddings,{' '}
              <span className="font-editorial italic text-[#352E28]">Down to Every Detail.</span>
            </h2>
          </div>
          <p className="max-w-[440px] text-[15px] leading-[1.7] text-[#81776B]">
            Photographs below serve as visual aesthetic inspiration. Enquire on WhatsApp about any
            decoration element to discuss your vision for your Vancouver venue.
          </p>
        </div>

        {/* Featured photographic services grid */}
        <div className="mt-14 grid grid-cols-1 gap-x-8 gap-y-14 md:grid-cols-2 lg:grid-cols-3">
          {featured.map((service, index) => (
            <motion.article
              key={service.id}
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.18 }}
              transition={{ duration: 0.55, delay: (index % 3) * 0.06 }}
              className="group flex flex-col"
            >
              <div className="relative aspect-[4/3] w-full overflow-hidden border border-[#E7E0D5] bg-[#F2EEE7]">
                <SafeImage
                  src={service.image!}
                  alt={service.imageAlt ?? service.title}
                  fallbackTitle={service.title}
                  className="h-full w-full object-cover object-center transition-transform duration-700 ease-out group-hover:scale-[1.03]"
                />
              </div>

              <div className="mt-5 flex flex-1 flex-col justify-between">
                <div>
                  <p className="text-[11px] font-medium uppercase tracking-[0.18em] text-[#81776B]">
                    {service.number} · Decoration Inspiration
                  </p>
                  <h3 className="mt-2 font-serif text-[1.75rem] font-normal leading-[1.2] text-[#242321]">
                    {service.title}
                  </h3>
                  <p className="mt-2.5 text-[14.5px] leading-[1.7] text-[#81776B]">
                    {service.description}
                  </p>
                </div>

                <div className="mt-6 border-t border-[#E7E0D5] pt-4">
                  <WhatsAppButton
                    variant="link"
                    label="Inquire on WhatsApp"
                    message={buildServiceWhatsAppMessage(service.whatsappContext)}
                  />
                </div>
              </div>
            </motion.article>
          ))}
        </div>

        {/* Additional bespoke decoration elements (refined typographic ledger) */}
        {additional.length > 0 && (
          <div className="mt-20 border-t border-[#E7E0D5] pt-14">
            <div className="mb-10 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
              <div>
                <p className="text-[11px] font-medium uppercase tracking-[0.2em] text-[#B89658]">
                  Additional Styling Details
                </p>
                <h3 className="mt-2 font-serif text-[clamp(1.7rem,3vw,2.35rem)] font-normal text-[#242321]">
                  Curated Touches Across Your Venue
                </h3>
              </div>
              <p className="text-[13px] text-[#81776B]">
                All styling items are confirmed directly according to your celebration.
              </p>
            </div>

            <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {additional.map((service) => (
                <article
                  key={service.id}
                  className="flex flex-col justify-between border border-[#E7E0D5] bg-[#FFFFFF] p-7 transition-colors duration-200 hover:border-[#B89658]"
                >
                  <div>
                    <span className="font-serif text-[1.1rem] tabular-nums text-[#B89658]">
                      {service.number}.
                    </span>
                    <h4 className="mt-2 font-serif text-[1.45rem] font-normal text-[#242321]">
                      {service.title}
                    </h4>
                    <p className="mt-2.5 text-[14px] leading-[1.68] text-[#81776B]">
                      {service.description}
                    </p>
                  </div>
                  <div className="mt-6">
                    <WhatsAppButton
                      variant="link"
                      label="Inquire on WhatsApp"
                      message={buildServiceWhatsAppMessage(service.whatsappContext)}
                    />
                  </div>
                </article>
              ))}
            </div>
          </div>
        )}
      </div>
    </section>
  );
}

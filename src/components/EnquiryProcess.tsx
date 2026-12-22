import { motion } from 'framer-motion';
import { BusinessConfig } from '../data/BusinessConfig';

export function EnquiryProcess() {
  return (
    <section
      id="process"
      aria-labelledby="process-heading"
      className="border-b border-[#E7E0D5] bg-[#242321] py-20 text-[#FAF8F3] sm:py-28 lg:py-32"
    >
      <div className="mx-auto max-w-[1320px] px-5 sm:px-8">
        <div className="flex flex-col justify-between gap-6 border-b border-[#D5BD8A]/25 pb-10 lg:flex-row lg:items-end">
          <div className="max-w-[660px]">
            <p className="text-[12px] font-medium uppercase tracking-[0.22em] text-[#D5BD8A]">
              How It Works
            </p>
            <h2
              id="process-heading"
              className="mt-3 font-serif text-[clamp(2.1rem,4vw,3.35rem)] font-normal leading-[1.12] text-[#FAF8F3]"
            >
              The Wedding{' '}
              <span className="font-editorial italic text-[#E8DCC5]">Enquiry Process.</span>
            </h2>
          </div>
          <p className="max-w-[440px] text-[14.5px] leading-[1.7] text-[#E8DCC5]/85">
            Submitting an enquiry starts a personal conversation and does not automatically confirm
            a booking. Arrangements are agreed directly with Rah Decor.
          </p>
        </div>

        <div className="mt-14 grid grid-cols-1 gap-10 md:grid-cols-2 lg:grid-cols-4 lg:gap-8">
          {BusinessConfig.enquirySteps.map((item, idx) => (
            <motion.div
              key={item.step}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ duration: 0.5, delay: idx * 0.06 }}
              className="border-t border-[#D5BD8A]/45 pt-6"
            >
              <p className="text-[12px] font-medium uppercase tracking-[0.2em] text-[#D5BD8A] tabular-nums">
                {item.step}
              </p>
              <h3 className="mt-3 font-serif text-[1.6rem] font-normal leading-[1.22] text-[#FAF8F3]">
                {item.title}
              </h3>
              <p className="mt-3 text-[14.5px] leading-[1.72] text-[#E8DCC5]/80">
                {item.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

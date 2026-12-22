import { motion } from 'framer-motion';
import { BusinessConfig } from '../data/BusinessConfig';

export function WhyChooseUs() {
  return (
    <section
      id="why-choose-us"
      aria-labelledby="why-heading"
      className="border-b border-[#E7E0D5] bg-[#F2EEE7] py-20 sm:py-28 lg:py-32"
    >
      <div className="mx-auto max-w-[1320px] px-5 sm:px-8">
        <div className="max-w-[740px]">
          <p className="text-[12px] font-medium uppercase tracking-[0.22em] text-[#B89658]">
            Why Choose Rah Decor
          </p>
          <h2
            id="why-heading"
            className="mt-3 font-serif text-[clamp(2.1rem,4vw,3.35rem)] font-normal leading-[1.12] text-[#242321]"
          >
            Thoughtful Planning.{' '}
            <span className="font-editorial italic text-[#352E28]">
              Beautifully Styled Celebrations.
            </span>
          </h2>
        </div>

        <div className="mt-14 grid grid-cols-1 gap-px border border-[#E7E0D5] bg-[#E7E0D5] sm:grid-cols-2 lg:grid-cols-3">
          {BusinessConfig.brandValues.map((value, index) => (
            <motion.article
              key={value.number}
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.45, delay: (index % 3) * 0.05 }}
              className={`flex flex-col justify-between bg-[#FAF8F3] p-8 sm:p-9 ${
                index === BusinessConfig.brandValues.length - 1 ? 'sm:col-span-2 lg:col-span-3' : ''
              }`}
            >
              <div>
                <p className="font-serif text-[1.15rem] tabular-nums text-[#B89658]">
                  {value.number}.
                </p>
                <h3 className="mt-3 font-serif text-[1.6rem] font-normal leading-[1.2] text-[#242321]">
                  {value.title}
                </h3>
                <p className="mt-3 max-w-[60ch] text-[14.5px] leading-[1.7] text-[#81776B]">
                  {value.description}
                </p>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}

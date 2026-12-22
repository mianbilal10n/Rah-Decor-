import { motion } from 'framer-motion';
import { INSPIRATION_MEDIA } from '../data/BusinessConfig';
import { SafeImage } from './SafeImage';
import { RahDecorLogo } from './RahDecorLogo';

const HIGHLIGHTS = [
  'Personalised wedding concepts',
  'Thoughtful event coordination',
  'Creative wedding styling',
  'Elegant decorative details',
  'Clear customer communication',
  'Attention to your preferences',
];

export function AboutSection() {
  return (
    <section
      id="about"
      aria-labelledby="about-heading"
      className="border-b border-[#E7E0D5] bg-[#FAF8F3] py-20 sm:py-28 lg:py-32"
    >
      <div className="mx-auto max-w-[1320px] px-5 sm:px-8">
        <div className="grid grid-cols-1 items-stretch gap-12 lg:grid-cols-12 lg:gap-16">
          {/* Left editorial photography column */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
            className="flex flex-col lg:col-span-5"
          >
            <div className="relative h-full min-h-[360px] overflow-hidden border border-[#E7E0D5] bg-[#F2EEE7]">
              <SafeImage
                src={INSPIRATION_MEDIA.aboutAtelier}
                alt="Visual inspiration: ivory silk ribbon, raw champagne linen swatches, white orchid stems and stationery on warm travertine stone"
                fallbackTitle="Rah Decor Atelier"
                className="h-full w-full object-cover object-center"
              />
            </div>
            <p className="mt-3 text-[12px] text-[#81776B]">
              Visual inspiration · Texture, palette and floral mood direction
            </p>
          </motion.div>

          {/* Right editorial narrative column */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.7, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
            className="flex flex-col justify-center lg:col-span-7"
          >
            <div className="mb-5 flex items-center gap-3 text-[12px] font-medium uppercase tracking-[0.2em] text-[#B89658]">
              <RahDecorLogo variant="monogram" className="h-8 w-8" />
              <span>About Rah Decor</span>
            </div>

            <h2
              id="about-heading"
              className="font-serif text-[clamp(2.1rem,4vw,3.35rem)] font-normal leading-[1.12] text-[#242321]"
            >
              Bringing Wedding Dreams{' '}
              <span className="font-editorial italic text-[#352E28]">to Life.</span>
            </h2>

            <p className="mt-6 max-w-[62ch] text-[15.5px] leading-[1.78] text-[#352E28]">
              At Rah Decor, we believe every wedding deserves thoughtful planning and a beautiful
              setting. From the first ideas to the finishing decorative details, our focus is on
              helping couples create a celebration that reflects their vision, style and story.
            </p>

            {/* Clear distinction between the two core disciplines */}
            <div className="mt-10 grid grid-cols-1 gap-8 border-y border-[#E7E0D5] py-8 sm:grid-cols-2">
              <div>
                <p className="text-[11px] font-medium uppercase tracking-[0.18em] text-[#B89658]">
                  Discipline 01
                </p>
                <h3 className="mt-2 font-serif text-[1.6rem] font-medium text-[#242321]">
                  Wedding Planning
                </h3>
                <p className="mt-2.5 text-[14.5px] leading-[1.7] text-[#81776B]">
                  Helping couples organise and coordinate the important details of their wedding
                  celebration with calm structure and attentive communication.
                </p>
              </div>

              <div className="sm:border-l sm:border-[#E7E0D5] sm:pl-8">
                <p className="text-[11px] font-medium uppercase tracking-[0.18em] text-[#B89658]">
                  Discipline 02
                </p>
                <h3 className="mt-2 font-serif text-[1.6rem] font-medium text-[#242321]">
                  Wedding Decoration
                </h3>
                <p className="mt-2.5 text-[14.5px] leading-[1.7] text-[#81776B]">
                  Creating beautiful visual environments through thoughtful styling, decorative
                  details and carefully considered design concepts.
                </p>
              </div>
            </div>

            {/* Clean unboxed editorial highlights */}
            <ul className="mt-8 grid grid-cols-1 gap-x-8 gap-y-3 sm:grid-cols-2">
              {HIGHLIGHTS.map((item) => (
                <li
                  key={item}
                  className="flex items-center gap-3 text-[14.5px] text-[#352E28]"
                >
                  <span className="h-px w-4 shrink-0 bg-[#B89658]" aria-hidden="true" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

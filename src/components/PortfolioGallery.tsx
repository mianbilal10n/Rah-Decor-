import { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ChevronLeft, ChevronRight, Image as ImageIcon, X } from 'lucide-react';
import { BusinessConfig, PortfolioCategory, PortfolioItem } from '../data/BusinessConfig';
import { RahDecorLogo } from './RahDecorLogo';
import { SafeImage } from './SafeImage';

export function PortfolioGallery() {
  const [activeCategory, setActiveCategory] = useState<PortfolioCategory>('All');
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);
  const touchStartX = useRef<number | null>(null);

  const filteredItems: PortfolioItem[] =
    activeCategory === 'All'
      ? BusinessConfig.portfolioItems
      : BusinessConfig.portfolioItems.filter((item) => item.category === activeCategory);

  const hasGenuinePhotos = BusinessConfig.portfolioItems.some((item) => item.src && !item.isPlaceholder);

  const currentItem = lightboxIndex !== null ? filteredItems[lightboxIndex] ?? null : null;

  const openLightbox = (idx: number) => setLightboxIndex(idx);
  const closeLightbox = () => setLightboxIndex(null);

  const showPrev = () => {
    setLightboxIndex((prev) => {
      if (prev === null || filteredItems.length === 0) return prev;
      return (prev - 1 + filteredItems.length) % filteredItems.length;
    });
  };

  const showNext = () => {
    setLightboxIndex((prev) => {
      if (prev === null || filteredItems.length === 0) return prev;
      return (prev + 1) % filteredItems.length;
    });
  };

  useEffect(() => {
    if (lightboxIndex === null) return;

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') closeLightbox();
      if (event.key === 'ArrowLeft') showPrev();
      if (event.key === 'ArrowRight') showNext();
    };

    document.addEventListener('keydown', onKeyDown);
    document.body.style.overflow = 'hidden';

    return () => {
      document.removeEventListener('keydown', onKeyDown);
      document.body.style.overflow = '';
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [lightboxIndex, filteredItems.length]);

  const handleCategoryChange = (category: PortfolioCategory) => {
    setActiveCategory(category);
    setLightboxIndex(null);
  };

  return (
    <section
      id="our-work"
      aria-labelledby="portfolio-heading"
      className="border-b border-[#E7E0D5] bg-[#FFFFFF] py-20 sm:py-28 lg:py-32"
    >
      <div className="mx-auto max-w-[1320px] px-5 sm:px-8">
        {/* Heading */}
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div className="max-w-[680px]">
            <p className="text-[12px] font-medium uppercase tracking-[0.22em] text-[#B89658]">
              Our Work · Authentic Portfolio
            </p>
            <h2
              id="portfolio-heading"
              className="mt-3 font-serif text-[clamp(2.1rem,4vw,3.35rem)] font-normal leading-[1.12] text-[#242321]"
            >
              Genuine Rah Decor{' '}
              <span className="font-editorial italic text-[#352E28]">Celebrations.</span>
            </h2>
          </div>

          <p className="max-w-[460px] text-[14.5px] leading-[1.7] text-[#81776B]">
            {hasGenuinePhotos
              ? 'Explore selected wedding planning and decoration work created by Rah Decor.'
              : 'This portfolio gallery is reserved exclusively for authentic Rah Decor photography. Stock or inspiration imagery is never published here as completed work.'}
          </p>
        </div>

        {/* Interactive Category Filter Bar */}
        <div
          role="tablist"
          aria-label="Filter wedding portfolio by category"
          className="mt-10 flex flex-wrap gap-2 border-y border-[#E7E0D5] py-4"
        >
          {BusinessConfig.portfolioCategories.map((category) => {
            const isActive = activeCategory === category;
            return (
              <button
                key={category}
                role="tab"
                type="button"
                aria-selected={isActive}
                onClick={() => handleCategoryChange(category)}
                className={`min-h-[40px] whitespace-nowrap shrink-0 px-4 py-2 text-[12.5px] font-medium tracking-[0.04em] transition-colors duration-200 cursor-pointer ${
                  isActive
                    ? 'bg-[#242321] text-[#FAF8F3]'
                    : 'bg-transparent text-[#352E28] hover:bg-[#F2EEE7]'
                }`}
              >
                {category}
              </button>
            );
          })}
        </div>

        {/* Owner honesty note when genuine project photography has not yet been uploaded */}
        {!hasGenuinePhotos && (
          <div className="mt-8 border border-[#E7E0D5] bg-[#FAF8F3] px-6 py-4 text-[13.5px] leading-[1.65] text-[#352E28]">
            <span className="font-medium text-[#242321]">Portfolio Preparation Note:</span>{' '}
            The framed slots below are clearly marked development placeholders awaiting verified
            Rah Decor event photographs. Replace each entry in{' '}
            <span className="font-medium">BusinessConfig.portfolioItems</span> to publish real
            projects with full lightbox browsing.
          </div>
        )}

        {/* Responsive masonry-inspired grid */}
        <div className="mt-10 columns-1 gap-6 space-y-6 sm:columns-2 lg:columns-3">
          {filteredItems.map((item, idx) => {
            const aspectClass =
              item.aspect === 'portrait'
                ? 'aspect-[3/4]'
                : item.aspect === 'wide'
                  ? 'aspect-[16/10]'
                  : 'aspect-[4/3]';

            return (
              <motion.figure
                key={item.id}
                layout
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 0.35 }}
                className="break-inside-avoid"
              >
                <button
                  type="button"
                  onClick={() => openLightbox(idx)}
                  aria-label={`Inspect ${item.title} in full-screen gallery view`}
                  className="group block w-full overflow-hidden border border-[#E7E0D5] bg-[#FAF8F3] text-left transition-colors duration-200 hover:border-[#B89658] cursor-pointer"
                >
                  {item.src && !item.isPlaceholder ? (
                    <div className={`relative w-full overflow-hidden ${aspectClass}`}>
                      <SafeImage
                        src={item.src}
                        alt={item.alt}
                        fallbackTitle={item.title}
                        className="h-full w-full object-cover object-center transition-transform duration-500 group-hover:scale-[1.03]"
                      />
                    </div>
                  ) : (
                    <div
                      className={`relative flex w-full flex-col items-center justify-center bg-gradient-to-br from-[#F2EEE7] via-[#FAF8F3] to-[#E8DCC5]/45 p-8 text-center ${aspectClass}`}
                    >
                      <div
                        aria-hidden="true"
                        className="pointer-events-none absolute inset-3 border border-dashed border-[#B89658]/40"
                      />
                      <RahDecorLogo variant="monogram" className="h-12 w-12 opacity-75" />
                      <p className="mt-4 text-[11px] font-medium uppercase tracking-[0.2em] text-[#B89658]">
                        {item.category}
                      </p>
                      <p className="mt-1.5 font-serif text-[1.4rem] text-[#242321]">
                        {item.title}
                      </p>
                      <p className="mt-2 max-w-[230px] text-[12.5px] leading-[1.6] text-[#81776B]">
                        Awaiting verified Rah Decor photograph
                      </p>
                    </div>
                  )}

                  <figcaption className="flex items-center justify-between gap-4 border-t border-[#E7E0D5] bg-[#FFFFFF] px-5 py-4">
                    <div className="min-w-0">
                      <p className="text-[11px] uppercase tracking-[0.14em] text-[#81776B]">
                        {item.category}
                      </p>
                      <p className="truncate font-serif text-[1.2rem] text-[#242321]">
                        {item.title}
                      </p>
                    </div>
                    <ImageIcon className="h-4 w-4 shrink-0 text-[#B89658]" aria-hidden="true" />
                  </figcaption>
                </button>
              </motion.figure>
            );
          })}
        </div>
      </div>

      {/* Accessible Full-Screen Lightbox */}
      <AnimatePresence>
        {currentItem && lightboxIndex !== null && (
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-label={currentItem.title}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            onClick={closeLightbox}
            onTouchStart={(e) => {
              touchStartX.current = e.touches[0]?.clientX ?? null;
            }}
            onTouchEnd={(e) => {
              if (touchStartX.current === null) return;
              const delta = (e.changedTouches[0]?.clientX ?? touchStartX.current) - touchStartX.current;
              if (delta > 50) showPrev();
              if (delta < -50) showNext();
              touchStartX.current = null;
            }}
            className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-[#242321]/95 p-4 backdrop-blur-sm sm:p-8"
          >
            {/* Top bar */}
            <div
              onClick={(e) => e.stopPropagation()}
              className="mb-4 flex w-full max-w-[1040px] items-center justify-between text-[#FAF8F3]"
            >
              <p className="text-[12px] tracking-[0.16em] uppercase text-[#E8DCC5] tabular-nums">
                {lightboxIndex + 1} / {filteredItems.length} · {currentItem.category}
              </p>
              <button
                type="button"
                onClick={closeLightbox}
                aria-label="Close gallery lightbox"
                className="inline-flex h-11 w-11 items-center justify-center border border-[#FAF8F3]/25 text-[#FAF8F3] transition-colors hover:border-[#D5BD8A] hover:text-[#D5BD8A] cursor-pointer"
              >
                <X className="h-5 w-5" aria-hidden="true" />
              </button>
            </div>

            {/* Viewer stage */}
            <div
              onClick={(e) => e.stopPropagation()}
              className="relative flex w-full max-w-[1040px] items-center justify-center"
            >
              {filteredItems.length > 1 && (
                <button
                  type="button"
                  onClick={showPrev}
                  aria-label="Previous portfolio item"
                  className="absolute left-2 z-10 inline-flex h-11 w-11 items-center justify-center border border-[#FAF8F3]/25 bg-[#242321]/75 text-[#FAF8F3] transition-colors hover:border-[#D5BD8A] hover:text-[#D5BD8A] sm:left-4 cursor-pointer"
                >
                  <ChevronLeft className="h-5 w-5" aria-hidden="true" />
                </button>
              )}

              <div className="w-full overflow-hidden border border-[#D5BD8A]/30 bg-[#FAF8F3]">
                {currentItem.src && !currentItem.isPlaceholder ? (
                  <SafeImage
                    src={currentItem.src}
                    alt={currentItem.alt}
                    fallbackTitle={currentItem.title}
                    className="max-h-[68vh] w-full object-contain bg-[#242321]"
                  />
                ) : (
                  <div className="flex min-h-[380px] flex-col items-center justify-center bg-[#FAF8F3] px-8 py-16 text-center sm:min-h-[460px]">
                    <RahDecorLogo variant="monogram" className="h-16 w-16" />
                    <p className="mt-5 text-[11px] font-medium uppercase tracking-[0.22em] text-[#B89658]">
                      Development Placeholder · {currentItem.category}
                    </p>
                    <h3 className="mt-2 font-serif text-[2rem] text-[#242321]">
                      {currentItem.title}
                    </h3>
                    <p className="mt-3 max-w-[460px] text-[14.5px] leading-[1.7] text-[#81776B]">
                      {currentItem.description}
                    </p>
                  </div>
                )}

                <div className="flex flex-col justify-between gap-2 border-t border-[#E7E0D5] bg-[#FFFFFF] px-6 py-4 sm:flex-row sm:items-center">
                  <div>
                    <p className="font-serif text-[1.35rem] text-[#242321]">{currentItem.title}</p>
                    {currentItem.description && (
                      <p className="text-[13px] text-[#81776B]">{currentItem.description}</p>
                    )}
                  </div>
                  <p className="text-[11px] uppercase tracking-[0.14em] text-[#81776B] whitespace-nowrap">
                    Use arrow keys or swipe
                  </p>
                </div>
              </div>

              {filteredItems.length > 1 && (
                <button
                  type="button"
                  onClick={showNext}
                  aria-label="Next portfolio item"
                  className="absolute right-2 z-10 inline-flex h-11 w-11 items-center justify-center border border-[#FAF8F3]/25 bg-[#242321]/75 text-[#FAF8F3] transition-colors hover:border-[#D5BD8A] hover:text-[#D5BD8A] sm:right-4 cursor-pointer"
                >
                  <ChevronRight className="h-5 w-5" aria-hidden="true" />
                </button>
              )}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}

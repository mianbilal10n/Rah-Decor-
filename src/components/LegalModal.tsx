import { useEffect } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { X } from 'lucide-react';
import { BusinessConfig } from '../data/BusinessConfig';

export type LegalPageType = 'privacy' | 'terms' | null;

interface LegalModalProps {
  activePage: LegalPageType;
  onClose: () => void;
}

export function LegalModal({ activePage, onClose }: LegalModalProps) {
  useEffect(() => {
    if (!activePage) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') onClose();
    };
    document.addEventListener('keydown', onKeyDown);
    document.body.style.overflow = 'hidden';
    return () => {
      document.removeEventListener('keydown', onKeyDown);
      document.body.style.overflow = '';
    };
  }, [activePage, onClose]);

  const isPrivacy = activePage === 'privacy';
  const sections = isPrivacy
    ? BusinessConfig.legal.privacySections
    : BusinessConfig.legal.termsSections;

  return (
    <AnimatePresence>
      {activePage && (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-labelledby="legal-modal-title"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#242321]/75 p-4 backdrop-blur-sm sm:p-6"
        >
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 12 }}
            transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
            onClick={(e) => e.stopPropagation()}
            className="flex max-h-[88vh] w-full max-w-[760px] flex-col border border-[#E7E0D5] bg-[#FAF8F3]"
          >
            <div className="flex items-start justify-between gap-4 border-b border-[#E7E0D5] bg-[#FFFFFF] px-6 py-5 sm:px-8">
              <div>
                <p className="text-[11px] font-medium uppercase tracking-[0.2em] text-[#B89658]">
                  {BusinessConfig.business.name} · {BusinessConfig.business.locationShort}
                </p>
                <h2
                  id="legal-modal-title"
                  className="mt-1 font-serif text-[2rem] font-normal text-[#242321]"
                >
                  {isPrivacy ? 'Privacy Policy' : 'Terms and Conditions'}
                </h2>
              </div>
              <button
                type="button"
                onClick={onClose}
                aria-label="Close document"
                className="inline-flex h-11 w-11 shrink-0 items-center justify-center border border-[#E7E0D5] text-[#242321] transition-colors hover:border-[#242321] cursor-pointer"
              >
                <X className="h-5 w-5" aria-hidden="true" />
              </button>
            </div>

            <div className="overflow-y-auto px-6 py-7 sm:px-8">
              <p className="mb-6 border-b border-[#E7E0D5] pb-4 text-[12.5px] text-[#81776B]">
                Status: {BusinessConfig.legal.lastUpdated}
              </p>

              <div className="space-y-6">
                {sections.map((section) => (
                  <div key={section.heading}>
                    <h3 className="font-serif text-[1.4rem] font-medium text-[#242321]">
                      {section.heading}
                    </h3>
                    <p className="mt-2 text-[14.5px] leading-[1.75] text-[#352E28]">
                      {section.body}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            <div className="flex items-center justify-end border-t border-[#E7E0D5] bg-[#FFFFFF] px-6 py-4 sm:px-8">
              <button
                type="button"
                onClick={onClose}
                className="inline-flex min-h-[44px] items-center justify-center bg-[#242321] px-6 text-[12px] font-medium uppercase tracking-[0.12em] text-[#FAF8F3] hover:bg-[#352E28] cursor-pointer"
              >
                Close
              </button>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

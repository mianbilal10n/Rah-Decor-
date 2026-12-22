/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useEffect, useState } from 'react';
import { MotionConfig } from 'framer-motion';
import { Navbar } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { AboutSection } from './components/AboutSection';
import { WeddingPlanningServices } from './components/WeddingPlanningServices';
import { WeddingDecorationServices } from './components/WeddingDecorationServices';
import { WeddingStyleInspiration } from './components/WeddingStyleInspiration';
import { PortfolioGallery } from './components/PortfolioGallery';
import { WhyChooseUs } from './components/WhyChooseUs';
import { EnquiryProcess } from './components/EnquiryProcess';
import { Testimonials } from './components/Testimonials';
import { FAQSection } from './components/FAQSection';
import { WeddingEnquiryForm } from './components/WeddingEnquiryForm';
import { ContactSection } from './components/ContactSection';
import { Footer } from './components/Footer';
import { WhatsAppButton } from './components/WhatsAppButton';
import { LegalModal, LegalPageType } from './components/LegalModal';

export default function App() {
  const [legalPage, setLegalPage] = useState<LegalPageType>(null);

  useEffect(() => {
    const syncFromHash = () => {
      if (window.location.hash === '#privacy-policy') {
        setLegalPage('privacy');
      } else if (window.location.hash === '#terms-and-conditions') {
        setLegalPage('terms');
      }
    };
    syncFromHash();
    window.addEventListener('hashchange', syncFromHash);
    return () => window.removeEventListener('hashchange', syncFromHash);
  }, []);

  const openLegal = (type: Exclude<LegalPageType, null>) => {
    setLegalPage(type);
  };

  const closeLegal = () => {
    setLegalPage(null);
    if (
      window.location.hash === '#privacy-policy' ||
      window.location.hash === '#terms-and-conditions'
    ) {
      window.history.replaceState(null, '', window.location.pathname + window.location.search);
    }
  };

  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen w-full bg-[#FAF8F3] text-[#242321]">
        {/* Accessible skip link */}
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[60] focus:bg-[#242321] focus:px-4 focus:py-2 focus:text-sm focus:text-[#FAF8F3]"
        >
          Skip to main content
        </a>

        <Navbar />

        <main id="main-content">
          <HeroSection />
          <AboutSection />
          <WeddingPlanningServices />
          <WeddingDecorationServices />
          <WeddingStyleInspiration />
          <PortfolioGallery />
          <WhyChooseUs />
          <EnquiryProcess />
          <Testimonials />
          <FAQSection />
          <WeddingEnquiryForm onOpenPrivacy={() => openLegal('privacy')} />
          <ContactSection />
        </main>

        <Footer
          onOpenPrivacy={() => openLegal('privacy')}
          onOpenTerms={() => openLegal('terms')}
        />

        <WhatsAppButton variant="floating" />

        <LegalModal activePage={legalPage} onClose={closeLegal} />
      </div>
    </MotionConfig>
  );
}

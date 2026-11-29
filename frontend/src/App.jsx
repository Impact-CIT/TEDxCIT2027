import React, { useState, useEffect } from 'react';
import { Navbar } from './components/navigation/Navbar';
import { Footer } from './components/Footer';
import { Hero } from './components/hero/Hero';
import { WhatIsTEDxSection } from './components/sections/WhatIsTEDxSection';
import { ScrollExpansionSection } from './components/sections/ScrollExpansionSection';
import { AboutVideoSection } from './components/sections/AboutVideoSection';
import { PastEventsSection } from './components/sections/PastEventsSection';
import { ImpactStatsSection } from './components/sections/ImpactStatsSection';
import { SponsorSection } from './components/sections/SponsorSection';
import { CinematicFramesSection } from './components/sections/CinematicFramesSection';
import { WhyUntappedSection } from './components/sections/WhyUntappedSection';
import { CinematicStage } from './components/stage/CinematicStage';
import { SmoothScroll } from './components/scroll/SmoothScroll';

// Dedicated Legal & Compliance Pages
import TermsConditions from './pages/TermsConditions';
import PrivacyPolicy from './pages/PrivacyPolicy';
import RefundPolicy from './pages/RefundPolicy';
import DeliveryPolicy from './pages/DeliveryPolicy';
import ContactUs from './pages/ContactUs';
import Speakers from './pages/Speakers';
import NotFound from './pages/NotFound';

// Native Apply to Speak Flow Pages & Admin Portal
import AnonymousVoices from './pages/AnonymousVoices';
import SpeakerNomination from './pages/SpeakerNomination';
import AdminSubmissions from './pages/AdminSubmissions';
import DelegateRegistration from './pages/DelegateRegistration';
import DelegateNoticeModal from './components/modals/DelegateNoticeModal';
import ApplyToSpeakModal from './components/ApplyToSpeakModal';

// Set to true to show the sponsors scrollbar / marquee section on the home page
const SHOW_SPONSORS_SECTION = false;

/**
 * Normalizes browser pathname for routing
 */
function getNormalizedPath() {
  if (typeof window === 'undefined') return '/';
  const raw = window.location.pathname.toLowerCase().trim();
  return raw.length > 1 ? raw.replace(/\/+$/, '') : raw || '/';
}

export default function App() {
  const [currentPath, setCurrentPath] = useState(getNormalizedPath);
  const [isDelegateModalOpen, setIsDelegateModalOpen] = useState(false);
  const [isApplyModalOpen, setIsApplyModalOpen] = useState(false);

  const navigateTo = (route) => {
    window.history.pushState({}, '', route);
    window.dispatchEvent(new Event('popstate'));
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleApplyToSpeak = async () => {
    try {
      const response = await fetch('/api/speak/config');
      const result = await response.json();
      if (!response.ok || !result.success) throw new Error('Could not load form availability.');

      const anonymousOpen = result.data.isAnonymousVoicesOpen === true;
      const speakerOpen = result.data.isSpeakerNominationOpen === true;

      if (anonymousOpen && speakerOpen) {
        setIsApplyModalOpen(true);
      } else if (anonymousOpen) {
        navigateTo('/apply/anonymous-voices');
      } else if (speakerOpen) {
        navigateTo('/apply/speaker-nomination');
      } else {
        setIsApplyModalOpen(true);
      }
    } catch {
      // Let the modal show the loading error instead of silently choosing a form.
      setIsApplyModalOpen(true);
    }
  };

  // Listen to popstate, history navigation, and delegate pass notice modal
  useEffect(() => {
    if (typeof window === 'undefined') return;

    const handleLocationChange = () => {
      setCurrentPath(getNormalizedPath());
    };

    const handleOpenDelegateModal = () => {
      setIsDelegateModalOpen(true);
    };

    window.addEventListener('popstate', handleLocationChange);
    window.addEventListener('open-delegate-modal', handleOpenDelegateModal);
    return () => {
      window.removeEventListener('popstate', handleLocationChange);
      window.removeEventListener('open-delegate-modal', handleOpenDelegateModal);
    };
  }, []);

  // When opening the home page, the cinematic stage animation plays first.
  // Bypass with ?skip=true or if not on home page
  const isHomePage = currentPath === '/' || currentPath === '/home' || currentPath === '';
  const [isIntroActive, setIsIntroActive] = useState(() => {
    if (typeof window !== 'undefined') {
      const params = new URLSearchParams(window.location.search);
      if (params.get('skip') === 'true') {
        return false;
      }
      const path = window.location.pathname.toLowerCase().trim();
      if (path !== '/' && path !== '/home' && path !== '') {
        return false;
      }
      return true;
    }
    return true;
  });

  // Render the appropriate main content based on URL route
  const renderContent = () => {
    switch (currentPath) {
      // 1. Apply to Speak Flow Native Pages (Directly opens Anonymous Voices form)
      case '/apply/anonymous-voices':
      case '/apply-to-speak/anonymous-voices':
      case '/anonymous-voices':
      case '/apply-to-speak':
      case '/apply':
        return <AnonymousVoices />;

      case '/apply/speaker-nomination':
      case '/apply-to-speak/speaker-nomination':
      case '/speaker-nomination':
      case '/nominate-speaker':
        return <SpeakerNomination />;

      // 2. Admin Curation Portal
      case '/admin':
      case '/admin/submissions':
      case '/curation':
        return <AdminSubmissions />;

      // 3. Delegate Registration & Passes
      case '/register/delegates':
      case '/register':
      case '/delegates':
      case '/delegate-registration':
        return <DelegateRegistration />;

      // 3. Legal & Compliance Pages
      case '/terms-and-conditions':
      case '/terms':
        return <TermsConditions />;

      case '/privacy-policy':
      case '/privacy':
        return <PrivacyPolicy />;

      case '/cancellation-and-refund':
      case '/refund-policy':
      case '/refunds':
        return <RefundPolicy />;

      case '/shipping-and-delivery':
      case '/ticket-delivery':
      case '/delivery':
        return <DeliveryPolicy />;

      case '/contact-us':
      case '/contact':
      case '/partner-with-us':
        return <ContactUs />;

      // 4. Speakers Page
      case '/speakers':
      case '/speaker':
        return <Speakers />;

      // 5. Home Landing Page
      case '/':
      case '/home':
      case '/about':
      case '/about-us':
      case '':
        return (
          <main className="flex-1 w-full flex flex-col">
            {/* Full-screen Edge-to-Edge UNTAPPED Hero Section */}
            <Hero onApplyToSpeak={handleApplyToSpeak} />

            {/* What is TEDx Section */}
            <WhatIsTEDxSection />

            {/* Cinematic Scroll-Driven Visual Expansion Section */}
            <ScrollExpansionSection
              images={[
                '/images/beyond-seen-1.jpg',
                '/images/beyond-seen-2.jpg',
              ]}
            />

            {/* 50/50 Split Stage Video & TEDx CIT Mission Section */}
            <AboutVideoSection
              videoSrc="/videos/tedx-cit-speaker.mp4"
              posterSrc="/images/tedx-speaker-stage-poster.jpg"
              onApplyToSpeak={handleApplyToSpeak}
            />

            {/* 3-Frame Rotating Stage Showcase Section (MOMENTS THAT SPARK TRANSFORMATION) */}
            <CinematicFramesSection intervalMs={3000} />

            {/* Why UNTAPPED Section (Same Design as About TEDx) */}
            <WhyUntappedSection />

            {/* Past Events Section (Past events. Lasting ideas.) */}
            <PastEventsSection />

            {/* A Decade of Impact Telemetry & Count-Up Metrics Section */}
            <ImpactStatsSection />

            {/* Infinite Marquee Sponsors Section (Paused / hidden; toggle SHOW_SPONSORS_SECTION to true when ready to show) */}
            {SHOW_SPONSORS_SECTION && <SponsorSection />}
          </main>
        );

      default:
        return <NotFound />;
    }
  };

  return (
    <div className="min-h-screen w-full bg-[#000000] text-[#F5F5F2] selection:bg-[#EB0028] selection:text-white flex flex-col relative font-sans">
      {/* Butter-smooth zero-lag scrolling (Lenis + GSAP ScrollTrigger sync) */}
      <SmoothScroll enabled={!isHomePage || !isIntroActive} />

      {/* 1. Cinematic 3D Stage Opening Ceremony Intro (Home page only) */}
      {isHomePage && isIntroActive && (
        <CinematicStage
          onComplete={() => {
            setIsIntroActive(false);
            if (typeof window !== 'undefined') {
              window.scrollTo(0, 0);
            }
          }}
        />
      )}

      {/* Main Website Page Content */}
      <div className="w-full flex flex-col min-h-screen">
        {/* Full-width Grid Architectural Navbar */}
        <Navbar currentPath={currentPath} onApplyToSpeak={handleApplyToSpeak} />

        {/* Dynamic Route Content */}
        {renderContent()}

        {/* Global footer */}
        <Footer />
      </div>

      {/* Delegate Passes Notice Modal (Informs users passes are not open yet & directs to Anonymous Voices) */}
      <DelegateNoticeModal
        isOpen={isDelegateModalOpen}
        onClose={() => setIsDelegateModalOpen(false)}
      />

      <ApplyToSpeakModal
        isOpen={isApplyModalOpen}
        onClose={() => setIsApplyModalOpen(false)}
      />
    </div>
  );
}

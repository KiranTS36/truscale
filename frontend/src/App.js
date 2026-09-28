import React, { useEffect } from "react";
import "@/App.css";
import { NavbarMinimal } from "./components/NavbarMinimal";
import { MinimalHero } from "./components/MinimalHero";
import { ClientLogos } from "./components/ClientLogos";
import { ProblemMinimal, PositioningMinimal, WhoWeAreMinimal, WhatWeDoMinimal, HowWeDoMinimal } from "./components/ContentSections";
import { ServicesEpicslope } from "./components/ServicesEpicslope";
import { TeamMavan } from "./components/TeamMavan";
import { ResultsMinimal, TestimonialsMinimal } from "./components/MinimalSections";
import { ContactMinimal, FooterMinimal } from "./components/ContactMinimal";
import { Toaster } from "./components/ui/sonner";
import { SmoothScrollProvider } from "./components/SmoothScrollProvider";
import { trackEvent } from "./lib/analytics";

function App() {
  useEffect(() => {
    trackEvent('page_view', { title: document.title });

    const trackedDepths = new Set();
    const thresholds = [25, 50, 75, 100];

    const handleScroll = () => {
      const scrollableHeight = document.documentElement.scrollHeight - window.innerHeight;
      if (scrollableHeight <= 0) return;

      const depth = Math.min(100, Math.round((window.scrollY / scrollableHeight) * 100));
      thresholds.forEach((threshold) => {
        if (depth >= threshold && !trackedDepths.has(threshold)) {
          trackedDepths.add(threshold);
          trackEvent('scroll_depth', { depth: threshold });
        }
      });
    };

    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <SmoothScrollProvider>
      <div className="App">
        <NavbarMinimal />
        <MinimalHero />
        <ClientLogos />
        <ProblemMinimal />
        <PositioningMinimal />
        <WhoWeAreMinimal />
        <WhatWeDoMinimal />
        <HowWeDoMinimal />
        <ServicesEpicslope />
        <TeamMavan />
        <ResultsMinimal />
        <TestimonialsMinimal />
        <ContactMinimal />
        <FooterMinimal />
        <Toaster />
      </div>
    </SmoothScrollProvider>
  );
}

export default App;

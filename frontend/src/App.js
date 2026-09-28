import React from "react";
import "@/App.css";
import { NavbarMinimal } from "./components/NavbarMinimal";
import { MinimalHero } from "./components/MinimalHero";
import { ClientLogos } from "./components/ClientLogos";
import { ProblemMinimal, PositioningMinimal, WhoWeAreMinimal, WhatWeDoMinimal, HowWeDoMinimal } from "./components/ContentSections";
import { ServicesMinimal, TeamMinimal, ResultsMinimal, TestimonialsMinimal } from "./components/MinimalSections";
import { ContactMinimal, FooterMinimal } from "./components/ContactMinimal";
import { Toaster } from "./components/ui/sonner";
import { SmoothScrollProvider } from "./components/SmoothScrollProvider";

function App() {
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
        <div id="services">
          <ServicesMinimal />
        </div>
        <div id="team">
          <TeamMinimal />
        </div>
        <div id="results">
          <ResultsMinimal />
        </div>
        <TestimonialsMinimal />
        <ContactMinimal />
        <FooterMinimal />
        <Toaster />
      </div>
    </SmoothScrollProvider>
  );
}

export default App;

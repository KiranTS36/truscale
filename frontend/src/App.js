import React from "react";
import "@/App.css";
import { Navbar } from "./components/Navbar";
import { HeroNew } from "./components/HeroNew";
import { LogoMarquee } from "./components/LogoMarquee";
import { ProblemSection, SolutionSection } from "./components/ProblemSolution";
import { ResultsSection } from "./components/ResultsSection";
import { TestimonialsSection, ProcessSection } from "./components/TestimonialsProcess";
import { Team } from "./components/Team";
import { Contact } from "./components/Contact";
import { Footer } from "./components/Footer";
import { Toaster } from "./components/ui/sonner";
import { SmoothScrollProvider } from "./components/SmoothScrollProvider";

function App() {
  return (
    <SmoothScrollProvider>
      <div className="App">
        <Navbar />
        <HeroNew />
        <LogoMarquee />
        <ProblemSection />
        <div id="solution">
          <SolutionSection />
        </div>
        <div id="results">
          <ResultsSection />
        </div>
        <TestimonialsSection />
        <ProcessSection />
        <div id="team">
          <Team />
        </div>
        <div id="contact">
          <Contact />
        </div>
        <Footer />
        <Toaster />
      </div>
    </SmoothScrollProvider>
  );
}

export default App;

import React from "react";
import { ThemeProvider } from "./context/ThemeProvider";
import { Navbar } from "./components/Navbar";
import { Hero } from "./components/Hero";
import { Features } from "./components/Features";
import { VisualShowcase } from "./components/VisualShowcase";
import { HowItWorks } from "./components/HowItWorks";
import { WhyZentrix, CTASection } from "./components/WhyZentrix";
import { Pricing } from "./components/Pricing";
import { Footer } from "./components/Footer";

const App: React.FC = () => {
  return (
    <ThemeProvider>
      <div className="min-h-screen">
        <Navbar />
        <main>
          <Hero />
          <Features />
          <VisualShowcase />
          <HowItWorks />
          <WhyZentrix />
          <Pricing />
          <CTASection />
        </main>
        <Footer />
      </div>
    </ThemeProvider>
  );
};

export default App;

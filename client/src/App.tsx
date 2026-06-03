import React from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import { ThemeProvider } from "./context/ThemeProvider";
import { Navbar } from "./components/Navbar";
import { Hero } from "./components/Hero";
import { Features } from "./components/Features";
import { VisualShowcase } from "./components/VisualShowcase";
import { HowItWorks } from "./components/HowItWorks";
import { WhyZentrix, CTASection } from "./components/WhyZentrix";
import { Pricing } from "./components/Pricing";
import { Footer } from "./components/Footer";
import Login from "./pages/Login";

const Home = () => (
  <div className="min-h-screen">
    <Navbar />
    <Hero />
    <Features />
    <VisualShowcase />
    <HowItWorks />
    <WhyZentrix />
    <CTASection />
    <Pricing />
    <Footer />
  </div>
);

const App: React.FC = () => {
  return (
    <ThemeProvider>
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/login" element={<Login />} />
        </Routes>
      </BrowserRouter>
    </ThemeProvider>
  );
};

export default App;
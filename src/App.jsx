import { useState, useEffect } from "react";

import "./App.css";
import Navbar from "./Compontents/Navbar";
import HeroSection from "./Compontents/HeroSection";
import FeaturesSection from "./Compontents/FeaturesSection";
import IntegrationSection from "./Compontents/IntegrationSection";
import BenefitsSection from "./Compontents/BenefitsSection";
import TestimonialSection from "./Compontents/TestimonialSection";
import ProcessSection from "./Compontents/ProcessSection";
import Loader from "./Compontents/Loader"; // ⭐ import loader
import Pricing from "./Compontents/Pricing";
import RequestDemoSection from "./Compontents/RequestDemoSection";
import FAQ from "./Compontents/Faq";
import CursorFollower from "./Compontents/CursorFollower";
import FinalPage from "./Compontents/Footer";

function App() {
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    
    const timer = setTimeout(() => setLoading(false), 6000);
    return () => clearTimeout(timer);
  }, []);

  return (
    <>
      {loading && <Loader />} {/* ⭐ Show loader while loading */}

      {!loading && (
        <>
          <Navbar />
          <HeroSection />
          <FeaturesSection />
          <IntegrationSection />
          <BenefitsSection />
          <TestimonialSection />
          <ProcessSection />
          <Pricing/>
          <RequestDemoSection/>
          <FAQ/>
          <CursorFollower/>
          <FinalPage/>
        </>
      )}
    </>
  );
}

export default App;

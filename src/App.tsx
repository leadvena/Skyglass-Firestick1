import Header from "./components/Header";
import Hero from "./components/Hero";
import ProductShowcase from "./components/ProductShowcase";
import WhatYouGet from "./components/WhatYouGet";
import StreamingAppsBar from "./components/StreamingAppsBar";
import HowItWorks from "./components/HowItWorks";
import Testimonials from "./components/Testimonials";
import FAQ from "./components/FAQ";
import OrderSection from "./components/OrderSection";
import Footer from "./components/Footer";
import FloatingWhatsApp from "./components/FloatingWhatsApp";

export default function App() {
  return (
    <div id="app-root" className="min-h-screen bg-brand-dark text-white antialiased font-sans scroll-smooth selection:bg-brand-orange selection:text-white pb-0">
      
      {/* 1. Header Navigation System */}
      <Header />

      {/* 2. Hero Component */}
      <Hero />

      {/* 4. Streaming App logo carousel/strip */}
      <StreamingAppsBar />

      {/* 3. Product Features & Showcase */}
      <ProductShowcase />

      {/* 5. What You Get Benefit Grid */}
      <WhatYouGet />

      {/* 6. Onboarding & Installation steps */}
      <HowItWorks />

      {/* 7. Client Reviews and trust block */}
      <Testimonials />

      {/* 8. Collapsible FAQ system */}
      <FAQ />

      {/* 9. Interactive Calculator and WhatsApp checkout Desk */}
      <OrderSection />

      {/* 10. Legal, licensing and Links footer */}
      <Footer />

      {/* 11. Custom Floating WhatsApp interactive trigger widget */}
      <FloatingWhatsApp />
      
    </div>
  );
}

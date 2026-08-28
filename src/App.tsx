import React from 'react';
import { Header } from './components/Header';
import { Hero } from './components/Hero';
import { SocialProofBar } from './components/SocialProofBar';
import { DifferentialSection } from './components/DifferentialSection';
import { ProductsShowcase } from './components/ProductsShowcase';
import { QuoteCalculator } from './components/QuoteCalculator';
import { HowItWorks } from './components/HowItWorks';
import { ForWhomSection } from './components/ForWhomSection';
import { KitsAndOffers } from './components/KitsAndOffers';
import { TestimonialsSection } from './components/TestimonialsSection';
import { GuaranteeSection } from './components/GuaranteeSection';
import { FaqSection } from './components/FaqSection';
import { FinalCta } from './components/FinalCta';
import { Footer } from './components/Footer';

export default function App() {
  return (
    <div className="min-h-screen flex flex-col bg-[#F8F9FA] text-slate-800 font-sans selection:bg-[#9F7AEA] selection:text-white">
      {/* 1. Sticky Navigation Header with Brand Logo and Live WhatsApp Trigger */}
      <Header />

      <main className="flex-1">
        {/* 2. Hero Section with Strong Promise, Differentiator & Micro-Proofs */}
        <Hero />

        {/* 3. Social Proof & Trust Metrics Bar */}
        <SocialProofBar />

        {/* 4. Core Differentiator: Consultoria Criativa vs Gráfica Tradicional */}
        <DifferentialSection />

        {/* 5. Complete Products Catalog (10 lines with features and pricing anchors) */}
        <ProductsShowcase />

        {/* 6. Interactive Custom Order / Budget Simulator */}
        <QuoteCalculator />

        {/* 7. How it Works: 4 Simple Steps from WhatsApp to Delivery */}
        <HowItWorks />

        {/* 8. Qualification Filter: Para Quem É vs Para Quem NÃO É */}
        <ForWhomSection />

        {/* 9. High-converting Popular Kits & Combos with Anchor Pricing */}
        <KitsAndOffers />

        {/* 10. Illustrative Testimonials & Storytelling with Owner Edit Note */}
        <TestimonialsSection />

        {/* 11. 7-Day Total Guarantee Seal */}
        <GuaranteeSection />

        {/* 12. Objection Busting Accordion FAQ */}
        <FaqSection />

        {/* 13. High-impact Urgent Final CTA Banner */}
        <FinalCta />
      </main>

      {/* 14. Detailed Footer + Floating WhatsApp Notification Trigger */}
      <Footer />
    </div>
  );
}

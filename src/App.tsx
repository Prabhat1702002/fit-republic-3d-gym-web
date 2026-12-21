import React from 'react';
import { MessageCircle } from 'lucide-react';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { ProgramsSection } from './components/ProgramsSection';
import { GoalCalculator } from './components/GoalCalculator';
import { ArenaShowcase } from './components/ArenaShowcase';
import { LocationsSection } from './components/LocationsSection';
import { TestimonialsSection } from './components/TestimonialsSection';
import { ClosingCta } from './components/ClosingCta';
import { Footer } from './components/Footer';
import { buildWhatsAppUrl } from './data/studioData';

export default function App() {
  const floatingWaUrl = buildWhatsAppUrl(
    "Hi Vineet, I'd like to book a trial session at Fit Republic Indore!"
  );

  return (
    <div className="min-h-screen bg-surface text-on-surface font-body">
      <Navbar />

      <main>
        <Hero />
        <ProgramsSection />
        <GoalCalculator />
        <ArenaShowcase />
        <LocationsSection />
        <TestimonialsSection />
        <ClosingCta />
      </main>

      <Footer />

      {/* Sleek Compact Circular Floating WhatsApp Button */}
      <a
        href={floatingWaUrl}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Chat with Fit Republic on WhatsApp"
        title="Book Free Trial on WhatsApp"
        className="fixed bottom-5 right-5 z-50 w-[52px] h-[52px] rounded-full bg-primary text-on-primary flex items-center justify-center shadow-2xl shadow-primary/35 hover:bg-gold-hover hover:scale-105 transition-transform duration-state-change focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
      >
        <MessageCircle className="w-6 h-6" aria-hidden="true" />
      </a>
    </div>
  );
}

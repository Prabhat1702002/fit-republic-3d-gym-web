import React, { useState } from 'react';
import { Menu, X, Zap, MessageCircle } from 'lucide-react';
import { IMAGES, NAV_ITEMS, buildWhatsAppUrl } from '../data/studioData';

export function Navbar() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const trialUrl = buildWhatsAppUrl(
    "Hi Vineet, I'd like to book a free trial session at Fit Republic Indore!"
  );

  return (
    <header className="sticky top-0 z-50 w-full bg-surface/85 backdrop-blur-md border-b border-outline">
      <div className="max-w-7xl mx-auto px-gutter-md md:px-gutter-lg h-20 flex items-center justify-between gap-gutter-md">
        {/* Brand Logo + Wordmark */}
        <a
          href="#hero"
          className="flex items-center gap-3 group shrink-0 focus-visible:outline focus-visible:outline-2 focus-visible:outline-primary rounded"
        >
          <img
            src={IMAGES.logo}
            alt="Fit Republic by Vineet Emblem"
            className="w-11 h-11 rounded object-cover border border-outline-gold shrink-0"
          />
          <div className="flex flex-col">
            <span className="font-headline text-headline-md text-on-surface uppercase tracking-wide leading-none whitespace-nowrap">
              FIT REPUBLIC
            </span>
            <span className="font-label text-label-sm text-primary uppercase tracking-widest whitespace-nowrap mt-0.5">
              BY VINEET • INDORE
            </span>
          </div>
        </a>

        {/* Desktop Navigation */}
        <nav
          aria-label="Primary Navigation"
          className="hidden lg:flex items-center gap-gutter-lg"
        >
          {NAV_ITEMS.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="font-label text-label-md text-on-surface-variant hover:text-primary transition-colors duration-state-change whitespace-nowrap shrink-0"
            >
              {item.label}
            </a>
          ))}
        </nav>

        {/* Navbar CTA + Mobile Toggle */}
        <div className="flex items-center gap-gutter-sm shrink-0">
          <a
            href={trialUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="hidden sm:inline-flex items-center justify-center gap-gutter-sm px-gutter-md py-2.5 rounded bg-primary text-on-primary font-headline text-label-lg uppercase tracking-wider transition-all duration-state-change ease-state-change hover:bg-gold-hover hover:-translate-y-0.5 shadow-lg shadow-primary/20 whitespace-nowrap shrink-0"
          >
            <Zap className="w-4 h-4 fill-current" aria-hidden="true" />
            <span>Book Free Trial</span>
          </a>

          <button
            type="button"
            aria-label="Toggle navigation menu"
            aria-expanded={mobileMenuOpen}
            aria-controls="mobile-menu"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            className="lg:hidden inline-flex items-center justify-center w-11 h-11 rounded bg-surface-container border border-outline text-on-surface hover:border-primary hover:text-primary transition-colors cursor-pointer"
          >
            {mobileMenuOpen ? (
              <X className="w-5 h-5" aria-hidden="true" />
            ) : (
              <Menu className="w-5 h-5" aria-hidden="true" />
            )}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileMenuOpen && (
        <div
          id="mobile-menu"
          className="lg:hidden border-t border-outline bg-surface-container px-gutter-md py-gutter-lg"
        >
          <nav className="flex flex-col gap-gutter-md">
            {NAV_ITEMS.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={() => setMobileMenuOpen(false)}
                className="font-headline text-headline-md text-on-surface hover:text-primary uppercase transition-colors"
              >
                {item.label}
              </a>
            ))}
            <a
              href={trialUrl}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => setMobileMenuOpen(false)}
              className="inline-flex items-center justify-center gap-gutter-sm px-gutter-lg py-3 rounded bg-primary text-on-primary font-headline text-label-lg uppercase tracking-wider hover:bg-gold-hover transition-colors"
            >
              <MessageCircle className="w-5 h-5" aria-hidden="true" />
              <span>Book Free Trial on WhatsApp</span>
            </a>
          </nav>
        </div>
      )}
    </header>
  );
}

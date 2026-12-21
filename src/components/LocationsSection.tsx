import React, { useState } from 'react';
import {
  BadgeCheck,
  CreditCard,
  MapPin,
  MessageCircle,
  Phone,
  Users,
} from 'lucide-react';
import {
  BRANCHES,
  STUDIO_PHONE,
  STUDIO_TEL,
  buildWhatsAppUrl,
} from '../data/studioData';

export function LocationsSection() {
  const [activeId, setActiveId] = useState<'saket' | 'bypass'>('saket');
  const activeBranch = BRANCHES.find((b) => b.id === activeId) ?? BRANCHES[0];

  const handleKeyDown = (e: React.KeyboardEvent<HTMLDivElement>) => {
    if (e.key === 'ArrowRight' || e.key === 'ArrowLeft') {
      e.preventDefault();
      setActiveId((prev) => (prev === 'saket' ? 'bypass' : 'saket'));
    }
  };

  return (
    <section
      id="locations"
      className="py-section-sm md:py-section-lg bg-surface-container-low border-b border-outline scroll-mt-20"
    >
      <div className="max-w-7xl mx-auto px-gutter-md md:px-gutter-lg">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-gutter-md mb-10">
          <div className="flex flex-col gap-gutter-sm">
            <span className="font-label text-label-sm text-primary uppercase tracking-widest">
              2 INDORE STUDIOS
            </span>
            <h2 className="font-headline text-display-lg-mobile md:text-display-lg text-on-surface uppercase text-balance">
              CHOOSE YOUR STUDIO
            </h2>
          </div>

          {/* Segmented Tab Switcher */}
          <div
            role="tablist"
            aria-label="Indore Studio Locations"
            onKeyDown={handleKeyDown}
            className="inline-flex p-gutter-xs rounded-md bg-surface-container border border-outline gap-gutter-xs self-start md:self-auto"
          >
            {BRANCHES.map((branch) => {
              const isSelected = branch.id === activeId;
              return (
                <button
                  key={branch.id}
                  role="tab"
                  type="button"
                  id={`tab-${branch.id}`}
                  aria-selected={isSelected}
                  aria-controls={`panel-${branch.id}`}
                  tabIndex={isSelected ? 0 : -1}
                  onClick={() => setActiveId(branch.id)}
                  className={`px-gutter-md md:px-gutter-lg py-2.5 rounded font-headline text-label-lg uppercase tracking-wider transition-colors duration-state-change cursor-pointer whitespace-nowrap ${
                    isSelected
                      ? 'bg-primary text-on-primary'
                      : 'text-on-surface-variant hover:text-on-surface'
                  }`}
                >
                  {branch.tabLabel}
                </button>
              );
            })}
          </div>
        </div>

        {/* Active Branch Panel */}
        <div
          role="tabpanel"
          id={`panel-${activeBranch.id}`}
          aria-labelledby={`tab-${activeBranch.id}`}
          tabIndex={0}
          className="p-gutter-lg md:p-gutter-xl rounded-xl bg-surface-container border border-outline-gold grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl focus-visible:outline focus-visible:outline-2 focus-visible:outline-primary"
        >
          <div className="lg:col-span-7 flex flex-col justify-between gap-gutter-lg">
            <div className="flex flex-col gap-gutter-md">
              <div className="flex flex-wrap items-center gap-gutter-sm">
                <span className="px-3 py-1 rounded-full bg-primary/15 border border-outline-gold font-label text-label-sm text-primary uppercase">
                  {activeBranch.ratingLabel}
                </span>
                <span className="px-3 py-1 rounded-full bg-success/15 border border-success/40 font-label text-label-sm text-success uppercase inline-flex items-center gap-1.5">
                  <span className="w-2 h-2 rounded-full bg-success" aria-hidden="true" />
                  <span>{activeBranch.statusLabel}</span>
                </span>
              </div>

              <h3 className="font-headline text-headline-lg text-on-surface uppercase">
                {activeBranch.heading}
              </h3>

              <p className="font-body text-body-lg text-on-surface-variant flex items-start gap-2">
                <MapPin className="w-5 h-5 text-primary mt-1 shrink-0" aria-hidden="true" />
                <span>{activeBranch.address}</span>
              </p>

              {/* Facilities & Payments */}
              <div className="flex flex-wrap gap-gutter-sm pt-2">
                <span className="px-3 py-1.5 rounded bg-surface-container-high border border-outline font-body text-body-sm text-on-surface-variant inline-flex items-center gap-1.5">
                  <BadgeCheck className="w-4 h-4 text-primary shrink-0" aria-hidden="true" />
                  Clean Sanitized Studio
                </span>
                <span className="px-3 py-1.5 rounded bg-surface-container-high border border-outline font-body text-body-sm text-on-surface-variant inline-flex items-center gap-1.5">
                  <Users className="w-4 h-4 text-primary shrink-0" aria-hidden="true" />
                  Gender-Neutral Restrooms
                </span>
                <span className="px-3 py-1.5 rounded bg-surface-container-high border border-outline font-body text-body-sm text-on-surface-variant inline-flex items-center gap-1.5">
                  <CreditCard className="w-4 h-4 text-primary shrink-0" aria-hidden="true" />
                  Google Pay, NFC &amp; Cards
                </span>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-gutter-md pt-4 border-t border-outline">
              <a
                href={buildWhatsAppUrl(activeBranch.whatsappMessage)}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-gutter-sm px-gutter-lg py-3.5 rounded bg-primary text-on-primary font-headline text-label-lg uppercase tracking-wider hover:bg-gold-hover transition-colors whitespace-nowrap"
              >
                <MessageCircle className="w-5 h-5" aria-hidden="true" />
                <span>{activeBranch.ctaLabel}</span>
              </a>
              <a
                href={STUDIO_TEL}
                className="inline-flex items-center justify-center gap-gutter-sm px-gutter-lg py-3.5 rounded bg-surface-container-high border border-outline text-on-surface font-headline text-label-lg uppercase tracking-wider hover:border-primary hover:text-primary transition-colors whitespace-nowrap"
              >
                <Phone className="w-5 h-5" aria-hidden="true" />
                <span>Call {STUDIO_PHONE}</span>
              </a>
            </div>
          </div>

          {/* Hours Card */}
          <div className="lg:col-span-5 p-gutter-lg rounded-lg bg-surface-container-high border border-outline flex flex-col gap-gutter-md">
            <h4 className="font-headline text-headline-md text-on-surface uppercase border-b border-outline pb-3">
              Opening Hours
            </h4>
            <div className="flex flex-col gap-3 font-body text-body-md">
              {activeBranch.hours.map((entry) => (
                <div
                  key={entry.days}
                  className={`flex items-center justify-between gap-4 ${
                    entry.closed ? 'pt-2 border-t border-outline' : ''
                  }`}
                >
                  <span className="text-on-surface-variant">{entry.days}</span>
                  <span
                    className={`font-mono text-mono-md tabular-nums whitespace-nowrap ${
                      entry.closed ? 'text-error uppercase' : 'text-on-surface'
                    }`}
                  >
                    {entry.hours}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

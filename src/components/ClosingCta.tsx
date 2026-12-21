import React from 'react';
import { MessageCircle, Phone } from 'lucide-react';
import {
  STUDIO_PHONE,
  STUDIO_TEL,
  buildWhatsAppUrl,
} from '../data/studioData';

export function ClosingCta() {
  const claimUrl = buildWhatsAppUrl(
    "Hi Vineet, I'm ready to claim my Fit Republic trial session today!"
  );

  return (
    <section className="py-section-sm md:py-section-lg bg-surface-container-low">
      <div className="max-w-7xl mx-auto px-gutter-md md:px-gutter-lg">
        <div className="p-gutter-xl md:p-16 rounded-xl bg-surface-container border border-primary/50 flex flex-col lg:flex-row items-start lg:items-center justify-between gap-gutter-xl shadow-2xl shadow-primary/10">
          <div className="max-w-2xl flex flex-col gap-gutter-sm">
            <span className="font-label text-label-sm text-primary uppercase tracking-widest">
              START YOUR TRANSFORMATION
            </span>
            <h2 className="font-headline text-display-lg-mobile md:text-display-lg text-on-surface uppercase text-balance">
              READY TO TRANSFORM? CLAIM YOUR TRIAL SESSION TODAY.
            </h2>
            <p className="font-body text-body-md text-on-surface-variant">
              Message Vineet Huria directly on WhatsApp or call {STUDIO_PHONE} to
              reserve your spot at Saket or Bicholi Mardana Bypass.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-gutter-md shrink-0">
            <a
              href={claimUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-gutter-sm px-gutter-xl py-4 rounded bg-primary text-on-primary font-headline text-label-lg uppercase tracking-wider hover:bg-gold-hover transition-all duration-state-change hover:-translate-y-0.5 whitespace-nowrap"
            >
              <MessageCircle className="w-5 h-5" aria-hidden="true" />
              <span>Claim Trial on WhatsApp</span>
            </a>
            <a
              href={STUDIO_TEL}
              className="inline-flex items-center justify-center gap-gutter-sm px-gutter-xl py-4 rounded bg-surface-container-high border border-outline text-on-surface font-headline text-label-lg uppercase tracking-wider hover:border-primary hover:text-primary transition-colors whitespace-nowrap"
            >
              <Phone className="w-5 h-5" aria-hidden="true" />
              <span>{STUDIO_PHONE}</span>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}

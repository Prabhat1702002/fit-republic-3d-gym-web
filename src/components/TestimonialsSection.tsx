import React from 'react';
import { BadgeCheck, Star } from 'lucide-react';
import { TESTIMONIALS } from '../data/studioData';
import { TiltCard } from './TiltCard';

export function TestimonialsSection() {
  return (
    <section
      id="testimonials"
      className="py-section-sm md:py-section-lg border-b border-outline scroll-mt-20"
    >
      <div className="max-w-7xl mx-auto px-gutter-md md:px-gutter-lg">
        <div className="text-center max-w-2xl mx-auto mb-12 flex flex-col gap-gutter-sm">
          <span className="font-label text-label-sm text-primary uppercase tracking-widest">
            738+ VERIFIED GOOGLE REVIEWS
          </span>
          <h2 className="font-headline text-display-lg-mobile md:text-display-lg text-on-surface uppercase text-balance">
            WHAT INDORE MEMBERS SAY
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-gutter-lg items-stretch">
          {TESTIMONIALS.map((review) => (
            <TiltCard
              key={review.id}
              className="h-full flex flex-col justify-between gap-gutter-lg p-gutter-lg rounded-lg bg-surface-container border border-outline"
            >
              <div className="flex flex-col gap-gutter-md relative z-10">
                <div
                  className="flex items-center gap-1 text-primary"
                  aria-label="5 out of 5 stars"
                >
                  {Array.from({ length: 5 }).map((_, i) => (
                    <Star
                      key={i}
                      className="w-4 h-4 fill-primary text-primary"
                      aria-hidden="true"
                    />
                  ))}
                </div>
                <p className="font-body text-body-md text-on-surface-variant">
                  {review.quote}
                </p>
              </div>

              <footer className="relative z-10 pt-3 border-t border-outline flex items-center justify-between gap-3">
                <div>
                  <p className="font-title text-title-md text-on-surface">
                    {review.name}
                  </p>
                  <p className="font-label text-label-sm text-primary uppercase">
                    {review.branch}
                  </p>
                </div>
                <BadgeCheck
                  className="w-5 h-5 text-on-surface-variant shrink-0"
                  aria-hidden="true"
                />
              </footer>
            </TiltCard>
          ))}
        </div>
      </div>
    </section>
  );
}

import React from 'react';
import { ARENA_ITEMS } from '../data/studioData';
import { TiltCard } from './TiltCard';

export function ArenaShowcase() {
  return (
    <section
      id="arena"
      className="py-section-sm md:py-section-lg border-b border-outline scroll-mt-20"
    >
      <div className="max-w-7xl mx-auto px-gutter-md md:px-gutter-lg">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-gutter-md mb-12">
          <div className="max-w-2xl flex flex-col gap-gutter-sm">
            <span className="font-label text-label-sm text-primary uppercase tracking-widest">
              INSIDE THE ARENA
            </span>
            <h2 className="font-headline text-display-lg-mobile md:text-display-lg text-on-surface uppercase text-balance">
              REAL FLOOR. REAL ENERGY.
            </h2>
          </div>
          <p className="font-body text-body-md text-on-surface-variant max-w-md">
            Step onto Indore&apos;s sharpest CrossFit &amp; strength floor — sanitized
            equipment, form-first coaching, and an inclusive, women-friendly community.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-gutter-xl items-stretch">
          {ARENA_ITEMS.map((item) => (
            <TiltCard
              key={item.id}
              className="rounded-xl bg-surface-container border border-outline overflow-hidden flex flex-col"
            >
              <div className="relative h-80 md:h-96 overflow-hidden bg-obsidian-black">
                <img
                  src={item.image}
                  alt={item.alt}
                  className="w-full h-full object-cover object-center transition-transform duration-surface-enter hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-surface-container via-surface-container/20 to-transparent pointer-events-none" />
                <span className="absolute top-4 left-4 px-3 py-1 rounded bg-surface/85 backdrop-blur-md border border-outline-gold font-label text-label-sm text-primary uppercase">
                  {item.badge}
                </span>
              </div>
              <div className="p-gutter-lg flex flex-col gap-gutter-sm relative z-10 flex-1">
                <h3 className="font-headline text-headline-md text-on-surface uppercase">
                  {item.title}
                </h3>
                <p className="font-body text-body-md text-on-surface-variant">
                  {item.description}
                </p>
              </div>
            </TiltCard>
          ))}
        </div>
      </div>
    </section>
  );
}

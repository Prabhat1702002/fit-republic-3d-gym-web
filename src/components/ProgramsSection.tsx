import React from 'react';
import {
  ArrowRight,
  Dumbbell,
  Flame,
  Globe,
  Timer,
  Trophy,
  Wind,
} from 'lucide-react';
import {
  PROGRAMS,
  ProgramIconName,
  buildWhatsAppUrl,
} from '../data/studioData';
import { TiltCard } from './TiltCard';

function ProgramIcon({ name }: { name: ProgramIconName }) {
  const iconClass = 'w-6 h-6';
  switch (name) {
    case 'dumbbell':
      return <Dumbbell className={iconClass} aria-hidden="true" />;
    case 'flame':
      return <Flame className={iconClass} aria-hidden="true" />;
    case 'timer':
      return <Timer className={iconClass} aria-hidden="true" />;
    case 'trophy':
      return <Trophy className={iconClass} aria-hidden="true" />;
    case 'wind':
      return <Wind className={iconClass} aria-hidden="true" />;
    case 'globe':
      return <Globe className={iconClass} aria-hidden="true" />;
  }
}

export function ProgramsSection() {
  return (
    <section
      id="programs"
      className="py-section-sm md:py-section-lg border-b border-outline scroll-mt-20"
    >
      <div className="max-w-7xl mx-auto px-gutter-md md:px-gutter-lg">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-gutter-md mb-12">
          <div className="max-w-2xl flex flex-col gap-gutter-sm">
            <span className="font-label text-label-sm text-primary uppercase tracking-widest">
              TRAINING DISCIPLINES
            </span>
            <h2 className="font-headline text-display-lg-mobile md:text-display-lg text-on-surface uppercase text-balance">
              ENGINEERED FOR REAL RESULTS
            </h2>
          </div>
          <p className="font-body text-body-md text-on-surface-variant max-w-md">
            Every workout is coach-led, form-focused, and scaled to your fitness level —
            zero guesswork, zero boring routines.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-gutter-lg items-stretch">
          {PROGRAMS.map((program) => (
            <TiltCard
              key={program.id}
              className="h-full flex flex-col justify-between gap-gutter-lg p-gutter-lg rounded-lg bg-surface-container border border-outline"
            >
              <div className="flex flex-col gap-gutter-md relative z-10">
                <div className="w-12 h-12 rounded bg-surface-container-high border border-outline-gold flex items-center justify-center text-primary">
                  <ProgramIcon name={program.icon} />
                </div>
                <h3 className="font-headline text-headline-md text-on-surface uppercase">
                  {program.title}
                </h3>
                <p className="font-body text-body-md text-on-surface-variant">
                  {program.description}
                </p>
              </div>

              <div className="relative z-10 pt-3 border-t border-outline flex items-center justify-between gap-3">
                <span className="font-label text-label-sm text-primary uppercase">
                  {program.tag}
                </span>
                <a
                  href={buildWhatsAppUrl(program.whatsappMessage)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-label text-label-md text-on-surface hover:text-primary inline-flex items-center gap-1 transition-colors whitespace-nowrap shrink-0"
                >
                  <span>{program.ctaLabel}</span>
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </a>
              </div>
            </TiltCard>
          ))}
        </div>
      </div>
    </section>
  );
}

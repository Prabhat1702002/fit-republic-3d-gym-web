import React, { useEffect, useRef, useState } from 'react';
import {
  ArrowRight,
  Calculator,
  ChevronLeft,
  ChevronRight,
  MapPin,
  MessageCircle,
  Star,
} from 'lucide-react';
import { HERO_STATS, IMAGES, buildWhatsAppUrl } from '../data/studioData';
import { TiltCard } from './TiltCard';
import { HeroCanvas3D } from './HeroCanvas3D';

interface HeroSlide {
  id: string;
  num: string;
  label: string;
  title: string;
  subtitle: string;
  image: string;
  alt: string;
}

const HERO_SLIDES: HeroSlide[] = [
  {
    id: 'crossfit',
    num: '01',
    label: 'CrossFit Floor',
    title: 'Real Coaching. Real Grit.',
    subtitle: 'Form-focused WODs & Olympic lifting at Saket Flagship.',
    image: IMAGES.crossfitFloor,
    alt: 'Fit Republic CrossFit floor with athletes training under the wall motto BE CONSISTENT. WORK HARD. DOMINATE.',
  },
  {
    id: 'strength',
    num: '02',
    label: 'Strength Zone',
    title: 'Pro-Grade Iron & Rigs',
    subtitle: 'Sanitized racks, bumper plates, kettlebells & pull-up rigs.',
    image: IMAGES.strengthZone,
    alt: 'Fit Republic strength zone featuring squat racks, yellow bumper plates, kettlebells, and pull-up rig',
  },
  {
    id: 'arena',
    num: '03',
    label: 'The Arena',
    title: 'Built For Transformation',
    subtitle: 'High-energy conditioning across Saket & Bicholi Mardana.',
    image: IMAGES.heroBg,
    alt: 'Fit Republic dark industrial training arena with warm lighting and barbells',
  },
];

export function Hero() {
  const heroRef = useRef<HTMLElement>(null);
  const bgRef = useRef<HTMLDivElement>(null);
  const mouseTargetRef = useRef<{ x: number; y: number }>({ x: 0, y: 0 });
  const [activeSlideIndex, setActiveSlideIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const [statValues, setStatValues] = useState<string[]>(() =>
    HERO_STATS.map((s) => s.target.toFixed(s.decimals) + s.suffix)
  );

  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return;

    let rafId = 0;
    let start: number | null = null;
    const duration = 900;

    const animateCounters = (ts: number) => {
      if (start === null) start = ts;
      const progress = Math.min((ts - start) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);

      setStatValues(
        HERO_STATS.map((s) => (s.target * eased).toFixed(s.decimals) + s.suffix)
      );

      if (progress < 1) {
        rafId = requestAnimationFrame(animateCounters);
      }
    };

    rafId = requestAnimationFrame(animateCounters);
    return () => cancelAnimationFrame(rafId);
  }, []);

  // Re-creates timeout on activeSlideIndex change so manual clicks always reset the timer
  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced || isPaused) return;

    const timer = window.setTimeout(() => {
      setActiveSlideIndex((prev) => (prev + 1) % HERO_SLIDES.length);
    }, 5200);

    return () => window.clearTimeout(timer);
  }, [activeSlideIndex, isPaused]);

  const handleMouseMove = (e: React.MouseEvent<HTMLElement>) => {
    const heroEl = heroRef.current;
    const bgEl = bgRef.current;
    if (!heroEl || !bgEl) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    const rect = heroEl.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width - 0.5;
    const y = (e.clientY - rect.top) / rect.height - 0.5;
    mouseTargetRef.current = { x, y };
    bgEl.style.transform = `scale(1.06) translate3d(${-x * 18}px, ${-y * 14}px, 0)`;
  };

  const handleMouseLeave = () => {
    const bgEl = bgRef.current;
    mouseTargetRef.current = { x: 0, y: 0 };
    if (!bgEl) return;
    bgEl.style.transform = 'scale(1.05) translate3d(0, 0, 0)';
  };

  const handleSelectSlide = (index: number) => {
    setActiveSlideIndex(index);
  };

  const handlePrevSlide = () => {
    setActiveSlideIndex((prev) => (prev - 1 + HERO_SLIDES.length) % HERO_SLIDES.length);
  };

  const handleNextSlide = () => {
    setActiveSlideIndex((prev) => (prev + 1) % HERO_SLIDES.length);
  };

  const activeSlide = HERO_SLIDES[activeSlideIndex];
  const heroWhatsAppUrl = buildWhatsAppUrl(
    'Hi Vineet, I want to book my free trial session at Fit Republic Indore!'
  );

  return (
    <section
      id="hero"
      ref={heroRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className="relative min-h-[calc(100vh-5rem)] flex flex-col justify-between overflow-hidden border-b border-outline"
    >
      {/* Background Image with Mouse-Driven 3D Parallax */}
      <div
        ref={bgRef}
        className="absolute inset-0 scale-105 transition-transform duration-tilt-response ease-tilt-response pointer-events-none z-0"
      >
        <img
          src={IMAGES.heroBg}
          alt="Fit Republic by Vineet dark industrial CrossFit rig and strength arena"
          className="w-full h-full object-cover object-center opacity-55"
        />
      </div>

      {/* Dark Obsidian Vignette Overlays */}
      <div className="absolute inset-0 bg-gradient-to-b from-surface/88 via-surface/62 to-surface pointer-events-none z-[1]" />
      <div className="absolute inset-0 bg-gradient-to-r from-surface/94 via-surface/52 to-surface/82 pointer-events-none z-[1]" />

      {/* Interactive 3D Golden Wireframe Ring & Floating Dust Particles */}
      <HeroCanvas3D mouseTargetRef={mouseTargetRef} />

      {/* Hero Split Content */}
      <div className="relative z-10 max-w-7xl mx-auto w-full px-gutter-md md:px-gutter-lg pt-10 md:pt-12 pb-8 flex-1 flex items-center">
        <div className="w-full grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          {/* Left Column: Core Message & Dual CTAs */}
          <div className="lg:col-span-6 flex flex-col gap-gutter-lg min-w-0">
            {/* Crest + Top Rating Badge */}
            <div className="flex flex-wrap items-center gap-gutter-md">
              <img
                src={IMAGES.logo}
                alt="Fit Republic Crest"
                className="w-12 h-12 rounded-full object-cover border-2 border-primary shadow-lg shadow-primary/20 shrink-0"
              />
              <div className="inline-flex items-center gap-gutter-sm px-gutter-md py-1.5 rounded-full bg-surface-container/90 backdrop-blur-md border border-outline-gold">
                <Star className="w-4 h-4 text-primary fill-primary shrink-0" aria-hidden="true" />
                <span className="font-label text-label-sm text-primary uppercase tracking-wider">
                  4.9 RATED • 738+ REVIEWS ACROSS 2 INDORE STUDIOS
                </span>
              </div>
            </div>

            {/* Giant Bold Headline */}
            <h1 className="font-headline text-display-xl-mobile md:text-display-xl text-on-surface uppercase tracking-tight text-balance">
              BE CONSISTENT.
              <br />
              WORK HARD.
              <br />
              <span className="text-primary">DOMINATE.</span>
            </h1>

            {/* Subheadline */}
            <p className="font-body text-body-lg text-on-surface-variant max-w-xl text-pretty">
              Indore&apos;s highest-rated CrossFit, Functional Training &amp; Personal
              Transformation Studio — led by{' '}
              <strong className="text-on-surface font-semibold">Vineet Huria</strong>.
            </p>

            {/* Dual CTAs */}
            <div className="flex flex-wrap items-center gap-gutter-md pt-1">
              <a
                href={heroWhatsAppUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-gutter-sm px-gutter-xl py-4 rounded bg-primary text-on-primary font-headline text-label-lg uppercase tracking-wider transition-all duration-state-change ease-state-change hover:bg-gold-hover hover:-translate-y-0.5 shadow-xl shadow-primary/25 whitespace-nowrap"
              >
                <MessageCircle className="w-5 h-5" aria-hidden="true" />
                <span>Book Free Trial on WhatsApp</span>
              </a>

              <a
                href="#calculator"
                className="inline-flex items-center justify-center gap-gutter-sm px-gutter-xl py-4 rounded bg-surface-container/80 backdrop-blur-md border border-outline text-on-surface font-headline text-label-lg uppercase tracking-wider transition-colors duration-state-change ease-state-change hover:border-primary hover:text-primary whitespace-nowrap"
              >
                <Calculator className="w-5 h-5" aria-hidden="true" />
                <span>Calculate My Fitness Plan</span>
              </a>
            </div>
          </div>

          {/* Right Column: Interactive 3D Studio Visual Showcase */}
          <div
            className="lg:col-span-6 relative min-w-0"
            onMouseEnter={() => setIsPaused(true)}
            onMouseLeave={() => setIsPaused(false)}
          >
            {/* Subtle Ambient Gold Backdrop Halo */}
            <div
              className="absolute -inset-3 rounded-2xl bg-gradient-to-tr from-primary/20 via-primary/5 to-transparent blur-2xl pointer-events-none"
              aria-hidden="true"
            />

            <TiltCard className="relative z-10 rounded-xl bg-surface-container/90 backdrop-blur-md border border-outline-gold/80 shadow-2xl shadow-black/70 overflow-hidden">
              {/* Showcase Image Viewport */}
              <div className="relative h-72 sm:h-80 md:h-[360px] lg:h-[390px] w-full overflow-hidden bg-obsidian-black">
                {HERO_SLIDES.map((slide, idx) => {
                  const isActive = idx === activeSlideIndex;
                  return (
                    <div
                      key={slide.id}
                      aria-hidden={!isActive}
                      className={`absolute inset-0 transition-opacity duration-500 ease-out ${
                        isActive ? 'opacity-100 z-10' : 'opacity-0 z-0 pointer-events-none'
                      }`}
                    >
                      <img
                        src={slide.image}
                        alt={slide.alt}
                        className={`w-full h-full object-cover object-center transition-transform duration-700 ease-out ${
                          isActive ? 'scale-100' : 'scale-105'
                        }`}
                      />
                    </div>
                  );
                })}

                {/* Measured Contrast Scrim */}
                <div className="absolute inset-0 bg-gradient-to-t from-surface-container via-surface/30 to-surface/25 z-20 pointer-events-none" />

                {/* Top Synchronized Slide Tabs + Prev/Next Arrows */}
                <div className="absolute top-3.5 left-3.5 right-3.5 z-30 flex items-center justify-between gap-2">
                  <div
                    role="tablist"
                    aria-label="Studio Showcase Slides"
                    className="inline-flex items-center gap-1 p-1 rounded-md bg-surface/85 backdrop-blur-md border border-outline overflow-x-auto max-w-full"
                  >
                    {HERO_SLIDES.map((slide, idx) => {
                      const active = idx === activeSlideIndex;
                      return (
                        <button
                          key={slide.id}
                          role="tab"
                          type="button"
                          aria-selected={active}
                          onClick={() => handleSelectSlide(idx)}
                          className={`px-2.5 py-1 rounded text-label-sm font-label uppercase tracking-wider transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
                            active
                              ? 'bg-primary text-on-primary'
                              : 'text-on-surface-variant hover:text-on-surface'
                          }`}
                        >
                          {slide.num} {slide.label}
                        </button>
                      );
                    })}
                  </div>

                  <div className="hidden sm:flex items-center gap-1.5 shrink-0">
                    <button
                      type="button"
                      onClick={handlePrevSlide}
                      aria-label="Previous studio photo"
                      className="w-8 h-8 rounded-md bg-surface/85 backdrop-blur-md border border-outline text-on-surface hover:border-primary hover:text-primary flex items-center justify-center transition-colors cursor-pointer"
                    >
                      <ChevronLeft className="w-4 h-4" aria-hidden="true" />
                    </button>
                    <button
                      type="button"
                      onClick={handleNextSlide}
                      aria-label="Next studio photo"
                      className="w-8 h-8 rounded-md bg-surface/85 backdrop-blur-md border border-outline text-on-surface hover:border-primary hover:text-primary flex items-center justify-center transition-colors cursor-pointer"
                    >
                      <ChevronRight className="w-4 h-4" aria-hidden="true" />
                    </button>
                  </div>
                </div>

                {/* Synchronized Bottom Caption Overlay */}
                <div className="absolute bottom-0 left-0 right-0 z-30 p-5 md:p-6 flex items-end justify-between gap-4">
                  <div key={activeSlide.id} className="flex flex-col gap-1">
                    <span className="font-label text-label-sm text-primary uppercase tracking-widest">
                      {activeSlide.num} / 0{HERO_SLIDES.length} · {activeSlide.label}
                    </span>
                    <h2 className="font-headline text-headline-md md:text-headline-lg text-on-surface uppercase leading-tight">
                      {activeSlide.title}
                    </h2>
                    <p className="font-body text-body-sm text-on-surface-variant max-w-md">
                      {activeSlide.subtitle}
                    </p>
                  </div>
                </div>
              </div>

              {/* Clean Footer Strip Inside Showcase Card */}
              <div className="relative z-10 px-5 md:px-6 py-3.5 bg-surface-container border-t border-outline flex flex-wrap items-center justify-between gap-3">
                <div className="flex items-center gap-2 font-body text-body-sm text-on-surface-variant">
                  <MapPin className="w-4 h-4 text-primary shrink-0" aria-hidden="true" />
                  <span>Saket Flagship &amp; Bypass Studio · Mon–Sat 6:00 AM – 9:00 PM</span>
                </div>
                <a
                  href="#locations"
                  className="font-label text-label-sm text-primary hover:text-gold-hover uppercase tracking-wider inline-flex items-center gap-1 transition-colors whitespace-nowrap shrink-0"
                >
                  <span>Visit Studios</span>
                  <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                </a>
              </div>
            </TiltCard>
          </div>
        </div>
      </div>

      {/* Animated 4-Column Glassmorphic Stats Bar */}
      <div className="relative z-10 max-w-7xl mx-auto w-full px-gutter-md md:px-gutter-lg pb-gutter-lg">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-gutter-md px-gutter-lg py-5 rounded-lg bg-surface-container/80 backdrop-blur-md border border-outline">
          {HERO_STATS.map((stat, index) => (
            <div key={stat.label} className="flex flex-col gap-0.5">
              <span
                className={`font-headline text-headline-lg tabular-nums ${
                  stat.highlight ? 'text-primary' : 'text-on-surface'
                }`}
              >
                {statValues[index]}
              </span>
              <span className="font-label text-label-sm text-on-surface-variant uppercase">
                {stat.label}
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

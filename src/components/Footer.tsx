import React from 'react';
import { BRANCHES, IMAGES, STUDIO_TEL } from '../data/studioData';

export function Footer() {
  return (
    <footer className="bg-surface border-t border-outline pt-12 pb-24">
      <div className="max-w-7xl mx-auto px-gutter-md md:px-gutter-lg grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-gutter-xl">
        <div className="flex flex-col gap-gutter-md">
          <div className="flex items-center gap-3">
            <img
              src={IMAGES.logo}
              alt="Fit Republic Logo"
              className="w-12 h-12 rounded object-cover border border-outline-gold shrink-0"
            />
            <div>
              <p className="font-headline text-headline-md text-on-surface uppercase leading-none">
                FIT REPUBLIC
              </p>
              <p className="font-label text-label-sm text-primary uppercase mt-1">
                BY VINEET HURIA
              </p>
            </div>
          </div>
          <p className="font-body text-body-sm text-on-surface-variant">
            BE CONSISTENT. WORK HARD. DOMINATE. Indore&apos;s 4.9★ rated functional
            fitness &amp; transformation studio.
          </p>
        </div>

        {BRANCHES.map((branch) => (
          <div key={branch.id} className="flex flex-col gap-gutter-sm">
            <h3 className="font-headline text-headline-md text-on-surface uppercase">
              {branch.footerHeading}
            </h3>
            <p className="font-body text-body-sm text-on-surface-variant">
              {branch.footerAddress}
            </p>
            {branch.id === 'saket' ? (
              <a
                href={STUDIO_TEL}
                className="font-mono text-mono-md text-primary hover:text-gold-hover transition-colors w-fit"
              >
                {branch.footerMeta}
              </a>
            ) : (
              <p className="font-body text-body-sm text-on-surface-variant">
                {branch.footerMeta}
              </p>
            )}
          </div>
        ))}

        <div className="flex flex-col gap-gutter-sm">
          <h3 className="font-headline text-headline-md text-on-surface uppercase">
            Quick Links
          </h3>
          <nav className="flex flex-col gap-2 font-body text-body-sm text-on-surface-variant">
            <a href="#programs" className="hover:text-primary transition-colors w-fit">
              Training Programs
            </a>
            <a href="#calculator" className="hover:text-primary transition-colors w-fit">
              3D Goal Calculator
            </a>
            <a href="#arena" className="hover:text-primary transition-colors w-fit">
              Inside The Arena
            </a>
            <a href="#locations" className="hover:text-primary transition-colors w-fit">
              Indore Locations
            </a>
          </nav>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-gutter-md md:px-gutter-lg mt-10 pt-6 border-t border-outline flex flex-col sm:flex-row items-center justify-between gap-gutter-sm">
        <p className="font-body text-body-sm text-on-surface-variant">
          © 2026 Fit Republic by Vineet. All rights reserved.
        </p>
        <p className="font-label text-label-sm text-primary uppercase">
          4.9★ • 738+ GOOGLE REVIEWS
        </p>
      </div>
    </footer>
  );
}

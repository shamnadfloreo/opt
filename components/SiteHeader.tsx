'use client';

import Link from 'next/link';
import { useState } from 'react';
import { Menu, X } from 'lucide-react';
import { FLOREO_LOGO_DATA_URI } from '@/lib/trainings-data';

interface NavLinkItem {
  label: string;
  href: string;
  isRoute?: boolean;
  isActive?: boolean;
}

interface SiteHeaderProps {
  activeProgramme: 'opt' | 'pecs';
}

export function SiteHeader({ activeProgramme }: SiteHeaderProps) {
  const [mobileOpen, setMobileOpen] = useState(false);

  const navLinks: NavLinkItem[] =
    activeProgramme === 'opt'
      ? [
          { label: 'About OPT', href: '#about-opt' },
          { label: 'Programmes', href: '#upcoming-opt' },
          { label: 'Levels', href: '#levels' },
          { label: 'Trainer', href: '#trainer' },
          { label: 'PECS® Level 1', href: '/pecs', isRoute: true },
        ]
      : [
          { label: 'About PECS®', href: '#about-pecs' },
          { label: 'Upcoming', href: '#upcoming-pecs' },
          { label: 'Six Phases', href: '#phases' },
          { label: 'Trainers', href: '#trainers' },
          { label: 'OPT Trainings', href: '/', isRoute: true },
        ];

  const mobileLinks: NavLinkItem[] =
    activeProgramme === 'opt'
      ? [
          { label: 'About OPT', href: '#about-opt' },
          { label: 'Upcoming Programmes', href: '#upcoming-opt' },
          { label: 'OPT Levels', href: '#levels' },
          { label: 'Meet Your Trainer', href: '#trainer' },
          { label: 'What You Will Learn', href: '#learn' },
          { label: 'Previous Trainings', href: '#gallery' },
          { label: 'Switch to PECS® Level 1', href: '/pecs', isRoute: true },
        ]
      : [
          { label: 'About PECS®', href: '#about-pecs' },
          { label: 'Upcoming Training', href: '#upcoming-pecs' },
          { label: 'Six Phases of PECS®', href: '#phases' },
          { label: 'Meet the Trainers', href: '#trainers' },
          { label: 'Certification Pathway', href: '#pathway' },
          { label: 'Previous Trainings', href: '#gallery' },
          { label: 'Switch to OPT Trainings', href: '/', isRoute: true },
        ];

  const registerHref = activeProgramme === 'opt' ? '#upcoming-opt' : '#upcoming-pecs';

  return (
    <header className="sticky top-0 z-40 border-b border-light-outline-variant bg-bloom-white">
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-8 px-6 py-4 lg:px-8">
        {/* Zone 1: Brand Wordmark */}
        <Link
          href={activeProgramme === 'opt' ? '/' : '/pecs'}
          className="flex shrink-0 items-center py-1 whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-prime-gray"
          aria-label="Floreo Trainings Home"
        >
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={FLOREO_LOGO_DATA_URI}
            alt="Floreo"
            className="h-8 w-auto sm:h-9"
          />
        </Link>

        {/* Zone 2: Primary Navigation Links */}
        <nav
          aria-label="Primary navigation"
          className="hidden items-center gap-6 lg:flex"
        >
          {navLinks.map((item) =>
            item.isRoute ? (
              <Link
                key={item.href}
                href={item.href}
                className="whitespace-nowrap shrink-0 text-[15px] font-semibold text-primary-30 underline decoration-blossom-green decoration-2 underline-offset-4 transition-colors duration-150 hover:text-prime-gray"
              >
                {item.label}
              </Link>
            ) : (
              <a
                key={item.href}
                href={item.href}
                className="whitespace-nowrap shrink-0 text-[15px] font-semibold text-prime-gray transition-colors duration-150 hover:text-primary-30 hover:underline hover:decoration-blossom-green hover:underline-offset-4"
              >
                {item.label}
              </a>
            )
          )}
        </nav>

        {/* Zone 3: Single Primary Action + Mobile Menu Trigger */}
        <div className="flex shrink-0 items-center gap-2">
          <a
            href={registerHref}
            className="hidden whitespace-nowrap shrink-0 items-center justify-center rounded-full bg-blossom-green px-5 py-2.5 text-[15px] font-semibold text-on-blossom-green transition-colors duration-150 hover:bg-primary-90 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-prime-gray sm:inline-flex"
          >
            Register Now
          </a>

          <button
            type="button"
            aria-expanded={mobileOpen}
            aria-controls="mobile-nav-drawer"
            aria-label="Toggle navigation menu"
            onClick={() => setMobileOpen((prev) => !prev)}
            className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-light-outline-variant bg-light-surface-container-lowest text-prime-gray transition-colors duration-150 hover:bg-secondary-95 lg:hidden"
          >
            {mobileOpen ? (
              <X className="h-5 w-5" aria-hidden="true" />
            ) : (
              <Menu className="h-5 w-5" aria-hidden="true" />
            )}
          </button>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      {mobileOpen && (
        <div
          id="mobile-nav-drawer"
          className="border-t border-light-outline-variant bg-light-surface-container-lowest px-6 py-6 lg:hidden"
        >
          <nav aria-label="Mobile navigation" className="flex flex-col gap-3">
            {mobileLinks.map((item) =>
              item.isRoute ? (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={() => setMobileOpen(false)}
                  className="py-1.5 text-[15px] font-semibold text-primary-30 underline decoration-blossom-green decoration-2 underline-offset-4"
                >
                  {item.label}
                </Link>
              ) : (
                <a
                  key={item.href}
                  href={item.href}
                  onClick={() => setMobileOpen(false)}
                  className="py-1.5 text-[15px] font-semibold text-prime-gray hover:text-primary-30"
                >
                  {item.label}
                </a>
              )
            )}
            <a
              href="#enquiry"
              onClick={() => setMobileOpen(false)}
              className="mt-2 inline-flex items-center justify-center rounded-full bg-blossom-green px-6 py-3 text-[15px] font-semibold text-on-blossom-green"
            >
              Send Enquiry
            </a>
          </nav>
        </div>
      )}
    </header>
  );
}

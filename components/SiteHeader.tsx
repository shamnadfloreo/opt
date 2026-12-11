'use client';

import Link from 'next/link';
import { useState } from 'react';
import { Menu, X } from 'lucide-react';
import { FLOREO_LOGO_DATA_URI } from '@/lib/trainings-data';

interface NavLinkItem {
  label: string;
  href: string;
  isRoute?: boolean;
  isExternal?: boolean;
  isActive?: boolean;
}

interface SiteHeaderProps {
  activeProgramme: 'index' | 'opt' | 'pecs' | 'dir';
  onRegisterClick?: () => void;
}

export function SiteHeader({ activeProgramme, onRegisterClick }: SiteHeaderProps) {
  const [mobileOpen, setMobileOpen] = useState(false);

  const navLinks: NavLinkItem[] = [
    { label: 'Home', href: '/', isRoute: true, isActive: activeProgramme === 'index' },
    { label: 'About Us', href: 'https://floreo.in/about-us/', isExternal: true },
    { label: 'OPT', href: '/opt', isRoute: true, isActive: activeProgramme === 'opt' },
    { label: 'PECS®', href: '/pecs', isRoute: true, isActive: activeProgramme === 'pecs' },
    { label: 'DIR®', href: '/dir', isRoute: true, isActive: activeProgramme === 'dir' },
  ];

  const registerHref =
    activeProgramme === 'index'
      ? '#upcoming'
      : activeProgramme === 'opt'
        ? '#upcoming-opt'
        : activeProgramme === 'pecs'
          ? '#upcoming-pecs'
          : '#upcoming-dir';

  return (
    <header className="sticky top-0 z-40 border-b border-light-outline-variant bg-bloom-white">
      <div className="mx-auto flex max-w-[1440px] items-center justify-between gap-4 px-6 py-4 lg:gap-8 lg:px-8">
        {/* Zone 1: Brand Wordmark */}
        <Link
          href="/"
          className="mr-auto flex shrink-0 items-center py-1 whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-prime-gray"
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
                className={`whitespace-nowrap shrink-0 text-[15px] font-semibold transition-colors duration-150 hover:text-primary-30 ${
                  item.isActive
                    ? 'text-primary-30 underline decoration-blossom-green decoration-2 underline-offset-4'
                    : ''
                }`}
              >
                {item.label}
              </Link>
            ) : (
              <a
                key={item.href}
                href={item.href}
                target={item.isExternal ? '_blank' : undefined}
                rel={item.isExternal ? 'noopener noreferrer' : undefined}
                className="whitespace-nowrap shrink-0 text-[15px] font-semibold transition-colors duration-150 hover:text-primary-30"
              >
                {item.label}
              </a>
            )
          )}
        </nav>

        {/* Zone 3: Mobile Menu Trigger (first on mobile/tablet) + Primary Action */}
        <div className="flex shrink-0 items-center gap-3">
          <button
            type="button"
            aria-expanded={mobileOpen}
            aria-controls="mobile-nav-drawer"
            aria-label="Toggle navigation menu"
            onClick={() => setMobileOpen((prev) => !prev)}
            className="inline-flex h-11 w-11 items-center justify-center rounded-[10px] border border-light-outline-variant bg-light-surface-container-lowest transition-colors duration-150 hover:bg-secondary-95 lg:hidden"
          >
            {mobileOpen ? (
              <X className="h-5 w-5" aria-hidden="true" />
            ) : (
              <Menu className="h-5 w-5" aria-hidden="true" />
            )}
          </button>

          <div className="hidden sm:block">
            {onRegisterClick ? (
              <button
                type="button"
                onClick={onRegisterClick}
                className="ctaBtn whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-prime-gray"
              >
                Register Now
              </button>
            ) : (
              <a
                href={registerHref}
                className="ctaBtn whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-prime-gray"
              >
                Register Now
              </a>
            )}
          </div>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      {mobileOpen && (
        <div
          id="mobile-nav-drawer"
          className="border-t border-light-outline-variant bg-light-surface-container-lowest px-6 py-6 lg:hidden"
        >
          <nav aria-label="Mobile navigation" className="flex flex-col gap-3">
            {navLinks.map((item) =>
              item.isRoute ? (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={() => setMobileOpen(false)}
                  className={`py-1.5 text-[15px] font-semibold hover:text-primary-30 ${
                    item.isActive ? 'text-primary-30' : ''
                  }`}
                >
                  {item.label}
                </Link>
              ) : (
                <a
                  key={item.href}
                  href={item.href}
                  target={item.isExternal ? '_blank' : undefined}
                  rel={item.isExternal ? 'noopener noreferrer' : undefined}
                  onClick={() => setMobileOpen(false)}
                  className="py-1.5 text-[15px] font-semibold hover:text-primary-30"
                >
                  {item.label}
                </a>
              )
            )}
            {onRegisterClick ? (
              <button
                type="button"
                onClick={() => {
                  setMobileOpen(false);
                  onRegisterClick();
                }}
                className="mt-2 ctaBtn"
              >
                Register Now
              </button>
            ) : (
              <a
                href="#enquiry"
                onClick={() => setMobileOpen(false)}
                className="mt-2 ctaBtn"
              >
                Send Enquiry
              </a>
            )}
          </nav>
        </div>
      )}
    </header>
  );
}

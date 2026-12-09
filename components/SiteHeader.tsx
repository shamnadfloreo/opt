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
  activeProgramme: 'index' | 'opt' | 'pecs' | 'dir';
}

export function SiteHeader({ activeProgramme }: SiteHeaderProps) {
  const [mobileOpen, setMobileOpen] = useState(false);

  const navLinks: NavLinkItem[] =
    activeProgramme === 'index'
      ? [
        { label: 'Programmes', href: '#programmes' },
        { label: 'Upcoming', href: '#upcoming' },
        { label: 'OPT Trainings', href: '/opt', isRoute: true },
        { label: 'PECS®', href: '/pecs', isRoute: true },
        { label: 'DIR®', href: '/dir', isRoute: true },
      ]
      : activeProgramme === 'opt'
        ? [
          { label: 'Home', href: '/', isRoute: true },
          { label: 'About OPT', href: '#about-opt' },
          { label: 'OPT Trainings', href: '/opt', isRoute: true, isActive: true },
          { label: 'PECS®', href: '/pecs', isRoute: true },
          { label: 'DIR®', href: '/dir', isRoute: true },
        ]
        : activeProgramme === 'pecs'
          ? [
            { label: 'Home', href: '/', isRoute: true },
            { label: 'About PECS®', href: '#about-pecs' },
            { label: 'OPT Trainings', href: '/opt', isRoute: true },
            { label: 'PECS®', href: '/pecs', isRoute: true, isActive: true },
            { label: 'DIR®', href: '/dir', isRoute: true },
          ]
          : [
            { label: 'Home', href: '/', isRoute: true },
            { label: 'About DIR®', href: '#about-dir' },
            { label: 'OPT Trainings', href: '/opt', isRoute: true },
            { label: 'PECS®', href: '/pecs', isRoute: true },
            { label: 'DIR®', href: '/dir', isRoute: true, isActive: true },
          ];

  const mobileLinks: NavLinkItem[] =
    activeProgramme === 'index'
      ? [
        { label: 'Programmes', href: '#programmes' },
        { label: 'Upcoming Cohorts', href: '#upcoming' },
        { label: 'Faculty', href: '#faculty' },
        { label: 'Videos', href: '#videos' },
        { label: 'OPT Trainings', href: '/opt', isRoute: true },
        { label: 'PECS®', href: '/pecs', isRoute: true },
        { label: 'DIR®', href: '/dir', isRoute: true },
      ]
      : activeProgramme === 'opt'
        ? [
          { label: 'All Trainings', href: '/', isRoute: true },
          { label: 'About OPT', href: '#about-opt' },
          { label: 'Upcoming Programmes', href: '#upcoming-opt' },
          { label: 'OPT Levels', href: '#levels' },
          { label: 'OPT Trainings', href: '/opt', isRoute: true, isActive: true },
          { label: 'PECS®', href: '/pecs', isRoute: true },
          { label: 'DIR®', href: '/dir', isRoute: true },
        ]
        : activeProgramme === 'pecs'
          ? [
            { label: 'All Trainings', href: '/', isRoute: true },
            { label: 'About PECS®', href: '#about-pecs' },
            { label: 'Upcoming Training', href: '#upcoming-pecs' },
            { label: 'Six Phases of PECS®', href: '#phases' },
            { label: 'OPT Trainings', href: '/opt', isRoute: true },
            { label: 'PECS®', href: '/pecs', isRoute: true, isActive: true },
            { label: 'DIR®', href: '/dir', isRoute: true },
          ]
          : [
            { label: 'All Trainings', href: '/', isRoute: true },
            { label: 'About DIR®', href: '#about-dir' },
            { label: 'Upcoming Programmes', href: '#upcoming-dir' },
            { label: 'DIR® Levels', href: '#levels' },
            { label: 'OPT Trainings', href: '/opt', isRoute: true },
            { label: 'PECS®', href: '/pecs', isRoute: true },
            { label: 'DIR®', href: '/dir', isRoute: true, isActive: true },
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
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-8 px-6 py-4 lg:px-8">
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
          className="hidden items- gap-6 lg:flex"
        >
          {navLinks.map((item) =>
            item.isRoute ? (
              <Link
                key={item.href}
                href={item.href}
                className="whitespace-nowrap shrink-0 text-[15px] font-semibold "
              >
                {item.label}
              </Link>
            ) : (
              <a
                key={item.href}
                href={item.href}
                className="whitespace-nowrap shrink-0 text-[15px] font-semibold">
                {item.label}
              </a>
            )
          )}
        </nav>

        {/* Zone 3: Single Primary Action + Mobile Menu Trigger */}
        <div className="flex shrink-0 items-center gap-2">
          <div className="hidden sm:block">
            <a
              href={registerHref}
              className="ctaBtn whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-prime-gray"
            >
              Register Now
            </a>
          </div>

          <button
            type="button"
            aria-expanded={mobileOpen}
            aria-controls="mobile-nav-drawer"
            aria-label="Toggle navigation menu"
            onClick={() => setMobileOpen((prev) => !prev)}
            className="inline-flex h-11 w-11 items-center justify-center rounded-[10px] border border-light-outline-variant bg-light-surface-container-lowest  transition-colors duration-150 hover:bg-secondary-95 lg:hidden"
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
                  className="py-1.5 text-[15px] font-semibold text-primary-30 "
                >
                  {item.label}
                </Link>
              ) : (
                <a
                  key={item.href}
                  href={item.href}
                  onClick={() => setMobileOpen(false)}
                  className="py-1.5 text-[15px] font-semibold  hover:text-primary-30"
                >
                  {item.label}
                </a>
              )
            )}
            <a
              href="#enquiry"
              onClick={() => setMobileOpen(false)}
              className="mt-2 ctaBtn"
            >
              Send Enquiry
            </a>
          </nav>
        </div>
      )}
    </header>
  );
}

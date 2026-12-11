import Link from 'next/link';
import { FLOREO_CONTACT, FLOREO_LOGO_DATA_URI } from '@/lib/trainings-data';

interface SiteFooterProps {
  activeProgramme: 'index' | 'opt' | 'pecs' | 'dir';
}

export function SiteFooter({ activeProgramme }: SiteFooterProps) {
  const navItems: { label: string; href: string; isRoute?: boolean }[] =
    activeProgramme === 'index'
      ? [
          { label: 'All Trainings', href: '/', isRoute: true },
          { label: 'OPT – Oral Placement Therapy', href: '/opt', isRoute: true },
          { label: 'PECS® Level 1 Training', href: '/pecs', isRoute: true },
          { label: 'DIR® Training', href: '/dir', isRoute: true },
          { label: 'Upcoming Cohorts', href: '#upcoming' },
          { label: 'Enquiry & Registration', href: '#enquiry' },
        ]
      : activeProgramme === 'opt'
        ? [
            { label: 'All Trainings', href: '/', isRoute: true },
            { label: 'OPT – Oral Placement Therapy', href: '/opt', isRoute: true },
            { label: 'PECS® Level 1 Training', href: '/pecs', isRoute: true },
            { label: 'DIR® Training', href: '/dir', isRoute: true },
            { label: 'About OPT', href: '#about-opt' },
            { label: 'Upcoming Programmes', href: '#upcoming-opt' },
          ]
        : activeProgramme === 'pecs'
          ? [
              { label: 'All Trainings', href: '/', isRoute: true },
              { label: 'OPT – Oral Placement Therapy', href: '/opt', isRoute: true },
              { label: 'PECS® Level 1 Training', href: '/pecs', isRoute: true },
              { label: 'DIR® Training', href: '/dir', isRoute: true },
              { label: 'About PECS®', href: '#about-pecs' },
              { label: 'Upcoming Training', href: '#upcoming-pecs' },
            ]
          : [
              { label: 'All Trainings', href: '/', isRoute: true },
              { label: 'OPT – Oral Placement Therapy', href: '/opt', isRoute: true },
              { label: 'PECS® Level 1 Training', href: '/pecs', isRoute: true },
              { label: 'DIR® Training', href: '/dir', isRoute: true },
              { label: 'About DIR®', href: '#about-dir' },
              { label: 'Upcoming Programmes', href: '#upcoming-dir' },
            ];

  return (
    <footer className="bg-prime-gray py-16 text-on-prime-gray">
      <div className="mx-auto max-w-[1380px] px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-8 border-b border-secondary-20 pb-8 md:grid-cols-12">
          <div className="flex flex-col gap-4 md:col-span-5">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={FLOREO_LOGO_DATA_URI}
              alt="Floreo"
              className="h-9 w-auto self-start"
            />
            {activeProgramme === 'opt' ? (
              <>
                <p className="max-w-sm text-sm leading-relaxed text-secondary-90">
                  Floreo Trainings — Oral Placement Therapy &amp; International Clinical
                  Professional Development.
                </p>
                <p className="text-sm leading-relaxed text-secondary-90">
                  {FLOREO_CONTACT.address}
                </p>
              </>
            ) : (
              <>
                <p className="max-w-sm text-sm leading-relaxed text-secondary-90">
                  Floreo Trainings — PECS® Level 1 Foundation Training delivered in partnership with
                  Pyramid Educational Consultants.
                </p>
                <div>
                  <a
                    href="#enquiry"
                    className="ctaBtn w-fit"
                  >
                    Training Enquiry
                  </a>
                </div>
              </>
            )}
          </div>

          <div className="flex flex-col gap-2 md:col-span-3">
            <h4 className="text-base font-semibold text-bloom-white">Navigation</h4>
            {navItems.map((item) =>
              item.isRoute ? (
                <Link
                  key={item.href}
                  href={item.href}
                  className="text-sm text-secondary-90 transition-colors hover:text-blossom-green"
                >
                  {item.label}
                </Link>
              ) : (
                <a
                  key={item.href}
                  href={item.href}
                  className="text-sm text-secondary-90 transition-colors hover:text-blossom-green"
                >
                  {item.label}
                </a>
              )
            )}
          </div>

          <div className="flex flex-col gap-2 md:col-span-4">
            <h4 className="text-base font-semibold text-bloom-white">Contact &amp; Social</h4>
            <a
              href={`tel:${FLOREO_CONTACT.phone.replace(/\s+/g, '')}`}
              className="text-sm text-secondary-90 tabular-nums transition-colors hover:text-blossom-green"
            >
              {FLOREO_CONTACT.phone}
            </a>
            <a
              href={FLOREO_CONTACT.landlineHref}
              className="text-sm text-secondary-90 tabular-nums transition-colors hover:text-blossom-green"
            >
              {FLOREO_CONTACT.landline}
            </a>
            <a
              href={`mailto:${FLOREO_CONTACT.email}`}
              className="text-sm text-blossom-green hover:underline"
            >
              {FLOREO_CONTACT.email}
            </a>
            <div className="mt-1 flex items-center gap-4">
              <a
                href="#enquiry"
                className="text-[13px] font-semibold text-secondary-90 hover:text-blossom-green"
              >
                Instagram
              </a>
              <a
                href="#enquiry"
                className="text-[13px] font-semibold text-secondary-90 hover:text-blossom-green"
              >
                LinkedIn
              </a>
              <a
                href="#enquiry"
                className="text-[13px] font-semibold text-secondary-90 hover:text-blossom-green"
              >
                YouTube
              </a>
            </div>
          </div>
        </div>

        <div className="flex flex-col items-start justify-between gap-4 pt-6 sm:flex-row sm:items-center">
          <p className="text-sm text-secondary-90">
            Copyright © Floreo 2025. All Rights Reserved.
          </p>
          <p className="text-sm text-secondary-90">
            Where Every Seed of Potential is Nurtured to Flourish.
          </p>
        </div>
      </div>
    </footer>
  );
}

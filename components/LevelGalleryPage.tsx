'use client';

import Link from 'next/link';
import { ArrowLeft, Calendar, Images, MapPin, PlayCircle } from 'lucide-react';
import {
  PROGRAMME_GALLERY_DATA,
  type ProgrammeSlug,
} from '@/lib/trainings-data';
import { ResilientImage } from './ResilientImage';
import { SiteFooter } from './SiteFooter';
import { SiteHeader } from './SiteHeader';

interface LevelGalleryPageProps {
  programme: ProgrammeSlug;
  levelSlug: string;
}

export function LevelGalleryPage({
  programme,
  levelSlug,
}: LevelGalleryPageProps) {
  const programmeData = PROGRAMME_GALLERY_DATA[programme];
  const levelData = programmeData.levels.find((l) => l.slug === levelSlug);

  if (!levelData) {
    return null;
  }

  return (
    <div id="top" className="min-h-screen overflow-x-clip bg-bloom-white">
      <SiteHeader activeProgramme={programme} />

      <main>
        {/* HEADER BANNER */}
        <section className="bg-[#B2EAD3]/30 py-14">
          <div className="mx-auto max-w-[1380px] px-6 lg:px-8">
            <Link
              href={programmeData.backHref}
              className="mb-6 inline-flex items-center gap-2 text-[16px] font-semibold text-primary-30 hover:underline"
            >
              <ArrowLeft className="h-4 w-4" aria-hidden="true" />
              <span>Back to {programmeData.programmeName} Gallery</span>
            </Link>

            <p className="text-[16px] font-semibold text-primary-30">
              {programmeData.programmeName} · {levelData.subtitle}
            </p>
            <h1 className="mt-1 text-[36px] font-bold leading-[44px] tracking-[-0.5px] text-prime-gray md:text-[56px] md:leading-[64px]">
              {levelData.title} Gallery
            </h1>
            <p className="mt-3 max-w-2xl text-[20px] leading-[30px] text-light-on-surface-variant">
              {levelData.description}
            </p>
          </div>
        </section>

        {/* COHORT EVENTS CATEGORIZED BY DATE */}
        <section className="bg-[#FCF9EC] py-14">
          <div className="mx-auto max-w-[1380px] px-6 lg:px-8">
            <div className="mb-8 max-w-2xl">
              <p className="text-[16px] font-semibold text-primary-30">
                Cohorts by date &amp; city
              </p>
              <h2 className="mt-1 text-[36px] font-bold leading-[44px] tracking-[-0.5px]">
                {levelData.title} Previous Cohorts
              </h2>
            </div>

            {levelData.events.length === 0 ? (
              <div className="rounded-[10px] bg-[#B2EAD3] p-8 text-center">
                <p className="text-[20px] font-bold text-prime-gray">
                  Cohort galleries coming soon
                </p>
                <p className="mt-2 text-[18px] text-light-on-surface-variant">
                  Location galleries for {levelData.title} will be published here as
                  sessions are conducted.
                </p>
              </div>
            ) : (
              <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
                {levelData.events.map((event) => {
                  const eventHref = `/gallery/${programme}/${levelSlug}/${event.slug}`;
                  const videoCount = event.videos?.length ?? 0;

                  return (
                    <Link
                      key={event.id}
                      href={eventHref}
                      className="group flex h-full flex-col justify-between overflow-hidden rounded-[10px] bg-[#B2EAD3] text-left transition-shadow duration-150 hover:shadow-md focus-visible:outline-2 focus-visible:outline-prime-gray"
                    >
                      <div className="flex flex-1 flex-col">
                        <ResilientImage
                          src={event.coverImage}
                          alt={event.coverAlt}
                          containerClassName="aspect-[4/3] w-full shrink-0 overflow-hidden"
                          className="h-full w-full object-cover transition-transform duration-200 group-hover:scale-[1.02]"
                          sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                        />
                        <div className="flex flex-1 flex-col gap-3 p-6">
                          <div className="flex flex-wrap items-center gap-3 text-[16px] font-semibold text-primary-30">
                            <span className="inline-flex items-center gap-1.5">
                              <MapPin className="h-4 w-4" aria-hidden="true" />
                              {event.location}
                            </span>
                            <span className="inline-flex items-center gap-1.5">
                              <Calendar className="h-4 w-4" aria-hidden="true" />
                              {event.date}
                            </span>
                          </div>

                          <h3 className="text-[20px] font-bold leading-[28px]">
                            {event.title}
                          </h3>

                          <p className="text-[18px] leading-[26px] text-light-on-surface-variant">
                            {event.subtitle}
                          </p>
                        </div>
                      </div>

                      <div className="flex flex-wrap items-center justify-between gap-3 px-6 pb-6">
                        <div className="flex items-center gap-3 text-[16px] font-semibold text-primary-30">
                          <span className="inline-flex items-center gap-1.5">
                            <Images className="h-4 w-4" aria-hidden="true" />
                            {event.photoCount} Photos
                          </span>
                          {videoCount > 0 && (
                            <span className="inline-flex items-center gap-1.5">
                              <PlayCircle className="h-4 w-4" aria-hidden="true" />
                              {videoCount} Videos
                            </span>
                          )}
                        </div>
                        <span className="ctaBtn whitespace-nowrap shrink-0">
                          View Photos
                        </span>
                      </div>
                    </Link>
                  );
                })}
              </div>
            )}
          </div>
        </section>
      </main>

      <SiteFooter activeProgramme={programme} />
    </div>
  );
}


//  gallery page for a specific training or event this page contain mulitple level and places there is no image like gallery only redirection to gallery
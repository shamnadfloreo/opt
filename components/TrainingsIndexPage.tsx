'use client';

import Link from 'next/link';
import { useState } from 'react';
import { Play } from 'lucide-react';
import {
  DIR_COHORTS,
  DIR_FEATURED_VIDEO,
  DIR_GALLERY,
  DIR_TESTIMONIALS,
  DIR_TRAINER_VIDEO,
  DIR_VIDEOS,
  IMAGES,
  OPT_COHORTS,
  OPT_FEATURED_VIDEO,
  OPT_GALLERY,
  OPT_TESTIMONIALS,
  OPT_TRAINER_VIDEO,
  OPT_VIDEOS,
  PECS_FEATURED_VIDEO,
  PECS_GALLERY,
  PECS_TESTIMONIALS,
  PECS_TRAINERS,
  PECS_VIDEOS,
  type VideoItem,
} from '@/lib/trainings-data';
import { EnquiryModal } from './EnquiryModal';
import { EnquirySection } from './EnquirySection';
import { GalleryLightbox } from './GalleryLightbox';
import { HorizontalCarousel } from './HorizontalCarousel';
import { ResilientImage } from './ResilientImage';
import { SiteFooter } from './SiteFooter';
import { SiteHeader } from './SiteHeader';
import { VideoModal } from './VideoModal';

const COMBINED_VIDEOS: VideoItem[] = [
  OPT_FEATURED_VIDEO,
  PECS_FEATURED_VIDEO,
  DIR_FEATURED_VIDEO,
  ...OPT_VIDEOS,
  ...PECS_VIDEOS,
  ...DIR_VIDEOS,
];

const COMBINED_GALLERY = [
  OPT_GALLERY[0],
  OPT_GALLERY[1],
  PECS_GALLERY[0],
  PECS_GALLERY[1] ?? OPT_GALLERY[2],
  DIR_GALLERY[0],
  DIR_GALLERY[2] ?? OPT_GALLERY[3],
].filter(Boolean);

const COMBINED_TESTIMONIALS = [
  ...OPT_TESTIMONIALS.map((t) => ({ ...t, programme: 'OPT Training' })),
  ...PECS_TESTIMONIALS.map((t, i) => ({
    id: `pecs-t-${i}`,
    role: t.role,
    org: t.org,
    avatar: t.avatar,
    video: t.video,
    programme: 'PECS® Level 1',
  })),
  ...DIR_TESTIMONIALS.map((t) => ({ ...t, programme: 'DIR® Training' })),
];

export function TrainingsIndexPage() {
  const [activeVideo, setActiveVideo] = useState<VideoItem | null>(null);
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);
  const [selectedInterest, setSelectedInterest] = useState<string>('');
  const [isRegisterModalOpen, setIsRegisterModalOpen] = useState(false);

  function handleSelectCohortAction(interestValue: string) {
    setSelectedInterest(interestValue);
    setIsRegisterModalOpen(true);
  }

  return (
    <div id="top" className="min-h-screen overflow-x-clip bg-bloom-white">
      <SiteHeader
        activeProgramme="index"
        onRegisterClick={() => setIsRegisterModalOpen(true)}
      />

      <main>
        {/* SECTION 1: HERO */}
        <section className="relative isolate flex min-h-[700px] w-full flex-col overflow-hidden bg-[#B2EAD3]">
          {/* mobile */}
          <ResilientImage
            src={IMAGES.optHeroTrainerMobile}
            alt=""
            containerClassName="absolute inset-0 -z-20 h-full w-full md:hidden"
            sizes="100vw"
            priority
          />
          {/* upto mobile */}
          <ResilientImage
            src={IMAGES.optHeroTrainer}
            alt=""
            containerClassName="absolute inset-0 -z-20 hidden h-full w-full md:block"
            sizes="100vw"
            priority
          />

          {/* DESKTOP VIMEO VIDEO */}
          <div className="pointer-events-none absolute inset-0 -z-10 hidden overflow-hidden md:block">
            <iframe
              src="https://player.vimeo.com/video/1227670327?background=1&autoplay=1&loop=1&muted=1&autopause=0"
              className="pointer-events-none absolute left-1/2 top-1/2 h-[max(100%,56.25vw)] min-h-full w-[max(100%,177.78vh,1400px)] min-w-full -translate-x-1/2 -translate-y-1/2"
              allow="autoplay; fullscreen; picture-in-picture"
              title="Oral Placement Therapy Training"
              loading="eager"
            />
          </div>

          {/* gradiant tint */}
          <div className="pointer-events-none absolute inset-0 z-0 h-full w-full bg-gradient-to-r from-[#000000]/80 via-[#000000]/60 to-[#000000]/25" />

          <div className="relative z-10 flex flex-1 items-center">
            <div className="mx-auto w-full max-w-[1380px] px-6 py-14 lg:px-8">
              <div className="flex max-w-[700px] flex-col gap-3">
                <p className="text-[16px] font-semibold tracking-normal text-[#46bc96]">
                  Floreo international clinical trainings
                </p>
                <h1 className="text-[42px] font-bold leading-[1.12] tracking-[-0.5px] text-[#fcf9ec] text-balance md:text-[76px] md:leading-[84px] md:tracking-[-1px]">
                  India's Destination for Professional Excellence
                </h1>
                <p className="max-w-prose text-[20px] leading-[30px] text-[#f5e29e] text-pretty">
                  Learn from experts. Build skills. Shape your future.
                </p>
                <p className="text-[18px] font-bold tracking-wider text-[#46bc96] max-w-[450px]">
                  Official OPT (TalkTools®), PECS® (Pyramid) &amp; DIRFloortime® Programmes.
                </p>

                <div className="flex flex-col gap-4 pt-2">
                  {/* First row */}
                  <div className="flex gap-4">
                    <Link href="/opt" className="ctaBtn flex-1 text-center">
                      Explore OPT Trainings
                    </Link>

                    <Link href="/pecs" className="ctaBtn flex-1 text-center">
                      Explore PECS® Level 1
                    </Link>
                  </div>

                  {/* Second row */}
                  <div className="flex gap-4">
                    <Link href="/dir" className="ctaBtn flex-1 text-center">
                      Explore DIR® Training
                    </Link>

                    <button
                      type="button"
                      onClick={() => setIsRegisterModalOpen(true)}
                      className="ctaBtn flex-1 text-center !bg-[#f5e29e] !text-[#000000]"
                    >
                      Register Now
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* SECTION 2: OUR PROGRAMMES */}
        <section id="programmes" className="bg-[#FCF9EC] py-14">
          <div className="mx-auto max-w-[1380px] px-6 lg:px-8">
            <div className="mb-8 flex flex-col gap-2 md:flex-row md:items-end md:justify-between">
              <div className="max-w-2xl">
                <p className="text-[16px] font-semibold text-primary-30">
                  Training programmes
                </p>
                <h2 className="mt-1 text-[36px] font-bold leading-[44px] tracking-[-0.5px] text-balance">
                  Three Accredited Clinical Pathways
                </h2>
              </div>

            </div>

            <HorizontalCarousel
              leftLabel="Scroll programmes left"
              rightLabel="Scroll programmes right"
              paused={Boolean(activeVideo) || lightboxIndex !== null}
            >
              {/* OPT Programme Card */}
              <article className="flex w-[300px] shrink-0 snap-start flex-col justify-between overflow-hidden rounded-[10px] bg-[#B2EAD3] p-8 transition-shadow duration-150 hover:shadow-md sm:w-[340px] lg:w-[calc((100%-48px)/3)]">
                <div className="flex flex-col gap-5">
                  <div className="overflow-hidden rounded-[10px]">
                    <ResilientImage
                      src={IMAGES.optAboutTherapy}
                      alt="Speech-language pathologist demonstrating oral placement therapy tools"
                      containerClassName="aspect-[16/9] w-full"
                      sizes="(max-width: 1024px) 100vw, 50vw"
                    />
                  </div>
                  <div>
                    <p className="text-[16px] font-semibold text-primary-30">
                      TalkTools® Faculty · Monica Purdy
                    </p>
                    <h3 className="mt-1 text-[20px] font-bold leading-[28px]">
                      OPT – Oral Placement Therapy
                    </h3>
                    <p className="mt-2 text-[18px] leading-[28px] text-light-on-surface-variant">
                      Integrates tactile-proprioceptive input into structured clinical
                      hierarchies to build jaw, lip, and tongue stability for speech clarity
                      and safe feeding.and safe feeding.and safe feeding.and safe feeding.and safe feeding.and safe feeding.and safe feeding.
                    </p>
                  </div>
                  <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
                    <div className="rounded-[10px] bg-[#FCF9EC] px-4 py-1 text-[14px] font-semibold">
                      Speech-Language Pathologists
                    </div>
                    <div className="rounded-[10px] bg-[#FCF9EC] px-4 py-1 text-[14px] font-semibold">
                      Occupational &amp; Feeding Teams
                    </div>
                  </div>
                </div>
                <footer className="mt-6 flex flex-wrap items-center gap-3">
                  <Link href="/opt" className="ctaBtn whitespace-nowrap shrink-0">
                    View OPT Programme
                  </Link>
                  <button
                    type="button"
                    onClick={() => handleSelectCohortAction('OPT Level 1')}
                    className="ctaBtn whitespace-nowrap shrink-0"
                  >
                    Register for OPT
                  </button>
                </footer>
              </article>

              {/* PECS Programme Card */}
              <article className="flex w-[300px] shrink-0 snap-start flex-col justify-between overflow-hidden rounded-[10px] bg-[#B2EAD3] p-8 transition-shadow duration-150 hover:shadow-md sm:w-[340px] lg:w-[calc((100%-48px)/3)]">
                <div className="flex flex-col gap-5">
                  <div className="overflow-hidden rounded-[10px]">
                    <ResilientImage
                      src={IMAGES.pecsAboutCards}
                      alt="Picture Exchange Communication System binder and visual communication cards"
                      containerClassName="aspect-[16/9] w-full"
                      sizes="(max-width: 1024px) 100vw, 50vw"
                    />
                  </div>
                  <div>
                    <p className="text-[16px] font-semibold text-primary-30">
                      Pyramid Educational Consultants
                    </p>
                    <h3 className="mt-1 text-[20px] font-bold leading-[28px]">
                      PECS Level 1 Foundation
                    </h3>
                    <p className="mt-2 text-[18px] leading-[28px] text-light-on-surface-variant">
                      Grounded in the Pyramid Approach to Education, teaching the complete
                      six-phase protocol for spontaneous, functional communication across
                      home, school, and clinic.home, school, and clinic.Education, teaching the complete teaching the complete
                    </p>
                  </div>
                  <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
                    <div className="rounded-[10px] bg-[#FCF9EC] px-4 py-1 text-[14px] font-semibold">
                      Speech &amp; Language
                    </div>
                    <div className="rounded-[10px] bg-[#FCF9EC] px-4 py-1 text-[14px] font-semibold">
                      Special Educators &amp; Teams
                    </div>
                  </div>
                </div>
                <footer className="mt-6 flex flex-wrap items-center gap-3">
                  <Link href="/pecs" className="ctaBtn whitespace-nowrap shrink-0">
                    View PECS® Programme
                  </Link>
                  <button
                    type="button"
                    onClick={() => handleSelectCohortAction('PECS Level 1')}
                    className="ctaBtn whitespace-nowrap shrink-0"
                  >
                    Register for PECS®
                  </button>
                </footer>
              </article>

              {/* DIR Programme Card */}
              <article className="flex w-[300px] shrink-0 snap-start flex-col justify-between overflow-hidden rounded-[10px] bg-[#B2EAD3] p-8 transition-shadow duration-150 hover:shadow-md sm:w-[340px] lg:w-[calc((100%-48px)/3)]">
                <div className="flex flex-col gap-5">
                  <div className="overflow-hidden rounded-[10px]">
                    <ResilientImage
                      src={IMAGES.pecsHeroCommunication}
                      alt="Clinician supporting relationship-based developmental play in DIRFloortime"
                      containerClassName="aspect-[16/9] w-full"
                      sizes="(max-width: 1024px) 100vw, 33vw"
                    />
                  </div>
                  <div>
                    <p className="text-[16px] font-semibold text-primary-30">
                      International DIR® Faculty
                    </p>
                    <h3 className="mt-1 text-[20px] font-bold leading-[28px]">
                      DIR® – DIRFloortime® Training
                    </h3>
                    <p className="mt-2 text-[18px] leading-[28px] text-light-on-surface-variant">
                      Applies the Developmental, Individual-differences, and
                      Relationship-based model to nurture regulation, shared attention,
                      purposeful communication.and purposeful communication.purposeful communication.purposeful Individual-differences, and
                    </p>
                  </div>
                  <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
                    <div className="rounded-[10px] bg-[#FCF9EC] px-4 py-1 text-[14px] font-semibold">
                      Speech &amp; OT Clinicians
                    </div>
                    <div className="rounded-[10px] bg-[#FCF9EC] px-4 py-1 text-[14px] font-semibold">
                      Educators &amp; Child Teams
                    </div>
                  </div>
                </div>
                <footer className="mt-6 flex flex-wrap items-center gap-3">
                  <Link href="/dir" className="ctaBtn whitespace-nowrap shrink-0">
                    View DIR® Programme
                  </Link>
                  <button
                    type="button"
                    onClick={() => handleSelectCohortAction('DIR Foundation')}
                    className="ctaBtn whitespace-nowrap shrink-0"
                  >
                    Register for DIR®
                  </button>
                </footer>
              </article>
            </HorizontalCarousel>
          </div>
        </section>


        {/* SECTION 7: TESTIMONIALS */}
        <section id="testimonials" className="bg-secondary-20 py-14">
          <div className="mx-auto max-w-[1380px] px-6 lg:px-8">
            <div className="mb-8 max-w-2xl">
              <p className="text-[16px] font-semibold text-[#46bc74]">
                Participant testimonials
              </p>
              <h2 className="mt-1 text-[36px] font-bold leading-[44px] tracking-[-0.5px] text-[#fcf9ec]">
                What Our Participants Say
              </h2>
            </div>

            <HorizontalCarousel
              leftLabel="Previous testimonial"
              rightLabel="Next testimonial"
              paused={Boolean(activeVideo) || lightboxIndex !== null}
            >
              {COMBINED_TESTIMONIALS.map((item) => (
                <article
                  key={item.id}
                  className="flex w-full shrink-0 snap-start flex-col justify-between gap-6 rounded-[10px] bg-prime-gray p-8 sm:w-[calc((100%-24px)/2)] lg:w-[calc((100%-48px)/3)]"
                >
                  <div>
                    <p className="mb-3 text-[16px] font-semibold text-[#46bc74]">
                      {item.programme}
                    </p>
                    <button
                      type="button"
                      onClick={() => setActiveVideo(item.video)}
                      aria-label={`Play video testimonial from ${item.role}`}
                      className="group relative block w-full overflow-hidden rounded-[10px] text-left"
                    >
                      <ResilientImage
                        src={item.video.thumbnail}
                        alt={item.video.alt}
                        containerClassName="aspect-video w-full"
                        sizes="(max-width: 768px) 100vw, 33vw"
                      />
                      <div className="absolute inset-0 flex items-center justify-center">
                        <span className="inline-flex h-12 w-12 items-center justify-center rounded-full bg-blossom-green text-on-blossom-green shadow-md transition-transform duration-150 group-hover:scale-105">
                          <Play className="h-5 w-5 fill-current ml-0.5" aria-hidden="true" />
                        </span>
                      </div>
                    </button>
                  </div>
                  <footer className="flex items-center gap-4 pt-2">
                    <ResilientImage
                      src={item.avatar}
                      alt={item.role}
                      containerClassName="h-12 w-12 shrink-0 rounded-[10px]"
                      className="object-top"
                      sizes="48px"
                    />
                    <div>
                      <p className="text-[18px] text-[#fcf9ec] font-semibold">{item.role}</p>
                      <p className="text-[18px] text-[#46bc74]">
                        {item.org}
                      </p>
                    </div>
                  </footer>
                </article>
              ))}
            </HorizontalCarousel>
          </div>
        </section>

        {/* SECTION 3: UPCOMING COHORTS */}
        <section id="upcoming" className="bg-[#B2EAD3]/30 py-14">
          <div className="mx-auto max-w-[1380px] px-6 lg:px-8">
            <div className="mb-8 flex flex-col gap-2 md:flex-row md:items-end md:justify-between">
              <div className="max-w-2xl">
                <p className="text-[16px] font-semibold text-primary-30">
                  Upcoming programmes
                </p>
                <h2 className="mt-1 text-[36px] font-bold leading-[44px] tracking-[-0.5px]">
                  Upcoming OPT, PECS® &amp; DIR® Cohorts
                </h2>
              </div>

            </div>

            <HorizontalCarousel
              leftLabel="Scroll upcoming cohorts left"
              rightLabel="Scroll upcoming cohorts right"
              paused={Boolean(activeVideo) || lightboxIndex !== null}
            >
              {OPT_COHORTS.map((cohort) => (
                <article
                  key={cohort.id}
                  className="flex w-[300px] shrink-0 snap-start flex-col justify-between rounded-[10px] bg-[#FCF9EC] p-8 transition-shadow duration-150 hover:shadow-md sm:w-[340px] lg:w-[calc((100%-48px)/3)]"
                >
                  <div>
                    <header className="mb-5">
                      <div className="mb-2 flex flex-wrap items-center justify-between gap-2 text-xs">
                        <span className="font-semibold text-primary-30">
                          {cohort.badge}
                        </span>
                      </div>
                      <h3 className="text-[20px] font-bold leading-[28px]">
                        {cohort.title}
                      </h3>
                    </header>

                    <div className="mb-5 flex items-center gap-4 rounded-[10px] bg-bloom-white py-4">
                      <ResilientImage
                        src={cohort.trainerImage}
                        alt={cohort.trainerName}
                        containerClassName="h-12 w-12 shrink-0 rounded-[10px]"
                        className="object-top"
                        sizes="48px"
                      />
                      <div>
                        <p className="text-xs font-semibold text-light-on-surface-variant">
                          {cohort.trainerRole}
                        </p>
                        <p className="text-[18px] font-semibold">
                          {cohort.trainerName}
                        </p>
                      </div>
                    </div>

                    <dl className="mb-5 grid grid-cols-1 gap-3 py-2">
                      <div>
                        <dt className="text-xs font-semibold text-light-on-surface-variant">
                          Date &amp; Mode
                        </dt>
                        <dd className="text-[18px] font-semibold">
                          {cohort.date} · {cohort.mode}
                        </dd>
                      </div>
                      <div>
                        <dt className="text-xs font-semibold text-light-on-surface-variant">
                          Training Fee
                        </dt>
                        <dd className="text-[18px] font-semibold">{cohort.fee}</dd>
                      </div>
                    </dl>

                    <p className="mb-6 text-[18px] leading-[28px] text-light-on-surface-variant">
                      {cohort.description}
                    </p>
                  </div>

                  <footer className="flex flex-wrap items-center gap-2 pt-2">
                    <button
                      type="button"
                      onClick={() => handleSelectCohortAction(cohort.interestValue)}
                      className="ctaBtn whitespace-nowrap shrink-0"
                    >
                      Register Now
                    </button>
                    {/* <button
                      type="button"
                      onClick={() => handleSelectCohortAction(cohort.interestValue)}
                      className="ctaBtn whitespace-nowrap shrink-0"
                    >
                      Pay Now
                    </button> */}
                    <Link href={`/trainings/opt/${cohort.id}`} className="ctaBtn whitespace-nowrap shrink-0">
                      Details
                    </Link>
                  </footer>
                </article>
              ))}

              {/* PECS Level 1 Cohort Card */}
              <article className="flex w-[300px] shrink-0 snap-start flex-col justify-between rounded-[10px] bg-[#FCF9EC] p-8 transition-shadow duration-150 hover:shadow-md sm:w-[340px] lg:w-[calc((100%-48px)/3)]">
                <div>
                  <header className="mb-5">
                    <div className="mb-2 flex flex-wrap items-center justify-between gap-2 text-xs">
                      <span className="font-semibold text-primary-30">
                        PECS® Level 1
                      </span>

                    </div>
                    <h3 className="text-[20px] font-bold leading-[28px]">
                      PECS® Level 1 Foundation Training
                    </h3>
                  </header>

                  <div className="mb-5 flex items-center gap-4 rounded-[10px] bg-bloom-white p-4">
                    <ResilientImage
                      src={PECS_TRAINERS[0].image}
                      alt="Louise Maggs & Julia Hoffman"
                      containerClassName="h-12 w-12 shrink-0 rounded-full"
                      className="object-top"
                      sizes="48px"
                    />
                    <div>
                      <p className="text-xs font-semibold text-light-on-surface-variant">
                        Pyramid® Faculty
                      </p>
                      <p className="text-[18px] font-semibold">
                        Louise Maggs &amp; Julia Hoffman
                      </p>
                    </div>
                  </div>

                  <dl className="mb-5 grid grid-cols-1 gap-3 py-2">
                    <div>
                      <dt className="text-xs font-semibold text-light-on-surface-variant">
                        Date &amp; Mode
                      </dt>
                      <dd className="text-[18px] font-semibold">
                        Date TBA · Live Online
                      </dd>
                    </div>
                    <div>
                      <dt className="text-xs font-semibold text-light-on-surface-variant">
                        Training Fee
                      </dt>
                      <dd className="text-[18px] font-semibold">
                        Fee announced upon release
                      </dd>
                    </div>
                  </dl>

                  <p className="mb-6 text-[18px] leading-[28px] text-light-on-surface-variant">
                    Official Pyramid® curriculum covering all six phases of PECS®,
                    reinforcement principles, and practical team implementation.
                  </p>
                </div>

                <footer className="flex flex-wrap items-center gap-2 pt-2">
                  <button
                    type="button"
                    onClick={() => handleSelectCohortAction('PECS Level 1')}
                    className="ctaBtn whitespace-nowrap shrink-0"
                  >
                    Register Now
                  </button>
                  {/* <button
                    type="button"
                    onClick={() => handleSelectCohortAction('PECS Level 1')}
                    className="ctaBtn whitespace-nowrap shrink-0"
                  >
                    Pay Now
                  </button> */}
                  <Link href="/trainings/pecs/pecs-level-1" className="ctaBtn whitespace-nowrap shrink-0">
                    Details
                  </Link>
                </footer>
              </article>

              {/* DIR Foundation Cohort Card */}
              <article className="flex w-[300px] shrink-0 snap-start flex-col justify-between rounded-[10px] bg-[#FCF9EC] p-8 transition-shadow duration-150 hover:shadow-md sm:w-[340px] lg:w-[calc((100%-48px)/3)]">
                <div>
                  <header className="mb-5">
                    <div className="mb-2 flex flex-wrap items-center justify-between gap-2 text-xs">
                      <span className="font-semibold text-primary-30">
                        {DIR_COHORTS[0].badge}
                      </span>
                    </div>
                    <h3 className="text-[20px] font-bold leading-[28px]">
                      {DIR_COHORTS[0].title}
                    </h3>
                  </header>

                  <div className="mb-5 flex items-center gap-4 rounded-[10px] bg-bloom-white p-4">
                    <ResilientImage
                      src={DIR_COHORTS[0].trainerImage}
                      alt={DIR_COHORTS[0].trainerName}
                      containerClassName="h-12 w-12 shrink-0 rounded-full"
                      className="object-top"
                      sizes="48px"
                    />
                    <div>
                      <p className="text-xs font-semibold text-light-on-surface-variant">
                        {DIR_COHORTS[0].trainerRole}
                      </p>
                      <p className="text-[18px] font-semibold">
                        {DIR_COHORTS[0].trainerName}
                      </p>
                    </div>
                  </div>

                  <dl className="mb-5 grid grid-cols-1 gap-3 py-2">
                    <div>
                      <dt className="text-xs font-semibold text-light-on-surface-variant">
                        Date &amp; Mode
                      </dt>
                      <dd className="text-[18px] font-semibold">
                        {DIR_COHORTS[0].date} · {DIR_COHORTS[0].mode}
                      </dd>
                    </div>
                    <div>
                      <dt className="text-xs font-semibold text-light-on-surface-variant">
                        Training Fee
                      </dt>
                      <dd className="text-[18px] font-semibold">
                        {DIR_COHORTS[0].fee}
                      </dd>
                    </div>
                  </dl>

                  <p className="mb-6 text-[18px] leading-[28px] text-light-on-surface-variant">
                    {DIR_COHORTS[0].description}
                  </p>
                </div>

                <footer className="flex flex-wrap items-center gap-2 pt-2">
                  <button
                    type="button"
                    onClick={() => handleSelectCohortAction(DIR_COHORTS[0].interestValue)}
                    className="ctaBtn whitespace-nowrap shrink-0"
                  >
                    Register Now
                  </button>
                  <Link href={`/trainings/dir/${DIR_COHORTS[0].id}`} className="ctaBtn whitespace-nowrap shrink-0">
                    Details
                  </Link>
                </footer>
              </article>
            </HorizontalCarousel>
          </div>
        </section>

        {/* SECTION 4: INTERNATIONAL FACULTY */}
        <section id="faculty" className="bg-secondary-20 py-14 text-on-prime-gray">
          <div className="mx-auto max-w-[1380px] px-6 lg:px-8">
            <div className="mb-8 max-w-2xl">
              <p className="text-[16px] font-semibold text-blossom-green">
                International faculty
              </p>
              <h2 className="mt-1 text-[36px] font-bold leading-[44px] tracking-[-0.5px] text-bloom-white">
                Learn from Accredited Global Trainers
              </h2>
            </div>

            <HorizontalCarousel
              leftLabel="Scroll faculty left"
              rightLabel="Scroll faculty right"
              paused={Boolean(activeVideo) || lightboxIndex !== null}
            >
              {/* Monica Purdy */}
              <article className="flex w-[290px] shrink-0 snap-start flex-col justify-between gap-6 rounded-[10px] bg-prime-gray p-6 sm:w-[330px] lg:w-[calc((100%-48px)/3)]">
                <div className="flex flex-col gap-4">
                  <ResilientImage
                    src={IMAGES.trainerMonicaPurdy}
                    alt="Monica Purdy, TalkTools Faculty Trainer"
                    containerClassName="aspect-[4/3] w-full rounded-[10px]"
                    className="object-top"
                    sizes="(max-width: 1024px) 100vw, 33vw"
                  />
                  <div>
                    <h3 className="text-[20px] font-bold text-bloom-white">
                      Monica Purdy
                    </h3>
                    <p className="text-[18px] font-semibold text-blossom-green">
                      TalkTools® Faculty Trainer · OPT
                    </p>
                    <p className="mt-2 text-[18px] leading-[26px] text-secondary-90">
                      Leads Floreo Trainings&apos; Oral Placement Therapy cohorts with
                      structured, practical OPT instruction.
                    </p>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => setActiveVideo(OPT_TRAINER_VIDEO)}
                  className="flex items-center justify-between gap-3 rounded-[10px] bg-secondary-20 p-4 text-left"
                >
                  <div className="flex items-center gap-3">
                    <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-blossom-green text-on-blossom-green">
                      <Play className="h-5 w-5 fill-current ml-0.5" aria-hidden="true" />
                    </span>
                    <span className="text-[18px] font-semibold text-bloom-white">
                      Watch OPT Intro
                    </span>
                  </div>
                </button>
              </article>

              {/* Louise Maggs & Julia Hoffman */}
              {PECS_TRAINERS.map((trainer) => (
                <article
                  key={trainer.name}
                  className="flex w-[290px] shrink-0 snap-start flex-col justify-between gap-6 rounded-[10px] bg-prime-gray p-6 sm:w-[330px] lg:w-[calc((100%-48px)/3)]"
                >
                  <div className="flex flex-col gap-4">
                    <ResilientImage
                      src={trainer.image}
                      alt={trainer.alt}
                      containerClassName="aspect-[4/3] w-full rounded-[10px]"
                      className="object-top"
                      sizes="(max-width: 1024px) 100vw, 33vw"
                    />
                    <div>
                      <h3 className="text-[20px] font-bold text-bloom-white">
                        {trainer.name}
                      </h3>
                      <p className="text-[18px] font-semibold text-blossom-green">
                        {trainer.shortRole} · PECS®
                      </p>
                      <p className="mt-2 text-[18px] leading-[26px] text-secondary-90">
                        {trainer.bio}
                      </p>
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={() => setActiveVideo(trainer.video)}
                    className="flex items-center justify-between gap-3 rounded-[10px] bg-secondary-20 p-4 text-left"
                  >
                    <div className="flex items-center gap-3">
                      <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-blossom-green text-on-blossom-green">
                        <Play className="h-5 w-5 fill-current ml-0.5" aria-hidden="true" />
                      </span>
                      <span className="text-[18px] font-semibold text-bloom-white">
                        Watch PECS® Intro
                      </span>
                    </div>
                  </button>
                </article>
              ))}

              {/* DIR Faculty */}
              <article className="flex w-[290px] shrink-0 snap-start flex-col justify-between gap-6 rounded-[10px] bg-prime-gray p-6 sm:w-[330px] lg:w-[calc((100%-48px)/3)]">
                <div className="flex flex-col gap-4">
                  <ResilientImage
                    src={IMAGES.optAboutTherapy}
                    alt="DIRFloortime International Faculty"
                    containerClassName="aspect-[4/3] w-full rounded-[10px]"
                    className="object-top"
                    sizes="(max-width: 1024px) 100vw, 25vw"
                  />
                  <div>
                    <h3 className="text-[20px] font-bold text-bloom-white">
                      Accredited DIR® Faculty
                    </h3>
                    <p className="text-[18px] font-semibold text-blossom-green">
                      DIRFloortime® · Relationship-Based
                    </p>
                    <p className="mt-2 text-[18px] leading-[26px] text-secondary-90">
                      Guides clinicians and educators through developmental capacities,
                      sensory profiling, and practical Floortime® mentoring.
                    </p>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => setActiveVideo(DIR_TRAINER_VIDEO)}
                  className="flex items-center justify-between gap-3 rounded-[10px] bg-secondary-20 p-4 text-left"
                >
                  <div className="flex items-center gap-3">
                    <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-blossom-green text-on-blossom-green">
                      <Play className="h-5 w-5 fill-current ml-0.5" aria-hidden="true" />
                    </span>
                    <span className="text-[18px] font-semibold text-bloom-white">
                      Watch DIR® Intro
                    </span>
                  </div>
                </button>
              </article>
            </HorizontalCarousel>
          </div>
        </section>

        {/* SECTION 5: WATCH TRAININGS IN ACTION */}
        <section id="videos" className="bg-[#B2EAD3]/30 py-14">
          <div className="mx-auto max-w-[1380px] px-6 lg:px-8">
            <div className="mb-8 max-w-2xl">
              <p className="text-[16px] font-semibold text-primary-30">
                Watch trainings in action
              </p>
              <h2 className="mt-1 text-[36px] font-bold leading-[44px] tracking-[-0.5px]">
                Experience OPT, PECS® &amp; DIR® Sessions
              </h2>
            </div>

            <HorizontalCarousel
              leftLabel="Scroll videos left"
              rightLabel="Scroll videos right"
              paused={Boolean(activeVideo) || lightboxIndex !== null}
              autoScrollMs={4000}
              stepPx={312}
              gapClassName="gap-3"
            >
              {COMBINED_VIDEOS.map((video) => (
                <button
                  key={video.id}
                  type="button"
                  onClick={() => setActiveVideo(video)}
                  // className="group flex w-[280px] shrink-0 snap-start flex-col overflow-hidden rounded-[10px] bg-[#FCF9EC] text-left transition-shadow duration-150 hover:shadow-md sm:w-[294px]"
                  className="group flex w-[280px] shrink-0 snap-start flex-col overflow-hidden rounded-[10px] bg-[#FCF9EC] text-left transition-shadow duration-150 hover:shadow-md sm:w-[calc((100%-36px)/4)]"

                >
                  <div className="relative w-full">
                    <ResilientImage
                      src={video.thumbnail}
                      alt={video.alt}
                      containerClassName="aspect-video w-full"
                      sizes="(max-width: 640px) 280px, 300px"
                    />
                    <div className="absolute inset-0 flex items-center justify-center bg-prime-gray/30">
                      <span className="inline-flex h-11 w-11 items-center justify-center rounded-full bg-blossom-green text-on-blossom-green transition-transform duration-150 group-hover:scale-105">
                        <Play className="h-5 w-5 fill-current ml-0.5" aria-hidden="true" />
                      </span>
                    </div>
                  </div>
                  <div className="flex flex-1 flex-col gap-1 p-4">
                    <p className="text-[20px] font-bold">{video.shortTitle}</p>
                    <p className="text-[18px] leading-[26px] text-light-on-surface-variant">
                      {video.caption}
                    </p>
                  </div>
                </button>
              ))}
            </HorizontalCarousel>
          </div>
        </section>

        {/* SECTION 6: PREVIOUS TRAININGS GALLERY */}
        <section id="gallery" className="bg-[#FCF9EC] py-14">
          <div className="mx-auto max-w-[1380px] px-6 lg:px-8">
            <div className="mb-8 flex flex-col gap-2 md:flex-row md:items-end md:justify-between">
              <div className="max-w-2xl">
                <p className="text-[16px] font-semibold text-primary-30">
                  Previous trainings
                </p>
                <h2 className="mt-1 text-[36px] font-bold leading-[44px] tracking-[-0.5px]">
                  Moments from Our Previous Cohorts
                </h2>
              </div>
            </div>
            

            <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
              {[
                {
                  title: 'OPT Training Gallery',
                  subtitle: 'OPT Level 1 & Level 2 Cohorts',
                  image: OPT_GALLERY[0].src,
                  alt: OPT_GALLERY[0].alt,
                  href: '/opt#gallery',
                },
                {
                  title: 'PECS® Training Gallery',
                  subtitle: 'PECS® Level 1 & Level 2 Cohorts',
                  image: PECS_GALLERY[1].src,
                  alt: PECS_GALLERY[0].alt,
                  href: '/pecs#gallery',
                },
                {
                  title: 'DIR® Training Gallery',
                  subtitle: 'DIR® 101 & 201 Cohorts',
                  image: DIR_GALLERY[3].src,
                  alt: DIR_GALLERY[0].alt,
                  href: '/dir#gallery',
                },
              ].map((card) => (
                <Link
                  key={card.href}
                  href={card.href}
                  className="group flex h-full flex-col overflow-hidden rounded-[10px] bg-[#B2EAD3] text-left transition-shadow duration-150 hover:shadow-md focus-visible:outline-2 focus-visible:outline-prime-gray"
                >
                  <ResilientImage
                    src={card.image}
                    alt={card.alt}
                    containerClassName="aspect-square w-full shrink-0 overflow-hidden"
                    className="h-full w-full object-cover transition-transform duration-200 group-hover:scale-[1.02]"
                    sizes="(max-width: 768px) 100vw, 33vw"
                  />
                  <div className="flex flex-1 flex-col justify-between gap-4 p-6">
                    <div>
                      <p className="text-[20px] font-bold">{card.title}</p>
                      <p className="mt-1 text-[18px] text-light-on-surface-variant">
                        {card.subtitle}
                      </p>
                    </div>
                    <span className="ctaBtn w-fit">Explore Gallery</span>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </section>


              
        {/* SECTION 8: ENQUIRY & REGISTRATION */}
        <EnquirySection
          programme="GENERAL"
          heading="Ready to Register or Enquire?"
          description="Connect with the Floreo Trainings team to register for OPT, PECS® Level 1, or DIR® Training, request cohort schedules, or arrange group training for your clinical team."
          interestOptions={[
            'OPT Level 1',
            'Other OPT Levels',
            'PECS Level 1',
            'Future PECS Training',
            'DIR Foundation',
            'Other DIR Levels',
            'General Enquiry',
          ]}
          selectedInterest={selectedInterest}
          onInterestChange={setSelectedInterest}
          surfaceVariant="white"
        />
      </main>

      <SiteFooter activeProgramme="index" />

      <VideoModal video={activeVideo} onClose={() => setActiveVideo(null)} />
      <EnquiryModal
        isOpen={isRegisterModalOpen}
        onClose={() => setIsRegisterModalOpen(false)}
        programme="GENERAL"
        title="Register for Floreo Trainings"
        interestOptions={[
          'OPT Level 1',
          'Other OPT Levels',
          'PECS Level 1',
          'Future PECS Training',
          'DIR Foundation',
          'Other DIR Levels',
          'General Enquiry',
        ]}
        selectedInterest={selectedInterest}
        onInterestChange={setSelectedInterest}
      />
      <GalleryLightbox
        items={COMBINED_GALLERY}
        activeIndex={lightboxIndex}
        onSelectIndex={setLightboxIndex}
        onClose={() => setLightboxIndex(null)}
      />
    </div>
  );
}

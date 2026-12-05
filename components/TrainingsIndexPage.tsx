'use client';

import Link from 'next/link';
import { useEffect, useRef, useState } from 'react';
import { ArrowLeft, ArrowRight, Play } from 'lucide-react';
import {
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
import { EnquirySection } from './EnquirySection';
import { GalleryLightbox } from './GalleryLightbox';
import { ResilientImage } from './ResilientImage';
import { SiteFooter } from './SiteFooter';
import { SiteHeader } from './SiteHeader';
import { VideoModal } from './VideoModal';

const COMBINED_VIDEOS: VideoItem[] = [
  OPT_FEATURED_VIDEO,
  PECS_FEATURED_VIDEO,
  ...OPT_VIDEOS,
  ...PECS_VIDEOS,
];

const COMBINED_GALLERY = [
  OPT_GALLERY[0],
  OPT_GALLERY[1],
  OPT_GALLERY[2],
  PECS_GALLERY[0],
  PECS_GALLERY[1] ?? OPT_GALLERY[3],
  PECS_GALLERY[2] ?? OPT_GALLERY[4],
].filter(Boolean);

const COMBINED_TESTIMONIALS = [
  ...OPT_TESTIMONIALS.map((t) => ({ ...t, programme: 'OPT Training' })),
  ...PECS_TESTIMONIALS.map((t, i) => ({
    id: `pecs-t-${i}`,
    quote: t.quote,
    role: t.role,
    org: t.org,
    avatar: t.avatar,
    programme: 'PECS® Level 1',
  })),
];

export function TrainingsIndexPage() {
  const [activeVideo, setActiveVideo] = useState<VideoItem | null>(null);
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);
  const [selectedInterest, setSelectedInterest] = useState<string>('');
  const [testimonialOffset, setTestimonialOffset] = useState<number>(0);
  const [isVideoPaused, setIsVideoPaused] = useState<boolean>(false);
  const videoScrollRef = useRef<HTMLDivElement | null>(null);

  const visibleTestimonials = [0, 1, 2].map(
    (offset) =>
      COMBINED_TESTIMONIALS[
      (testimonialOffset + offset) % COMBINED_TESTIMONIALS.length
      ]
  );

  function handleSelectCohortAction(interestValue: string) {
    setSelectedInterest(interestValue);
    const el = document.getElementById('enquiry');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  }

  function scrollVideos(direction: 'left' | 'right') {
    const container = videoScrollRef.current;
    if (!container) return;
    const step = 312;
    if (direction === 'right') {
      const atEnd =
        container.scrollLeft + container.clientWidth >= container.scrollWidth - 8;
      if (atEnd) {
        container.scrollTo({ left: 0, behavior: 'smooth' });
      } else {
        container.scrollBy({ left: step, behavior: 'smooth' });
      }
    } else if (container.scrollLeft <= 8) {
      container.scrollTo({ left: container.scrollWidth, behavior: 'smooth' });
    } else {
      container.scrollBy({ left: -step, behavior: 'smooth' });
    }
  }

  useEffect(() => {
    if (isVideoPaused || activeVideo) return;
    const timer = window.setInterval(() => {
      scrollVideos('right');
    }, 4000);
    return () => window.clearInterval(timer);
  }, [isVideoPaused, activeVideo]);

  return (
    <div id="top" className="min-h-screen bg-bloom-white">
      <SiteHeader activeProgramme="index" />

      <main>
        {/* SECTION 1: HERO */}
        <section className="relative isolate flex min-h-[700px] w-full flex-col overflow-hidden bg-[#B2EAD3]">
          <ResilientImage
            src={IMAGES.optHeroTrainerMobile}
            alt=""
            containerClassName="absolute inset-0 -z-20 h-full w-full md:hidden"
            sizes="100vw"
            priority
          />
          <ResilientImage
            src={IMAGES.optHeroTrainer}
            alt=""
            containerClassName="absolute inset-0 -z-20 hidden h-full w-full md:block"
            sizes="100vw"
            priority
          />
          <div className="absolute inset-0 -z-10 bg-gradient-to-r from-[#B2EAD3]/95 via-[#B2EAD3]/80 to-[#B2EAD3]/25" />

          <div className="relative z-10 flex flex-1 items-center">
            <div className="mx-auto w-full max-w-7xl px-6 py-14 lg:px-8">
              <div className="flex max-w-[700px] flex-col gap-3">
                <p className="text-[16px] font-semibold tracking-normal text-primary-30">
                  Floreo international clinical trainings
                </p>
                <h1 className="text-[42px] font-bold leading-[1.12] tracking-[-0.5px] text-prime-gray text-balance md:text-[76px] md:leading-[84px] md:tracking-[-1px]">
                  Empowering Clinicians. Transforming Communication.
                </h1>
                <p className="text-[20px] font-bold tracking-wider text-primary-30">
                  Official OPT (TalkTools®) &amp; PECS® (Pyramid) Programmes.
                </p>
                <p className="max-w-prose text-[20px] leading-[30px] text-light-on-surface-variant text-pretty">
                  Advance your clinical practice through accredited Oral Placement Therapy
                  and Picture Exchange Communication System training led by international
                  faculty.
                </p>
                <div className="flex flex-wrap items-center gap-4 pt-2">
                  <Link href="/opt" className="ctaBtn">
                    Explore OPT Trainings
                  </Link>
                  <Link href="/pecs" className="ctaBtn">
                    Explore PECS® Level 1
                  </Link>
                  <a href="#upcoming" className="ctaBtn">
                    Register Now
                  </a>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* SECTION 2: OUR PROGRAMMES */}
        <section id="programmes" className="bg-[#FCF9EC] py-14">
          <div className="mx-auto max-w-7xl px-6 lg:px-8">
            <div className="mb-8 flex flex-col gap-2 md:flex-row md:items-end md:justify-between">
              <div className="max-w-2xl">
                <p className="text-[16px] font-semibold text-primary-30">
                  Training programmes
                </p>
                <h2 className="mt-1 text-[36px] font-bold leading-[44px] tracking-[-0.5px] text-balance">
                  Two Accredited Clinical Pathways
                </h2>
              </div>

            </div>

            <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
              {/* OPT Programme Card */}
              <article className="flex h-full flex-col justify-between overflow-hidden rounded-[10px] bg-[#B2EAD3] p-8 transition-shadow duration-150 hover:shadow-md">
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
                      and safe feeding.
                    </p>
                  </div>
                  <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
                    <div className="rounded-[10px] bg-[#FCF9EC] px-4 py-2.5 text-[18px] font-semibold">
                      Speech-Language Pathologists
                    </div>
                    <div className="rounded-[10px] bg-[#FCF9EC] px-4 py-2.5 text-[18px] font-semibold">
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
              <article className="flex h-full flex-col justify-between overflow-hidden rounded-[10px] bg-[#B2EAD3] p-8 transition-shadow duration-150 hover:shadow-md">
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
                      Pyramid Educational Consultants · Official Collaboration
                    </p>
                    <h3 className="mt-1 text-[20px] font-bold leading-[28px]">
                      PECS® Level 1 Foundation Training
                    </h3>
                    <p className="mt-2 text-[18px] leading-[28px] text-light-on-surface-variant">
                      Grounded in the Pyramid Approach to Education, teaching the complete
                      six-phase protocol for spontaneous, functional communication across
                      home, school, and clinic.
                    </p>
                  </div>
                  <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
                    <div className="rounded-[10px] bg-[#FCF9EC] px-4 py-2.5 text-[18px] font-semibold">
                      Speech &amp; Language Clinicians
                    </div>
                    <div className="rounded-[10px] bg-[#FCF9EC] px-4 py-2.5 text-[18px] font-semibold">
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
            </div>
          </div>
        </section>

        {/* SECTION 3: UPCOMING COHORTS */}
        <section id="upcoming" className="bg-[#B2EAD3] py-14">
          <div className="mx-auto max-w-7xl px-6 lg:px-8">
            <div className="mb-8 flex flex-col gap-2 md:flex-row md:items-end md:justify-between">
              <div className="max-w-2xl">
                <p className="text-[16px] font-semibold text-primary-30">
                  Upcoming programmes
                </p>
                <h2 className="mt-1 text-[36px] font-bold leading-[44px] tracking-[-0.5px]">
                  Upcoming OPT &amp; PECS® Cohorts
                </h2>
              </div>

            </div>

            <div className="grid grid-cols-1 items-stretch gap-6 lg:grid-cols-3">
              {OPT_COHORTS.map((cohort) => (
                <article
                  key={cohort.id}
                  className="flex h-full flex-col justify-between rounded-[10px] bg-[#FCF9EC] p-8 transition-shadow duration-150 hover:shadow-md"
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

                    <div className="mb-5 flex items-center gap-4 rounded-[10px] bg-bloom-white p-4">
                      <ResilientImage
                        src={cohort.trainerImage}
                        alt={cohort.trainerName}
                        containerClassName="h-12 w-12 shrink-0 rounded-full"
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
                    <button
                      type="button"
                      onClick={() => handleSelectCohortAction(cohort.interestValue)}
                      className="ctaBtn whitespace-nowrap shrink-0"
                    >
                      Pay Now
                    </button>
                    <Link href="/opt" className="ctaBtn whitespace-nowrap shrink-0">
                      Details
                    </Link>
                  </footer>
                </article>
              ))}

              {/* PECS Level 1 Cohort Card */}
              <article className="flex h-full flex-col justify-between rounded-[10px] bg-[#FCF9EC] p-8 transition-shadow duration-150 hover:shadow-md">
                <div>
                  <header className="mb-5">
                    <div className="mb-2 flex flex-wrap items-center justify-between gap-2 text-xs">
                      <span className="font-semibold text-primary-30">
                        PECS® Level 1
                      </span>
                      <span className="font-mono text-sm text-light-on-surface-variant tabular-nums">
                        Dates TBA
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
                  <button
                    type="button"
                    onClick={() => handleSelectCohortAction('PECS Level 1')}
                    className="ctaBtn whitespace-nowrap shrink-0"
                  >
                    Pay Now
                  </button>
                  <Link href="/pecs" className="ctaBtn whitespace-nowrap shrink-0">
                    Details
                  </Link>
                </footer>
              </article>
            </div>
          </div>
        </section>

        {/* SECTION 4: INTERNATIONAL FACULTY */}
        <section id="faculty" className="bg-prime-gray py-14 text-on-prime-gray">
          <div className="mx-auto max-w-7xl px-6 lg:px-8">
            <div className="mb-8 max-w-2xl">
              <p className="text-[16px] font-semibold text-blossom-green">
                International faculty
              </p>
              <h2 className="mt-1 text-[36px] font-bold leading-[44px] tracking-[-0.5px] text-bloom-white">
                Learn from Accredited Global Trainers
              </h2>
            </div>

            <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
              {/* Monica Purdy */}
              <article className="flex flex-col justify-between gap-6 rounded-[10px] bg-secondary-20 p-6">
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
                  className="flex items-center justify-between gap-3 rounded-[10px] bg-prime-gray p-4 text-left"
                >
                  <div className="flex items-center gap-3">
                    <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-blossom-green text-on-blossom-green">
                      <Play className="h-5 w-5 fill-current ml-0.5" aria-hidden="true" />
                    </span>
                    <span className="text-[18px] font-semibold text-bloom-white">
                      Watch OPT Intro
                    </span>
                  </div>
                  <span className="font-mono text-sm text-blossom-green tabular-nums">
                    {OPT_TRAINER_VIDEO.duration}
                  </span>
                </button>
              </article>

              {/* Louise Maggs & Julia Hoffman */}
              {PECS_TRAINERS.map((trainer) => (
                <article
                  key={trainer.name}
                  className="flex flex-col justify-between gap-6 rounded-[10px] bg-secondary-20 p-6"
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
                    className="flex items-center justify-between gap-3 rounded-[10px] bg-prime-gray p-4 text-left"
                  >
                    <div className="flex items-center gap-3">
                      <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-blossom-green text-on-blossom-green">
                        <Play className="h-5 w-5 fill-current ml-0.5" aria-hidden="true" />
                      </span>
                      <span className="text-[18px] font-semibold text-bloom-white">
                        Watch PECS® Intro
                      </span>
                    </div>
                    <span className="font-mono text-sm text-blossom-green tabular-nums">
                      {trainer.video.duration}
                    </span>
                  </button>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* SECTION 5: WATCH TRAININGS IN ACTION */}
        <section id="videos" className="bg-[#B2EAD3] py-14">
          <div className="mx-auto max-w-7xl px-6 lg:px-8">
            <div className="mb-8 max-w-2xl">
              <p className="text-[16px] font-semibold text-primary-30">
                Watch trainings in action
              </p>
              <h2 className="mt-1 text-[36px] font-bold leading-[44px] tracking-[-0.5px]">
                Experience OPT &amp; PECS® Sessions
              </h2>
            </div>

            <div
              className="relative"
              onMouseEnter={() => setIsVideoPaused(true)}
              onMouseLeave={() => setIsVideoPaused(false)}
            >
              <button
                type="button"
                aria-label="Scroll videos left"
                onClick={() => scrollVideos('left')}
                className="absolute left-2 top-1/2 z-10 inline-flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full bg-[#FCF9EC] shadow-md transition-colors duration-150 hover:bg-bloom-white md:-left-15"
              >
                <ArrowLeft className="h-5 w-5" aria-hidden="true" />
              </button>

              <div
                ref={videoScrollRef}
                className="flex gap-4 overflow-x-auto scroll-smooth snap-x snap-mandatory pb-2 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
              >
                {COMBINED_VIDEOS.map((video) => (
                  <button
                    key={video.id}
                    type="button"
                    onClick={() => setActiveVideo(video)}
                    className="group flex w-[280px] shrink-0 snap-start flex-col overflow-hidden rounded-[10px] bg-[#FCF9EC] text-left transition-shadow duration-150 hover:shadow-md sm:w-[300px]"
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
                      <span className="absolute bottom-2 right-2 rounded-sm bg-prime-gray/85 px-2 py-0.5 font-mono text-xs font-semibold text-bloom-white tabular-nums">
                        {video.duration}
                      </span>
                    </div>
                    <div className="flex flex-1 flex-col gap-1 p-4">
                      <p className="text-[20px] font-bold">{video.shortTitle}</p>
                      <p className="text-[18px] leading-[26px] text-light-on-surface-variant">
                        {video.caption}
                      </p>
                    </div>
                  </button>
                ))}
              </div>

              <button
                type="button"
                aria-label="Scroll videos right"
                onClick={() => scrollVideos('right')}
                className="absolute right-2 top-1/2 z-10 inline-flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full bg-[#FCF9EC] shadow-md transition-colors duration-150 hover:bg-bloom-white md:-right-15"
              >
                <ArrowRight className="h-5 w-5" aria-hidden="true" />
              </button>
            </div>
          </div>
        </section>

        {/* SECTION 6: PREVIOUS TRAININGS GALLERY */}
        <section id="gallery" className="bg-[#FCF9EC] py-14">
          <div className="mx-auto max-w-7xl px-6 lg:px-8">
            <div className="mb-8 flex flex-col gap-2 md:flex-row md:items-end md:justify-between">
              <div className="max-w-2xl">
                <p className="text-[16px] font-semibold text-primary-30">
                  Previous trainings
                </p>
                <h2 className="mt-1 text-[36px] font-bold leading-[44px] tracking-[-0.5px]">
                  Moments from Our Previous Cohorts
                </h2>
              </div>
              <p className="text-[20px] text-light-on-surface-variant">
                Select any photograph to open it in the lightbox viewer.
              </p>
            </div>

            <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {COMBINED_GALLERY.map((item, idx) => (
                <button
                  key={`${item.title}-${idx}`}
                  type="button"
                  onClick={() => setLightboxIndex(idx)}
                  className="group flex h-full w-full flex-col overflow-hidden rounded-[10px] bg-[#B2EAD3] text-left focus-visible:outline-2 focus-visible:outline-prime-gray"
                >
                  <ResilientImage
                    src={item.src}
                    alt={item.alt}
                    containerClassName="aspect-square w-full shrink-0 overflow-hidden"
                    className="h-full w-full object-cover transition-transform duration-200 group-hover:scale-[1.02]"
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                  />
                  <div className="flex flex-1 flex-col p-4">
                    <p className="text-[18px] font-semibold">{item.title}</p>
                    <p className="text-[18px] text-light-on-surface-variant">
                      {item.subtitle}
                    </p>
                  </div>
                </button>
              ))}
            </div>
          </div>
        </section>

        {/* SECTION 7: TESTIMONIALS */}
        <section id="testimonials" className="bg-[#B2EAD3] py-14">
          <div className="mx-auto max-w-7xl px-6 lg:px-8">
            <div className="mb-8 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
              <div>
                <p className="text-[16px] font-semibold text-primary-30">
                  Participant testimonials
                </p>
                <h2 className="mt-1 text-[36px] font-bold leading-[44px] tracking-[-0.5px]">
                  What Our Participants Say
                </h2>
              </div>

              <div className="flex items-center gap-2">
                <button
                  type="button"
                  aria-label="Previous testimonial"
                  onClick={() =>
                    setTestimonialOffset(
                      (prev) =>
                        (prev - 1 + COMBINED_TESTIMONIALS.length) %
                        COMBINED_TESTIMONIALS.length
                    )
                  }
                  className="inline-flex h-11 w-11 items-center justify-center rounded-full bg-[#FCF9EC] transition-colors duration-150 hover:bg-bloom-white"
                >
                  <ArrowLeft className="h-5 w-5" aria-hidden="true" />
                </button>
                <button
                  type="button"
                  aria-label="Next testimonial"
                  onClick={() =>
                    setTestimonialOffset(
                      (prev) => (prev + 1) % COMBINED_TESTIMONIALS.length
                    )
                  }
                  className="inline-flex h-11 w-11 items-center justify-center rounded-full bg-[#FCF9EC] transition-colors duration-150 hover:bg-bloom-white"
                >
                  <ArrowRight className="h-5 w-5" aria-hidden="true" />
                </button>
              </div>
            </div>

            <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
              {visibleTestimonials.map((item) => (
                <blockquote
                  key={item.id}
                  className="flex flex-col justify-between gap-6 rounded-[10px] bg-[#FCF9EC] p-8"
                >
                  <div>
                    <p className="mb-3 text-[16px] font-semibold text-primary-30">
                      {item.programme}
                    </p>
                    <p className="text-[18px] leading-[28px] text-pretty">
                      {item.quote}
                    </p>
                  </div>
                  <footer className="flex items-center gap-4 pt-4">
                    <ResilientImage
                      src={item.avatar}
                      alt={item.role}
                      containerClassName="h-12 w-12 shrink-0 rounded-full"
                      className="object-top"
                      sizes="48px"
                    />
                    <div>
                      <p className="text-[18px] font-semibold">{item.role}</p>
                      <p className="text-[18px] text-light-on-surface-variant">
                        {item.org}
                      </p>
                    </div>
                  </footer>
                </blockquote>
              ))}
            </div>
          </div>
        </section>

        {/* SECTION 8: ENQUIRY & REGISTRATION */}
        <EnquirySection
          programme="GENERAL"
          heading="Ready to Register or Enquire?"
          description="Connect with the Floreo Trainings team to register for OPT or PECS® Level 1, request cohort schedules, or arrange group training for your clinical team."
          interestOptions={[
            'OPT Level 1',
            'Other OPT Levels',
            'PECS Level 1',
            'Future PECS Training',
            'General Enquiry',
          ]}
          selectedInterest={selectedInterest}
          onInterestChange={setSelectedInterest}
          surfaceVariant="white"
        />
      </main>

      <SiteFooter activeProgramme="index" />

      <VideoModal video={activeVideo} onClose={() => setActiveVideo(null)} />
      <GalleryLightbox
        items={COMBINED_GALLERY}
        activeIndex={lightboxIndex}
        onSelectIndex={setLightboxIndex}
        onClose={() => setLightboxIndex(null)}
      />
    </div>
  );
}

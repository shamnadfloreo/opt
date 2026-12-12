'use client';

import Link from 'next/link';
import { useState } from 'react';
import {
  Accessibility,
  ArrowLeft,
  ArrowRight,
  AudioLines,
  CheckCircle2,
  ClipboardList,
  Play,
  Speech,
  Utensils,
  GraduationCap,
  Baby,
  Users,
  Brain
} from 'lucide-react';
import {
  IMAGES,
  OPT_AUDIENCE,
  OPT_COHORTS,
  OPT_CURRICULUM,
  OPT_FEATURED_VIDEO,
  OPT_GALLERY,
  OPT_LEVELS,
  OPT_TESTIMONIALS,
  OPT_TRAINER_VIDEO,
  OPT_VIDEOS,
  PROGRAMME_GALLERY_DATA,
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


function CurriculumIcon({ kind }: { kind: 'speech' | 'motor' | 'feeding' | 'notes' }) {
  switch (kind) {
    case 'speech':
      return <AudioLines className="h-6 w-6" aria-hidden="true" />;
    case 'motor':
      return <Accessibility className="h-6 w-6" aria-hidden="true" />;
    case 'feeding':
      return <Utensils className="h-6 w-6" aria-hidden="true" />;
    case 'notes':
      return <ClipboardList className="h-6 w-6" aria-hidden="true" />;
  }
}

function AudienceIcon({
  kind,
}: {
  kind: 'speech' | 'ot' | 'school' | 'psychology' | 'child' | 'groups';
}) {
  switch (kind) {
    case 'speech':
      return <Speech className="h-5 w-5" aria-hidden="true" />;
    case 'ot':
      return <Accessibility className="h-5 w-5" aria-hidden="true" />;
    case 'school':
      return <GraduationCap className="h-5 w-5" aria-hidden="true" />;
    case 'psychology':
      return <Brain className="h-5 w-5" aria-hidden="true" />;
    case 'child':
      return <Baby className="h-5 w-5" aria-hidden="true" />;
    case 'groups':
      return <Users className="h-5 w-5" aria-hidden="true" />;
  }
}

export function OptTrainingPage() {
  const [activeVideo, setActiveVideo] = useState<VideoItem | null>(null);
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);
  const [selectedInterest, setSelectedInterest] = useState<string>('');
  const [isRegisterModalOpen, setIsRegisterModalOpen] = useState(false);

  function handleSelectCohortAction(interestValue: string) {
    setSelectedInterest(interestValue);
    setIsRegisterModalOpen(true);
  }

  return (
    <div id="top" className="min-h-screen overflow-x-clip bg-bloom-white ">
      <SiteHeader
        activeProgramme="opt"
        onRegisterClick={() => {
          setSelectedInterest('OPT Level 1');
          setIsRegisterModalOpen(true);
        }}
      />

      <main>
        {/* SECTION 1: HERO SECTION */}
        <section className="relative isolate flex min-h-[700px] w-full flex-col overflow-hidden bg-[#B2EAD3]">

          {/* Mobile background image */}
          <ResilientImage
            src={IMAGES.optHeroTrainerMobile}
            alt=""
            containerClassName="absolute inset-0 -z-20 h-full w-full md:hidden"
            sizes="100vw"
            priority
          />

          {/* Desktop / laptop background image */}
          <ResilientImage
            src={IMAGES.optHeroTrainer}
            alt=""
            containerClassName="absolute inset-0 -z-20 hidden h-full w-full md:block"
            sizes="100vw"
            priority
          />

          {/*banner image tint */}
          <div className="absolute inset-0 -z-10 bg-[#0F3D30]/55" />

          {/* Optional background overlay */}
          {/* <div className="absolute inset-0 -z-10 bg-[#B2EAD3]/30" /> */}

          {/* Content */}
          <div className="relative z-10 flex flex-1 items-center">
            <div className="mx-auto w-full max-w-[1380px] px-6 py-14 lg:px-8">

              <div className="flex max-w-[650px] flex-col gap-2 text-[#b2ead3]">

                <p className="text-[16px] font-semibold tracking-normal text-[#]">
                  International professional training
                </p>

                <h1 className="text-[42px] font-bold leading-[1.12] tracking-[-0.5px] text-balance md:text-[76px] md:leading-[84px] md:tracking-[-1px]">
                  Build Clinical Skills. Empower Better Communication.
                </h1>

                <p className="text-[20px] font-bold tracking-wider text-[#b2ead3]">
                  Redefining teletherapy & training.
                </p>

                <p className="max-w-prose text-[20px] leading-[30px] text-pretty">
                  Explore Oral Placement Therapy training with internationally recognised
                  TalkTools® faculty. Develop practical knowledge and techniques that
                  support speech clarity and feeding-related goals.
                </p>

                <div className="flex flex-wrap items-center gap-4 pt-1">
                  <a href="#upcoming-opt" className="ctaBtn">
                    Explore Upcoming Trainings
                  </a>

                  <a href="#trainer" className="ctaBtn">
                    Meet Our Trainer
                  </a>
                </div>

              </div>
            </div>
          </div>
        </section>

        {/* SECTION 2: ABOUT OPT */}
        <section
          id="about-opt"
          className="  bg-[#FCF9EC] py-14"
        >
          <div className="mx-auto grid max-w-[1380px] grid-cols-1 items-center gap-8 px-6 lg:grid-cols-12 lg:px-8">
            <div className="overflow-hidden rounded-[10px] lg:col-span-6">
              <ResilientImage
                src={IMAGES.optAboutTherapy}
                alt="Speech-language pathologist demonstrating oral-motor and tactile-proprioceptive therapy tools"
                containerClassName="aspect-[4/3.1] w-full rounded-[10px]"
                sizes="(max-width: 1024px) 100vw, 50vw"
              />
            </div>

            <div className="flex flex-col gap-3 lg:col-span-6">
              <p className="text-[16px] font-semibold text-primary-30">About OPT</p>
              <h2 className="text-[36px] font-bold leading-[44px] tracking-[-0.5px] text-balance">
                Understanding Oral Placement Therapy
              </h2>
              <p className="max-w-prose text-[20px] leading-[30px] text-pretty">
                Oral Placement Therapy offers an approach to developing the muscle movements
                that underlie speech clarity and safe, effective feeding.
              </p>
              <p className="max-w-prose text-[20px] leading-[30px] text-pretty">
                Rather than relying solely on auditory or visual cues, OPT integrates
                tactile-proprioceptive input into structured clinical hierarchies—helping
                speech-language pathologists, occupational therapists, and
                multidisciplinary teams support clients who benefit from targeted oral-motor
                stability and placement awareness.
              </p>
              <div className="mt-1 grid grid-cols-1 gap-2 sm:grid-cols-2">
                <div className="flex items-center gap-2.5 rounded-[10px] bg-[#f5e29e] px-4 py-2.5">
                  <span className="text-[18px] font-semibold ">
                    Speech-Language
                  </span>
                </div>
                <div className="flex items-center gap-2.5 rounded-[10px] bg-[#f5e29e] px-4 py-2.5">
                  <span className="text-[18px] font-semibold ">
                    Occupational &amp; Feeding
                  </span>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* SECTION 3: UPCOMING OPT TRAININGS */}
        <section id="upcoming-opt" className="bg-[#B2EAD3]/30 py-14">
          <div className="mx-auto max-w-[1380px] px-6 lg:px-8">
            <div className="mb-8 flex flex-col gap-2 md:flex-row md:items-end md:justify-between">
              <div className="max-w-2xl">
                <p className="text-[16px] font-semibold text-primary-30">
                  Upcoming programmes
                </p>
                <h2 className="mt-1 text-[36px] font-bold leading-[44px] tracking-[-0.5px] text-balance">
                  Upcoming OPT Training Programmes
                </h2>
              </div>

            </div>

            <div className="grid grid-cols-1 items-stretch gap-6 lg:grid-cols-2">
              {OPT_COHORTS.map((cohort) => (
                <article
                  key={cohort.id}
                  className="flex h-full flex-col justify-between rounded-[10px] bg-[#FCF9EC] p-8 transition-shadow duration-150 hover:shadow-md"
                >
                  <div>
                    <header className="mb-6">
                      <div className="mb-3 flex flex-wrap items-center justify-between gap-2 text-xs">
                        <span className="font-semibold text-primary-30">
                          {cohort.badge}
                        </span>
                      </div>
                      <h3 className="text-[20px] font-bold leading-[28px] tracking-[-0.25px]">
                        {cohort.title}
                      </h3>
                    </header>

                    {/* Trainer Row */}
                    <div className="mb-6 flex items-center gap-4 rounded-[10px] bg-bloom-white p-4">
                      <ResilientImage
                        src={cohort.trainerImage}
                        alt="Monica Purdy"
                        containerClassName="h-30 w-40 shrink-0"
                        className="object-top rounded-[10px]"
                        sizes="56px"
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

                    {/* Event Metadata Grid */}
                    <dl className="mb-6 grid grid-cols-1 gap-3 py-4 sm:grid-cols-2">
                      <div>
                        <dt className="text-xs font-semibold text-light-on-surface-variant">
                          Date
                        </dt>
                        <dd className="text-[18px] font-semibold">
                          {cohort.date}
                        </dd>
                      </div>
                      <div>
                        <dt className="text-xs font-semibold text-light-on-surface-variant">
                          Venue / Location
                        </dt>
                        <dd className="text-[18px] font-semibold">
                          {cohort.venue}
                        </dd>
                      </div>
                      <div>
                        <dt className="text-xs font-semibold text-light-on-surface-variant">
                          Duration &amp; Mode
                        </dt>
                        <dd className="text-[18px] font-semibold">
                          {cohort.mode}
                        </dd>
                      </div>
                      <div>
                        <dt className="text-xs font-semibold text-light-on-surface-variant">
                          Training Fee
                        </dt>
                        <dd className="text-[18px] font-semibold">
                          {cohort.fee}
                        </dd>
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
                    <Link
                      href={`/trainings/opt/${cohort.id}`}
                      className="ctaBtn whitespace-nowrap shrink-0"
                    >
                      View Training Details
                    </Link>
                  </footer>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* SECTION 4: TRAINING LEVELS */}
        <section
          id="levels"
          className="bg-[#FCF9EC] py-14"
        >
          <div className="mx-auto max-w-[1380px] px-6 lg:px-8">
            <div className="mb-8 max-w-2xl">
              <p className="text-[16px] font-semibold text-primary-30">
                Structured pathway
              </p>
              <h2 className="mt-1 text-[36px] font-bold leading-[44px] tracking-[-0.5px] text-balance">
                Explore OPT Training Levels
              </h2>
              <p className="mt-2 text-[20px] leading-[30px] text-light-on-surface-variant">
                OPT levels can be registered for individually or completed sequentially
                according to your clinical background and the available programme calendar.
              </p>
            </div>

            <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
              {OPT_LEVELS.map((level) => (
                <div
                  key={level.stage}
                  className="flex flex-col justify-between rounded-[10px] bg-[#B2EAD3] p-8"
                >
                  <div>
                    <div className="mb-4 flex items-center justify-between">
                      <span
                        className={
                          level.highlighted
                            ? 'text-xs font-semibold text-primary-30'
                            : 'text-xs font-semibold text-light-on-surface-variant'
                        }
                      >
                        {level.stage}
                      </span>
                      {level.icon === 'check' ? (
                        <CheckCircle2
                          className="h-5 w-5 text-primary-30"
                          aria-hidden="true"
                        />
                      ) : (
                        <ArrowRight
                          className="h-5 w-5 text-primary-30"
                          aria-hidden="true"
                        />
                      )}
                    </div>
                    <h3 className="text-[20px] font-bold leading-7">
                      {level.title}
                    </h3>
                    <p className="mt-2 text-[18px] leading-[28px] text-light-on-surface-variant">
                      {level.description}
                    </p>
                  </div>
                  <p
                    className={`mt-6 pt-4 text-xs font-semibold ${level.highlighted ? 'text-primary-30' : 'text-light-on-surface-variant'
                      }`}
                  >
                    {level.footer}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* SECTION 5: MEET YOUR TRAINER */}
        <section id="trainer" className="bg-secondary-20 py-14 text-on-prime-gray">
          <div className="mx-auto grid max-w-[1380px] grid-cols-1 items-center gap-8 px-6 lg:grid-cols-12 lg:px-8">
            <div className="lg:col-span-5 overflow-hidden rounded-[10px]">
              <ResilientImage
                src={IMAGES.trainerMonicaPurdy}
                alt="Monica Purdy, TalkTools Faculty Trainer"
                containerClassName="aspect-[4/3.5] w-full "
                sizes="(max-width: 1024px) 100vw, 40vw"
              />
            </div>

            <div className="flex flex-col gap-6 lg:col-span-7">
              <div>
                <p className="text-[16px] font-semibold text-blossom-green">
                  Meet your trainer
                </p>
                <h2 className="mt-1 text-[36px] font-bold leading-[44px] tracking-[-0.5px] text-bloom-white text-balance">
                  Learn from International Faculty
                </h2>
              </div>

              <div>
                <h3 className="text-[20px] font-bold leading-[28px] tracking-[-0.25px] text-bloom-white">
                  Monica Purdy
                </h3>
                <p className="text-[18px] font-semibold text-blossom-green">
                  TalkTools Faculty Trainer
                </p>
              </div>

              <p className="max-w-prose text-[20px] leading-[30px] text-secondary-90 text-pretty">
                Monica Purdy leads Floreo Trainings&apos; Oral Placement Therapy cohorts as
                an accredited TalkTools® Faculty Trainer, guiding speech-language
                pathologists and clinical teams through structured, practical OPT instruction.
              </p>

              {/* Featured Trainer Video Preview Card */}
              <button
                type="button"
                onClick={() => setActiveVideo(OPT_TRAINER_VIDEO)}
                className="group flex flex-col items-center gap-4 rounded-[10px]  bg-prime-gray p-4 text-left transition-colors duration-150 sm:flex-row"
              >
                <div className="relative w-full shrink-0 overflow-hidden rounded-[10px] sm:w-44">
                  <ResilientImage
                    src={OPT_TRAINER_VIDEO.thumbnail}
                    alt={OPT_TRAINER_VIDEO.alt}
                    containerClassName="aspect-video w-full"
                    sizes="176px"
                  />
                  <div className="absolute inset-0 flex items-center justify-center bg-prime-gray/30">
                    <span className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-blossom-green text-on-blossom-green transition-transform duration-150 group-hover:scale-105">
                      <Play className="h-5 w-5 fill-current ml-0.5" aria-hidden="true" />
                    </span>
                  </div>
                </div>
                <div className="flex flex-col gap-1">
                  <span className="text-xs font-semibold text-blossom-green">
                    Faculty Introduction Video
                  </span>
                  <p className="text-[18px] font-semibold text-bloom-white">
                    {OPT_TRAINER_VIDEO.shortTitle}
                  </p>
                  <p className="text-[18px] leading-[26px] text-secondary-90">
                    Preview how tactile-proprioceptive principles are taught live online.
                  </p>
                </div>
              </button>
            </div>
          </div>
        </section>

        {/* SECTION 6: WHAT YOU WILL LEARN */}
        <section id="learn" className="bg-[#FCF9EC] py-14">
          <div className="mx-auto max-w-[1380px] px-6 lg:px-8">
            <div className="mb-8 max-w-2xl">
              <p className="text-[16px] font-semibold text-primary-30">
                What you will learn
              </p>
              <h2 className="mt-1 text-[36px] font-bold leading-[44px] tracking-[-0.5px] text-balance">
                Practical Knowledge for Clinical Practice
              </h2>
              <p className="mt-2 text-[20px] leading-[30px] text-light-on-surface-variant">
                Training focuses on clinical reasoning, structured assessment, and practical
                strategies that integrate into multidisciplinary care.
              </p>
            </div>

            <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
              {OPT_CURRICULUM.map((item) => (
                <article
                  key={item.title}
                  className="flex items-start gap-4 rounded-[10px] bg-[#B2EAD3] p-8"
                >
                  <span className="inline-flex h-12 w-12 shrink-0 items-center justify-center rounded-[10px] bg-secondary-95 text-primary-30">
                    <CurriculumIcon kind={item.icon} />
                  </span>
                  <div>
                    <h3 className="text-[20px] font-bold">{item.title}</h3>
                    <p className="mt-1 text-[18px] leading-[28px] text-light-on-surface-variant">
                      {item.description}
                    </p>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* SECTION 7: WATCH OPT IN ACTION */}
        <section
          id="videos"
          className="bg-[#B2EAD3]/30 py-14"
        >
          <div className="mx-auto max-w-[1380px] px-6 lg:px-8">
            <div className="mb-8 flex flex-col gap-2 md:flex-row md:items-end md:justify-between">
              <div className="max-w-2xl">
                <p className="text-[16px] font-semibold text-primary-30">
                  Watch OPT in action
                </p>
                <h2 className="mt-1 text-[36px] font-bold leading-[44px] tracking-[-0.5px]">
                  Experience the Training
                </h2>
              </div>
            </div>

            {/* Featured Video */}
            <button
              type="button"
              onClick={() => setActiveVideo(OPT_FEATURED_VIDEO)}
              className="group mb-6 grid w-full grid-cols-1 overflow-hidden rounded-[10px] bg-[#FCF9EC] text-left transition-shadow duration-150 hover:shadow-md lg:grid-cols-12"
            >
              <div className="relative lg:col-span-7">
                <ResilientImage
                  src={OPT_FEATURED_VIDEO.thumbnail}
                  alt={OPT_FEATURED_VIDEO.alt}
                  containerClassName="aspect-video h-full w-full"
                  sizes="(max-width: 1024px) 100vw, 58vw"
                />
                <div className="absolute inset-0 flex items-center justify-center bg-prime-gray/30  rounded-[10px]">
                  <span className="inline-flex h-16 w-16 items-center justify-center rounded-full bg-blossom-green text-on-blossom-green shadow-md transition-transform duration-150 group-hover:scale-105">
                    <Play className="h-7 w-7 fill-current ml-0.5" aria-hidden="true" />
                  </span>
                </div>
              </div>
              <div className="flex flex-col justify-center gap-4 p-8 lg:col-span-5">
                <span className="text-xs font-semibold text-primary-30">
                  Featured Trainer Video
                </span>
                <h3 className="text-[20px] font-bold leading-[28px] tracking-[-0.25px]">
                  {OPT_FEATURED_VIDEO.shortTitle}
                </h3>
                <p className="text-[18px] leading-[28px] text-light-on-surface-variant">
                  See how TalkTools® faculty walk clinicians through assessment hierarchies,
                  tool selection, and live case discussions.
                </p>
              </div>
            </button>

            {/* Scrollable Video Thumbnails */}
            <HorizontalCarousel
              leftLabel="Scroll videos left"
              rightLabel="Scroll videos right"
              paused={Boolean(activeVideo) || lightboxIndex !== null}
              autoScrollMs={4000}
              stepPx={312}
              gapClassName="gap-3"
            >
                {OPT_VIDEOS.map((video) => (
                  <button
                    key={video.id}
                    type="button"
                    onClick={() => setActiveVideo(video)}
                    // className="group flex w-[280px] shrink-0 snap-start flex-col overflow-hidden rounded-[10px] bg-[#FCF9EC] text-left transition-shadow duration-150 hover:shadow-md sm:w-[294px]"
                    className="group flex w-full shrink-0 snap-start flex-col overflow-hidden rounded-[10px] bg-[#FCF9EC] text-left transition-shadow duration-150 hover:shadow-md sm:w-[calc((100%-12px)/2)] lg:w-[calc((100%-36px)/4)]"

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
                    <p className="text-[20px] font-bold">
                      {video.shortTitle}
                    </p>
                    <p className="text-[18px] leading-[26px] text-light-on-surface-variant">
                      {video.caption}
                    </p>
                  </div>
                </button>
              ))}
            </HorizontalCarousel>
          </div>
        </section>

        {/* SECTION 8: PREVIOUS OPT TRAININGS */}
        <section id="gallery" className="bg-[#FCF9EC] py-14">
          <div className="mx-auto max-w-[1380px] px-6 lg:px-8">
            <div className="mb-8 flex flex-col gap-2 md:flex-row md:items-end md:justify-between">
              <div className="max-w-2xl">
                <p className="text-[16px] font-semibold text-primary-30">
                  Previous OPT trainings
                </p>
                <h2 className="mt-1 text-[36px] font-bold leading-[44px] tracking-[-0.5px]">
                  Moments from Our Previous Trainings
                </h2>
              </div>

            </div>

            <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
              {PROGRAMME_GALLERY_DATA.opt.levels.map((level) => (
                <Link
                  key={level.slug}
                  href={`/gallery/opt/${level.slug}`}
                  className="group flex h-full flex-col overflow-hidden rounded-[10px] bg-[#B2EAD3] text-left transition-shadow duration-150 hover:shadow-md focus-visible:outline-2 focus-visible:outline-prime-gray"
                >
                  <ResilientImage
                    src={level.coverImage}
                    alt={level.coverAlt}
                    containerClassName="aspect-[16/9] w-full shrink-0 overflow-hidden"
                    className="h-full w-full object-cover transition-transform duration-200 group-hover:scale-[1.02]"
                    sizes="(max-width: 768px) 100vw, 50vw"
                  />
                  <div className="flex flex-1 flex-col justify-between gap-4 p-6">
                    <div>
                      <p className="text-[16px] font-semibold text-primary-30">
                        {level.events.length} Cohort Galleries
                      </p>
                      <h3 className="mt-1 text-[20px] font-bold">{level.title}</h3>
                      <p className="mt-1 text-[18px] text-light-on-surface-variant">
                        {level.description}
                      </p>
                    </div>
                    <span className="ctaBtn w-fit">View {level.title} Gallery</span>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </section>

        {/* SECTION 9: PARTICIPANT TESTIMONIALS */}
        <section
          id="testimonials"
          className="bg-[#B2EAD3]/30 py-14"
        >
          <div className="mx-auto max-w-[1380px] px-6 lg:px-8">
            <div className="mb-8 max-w-2xl">
              <p className="text-[16px] font-semibold text-primary-30">
                Participant testimonials
              </p>
              <h2 className="mt-1 text-[36px] font-bold leading-[44px] tracking-[-0.5px]">
                What Our Participants Say
              </h2>
            </div>

            <HorizontalCarousel
              leftLabel="Previous testimonial"
              rightLabel="Next testimonial"
              paused={Boolean(activeVideo) || lightboxIndex !== null}
            >
              {OPT_TESTIMONIALS.map((item) => (
                <article
                  key={item.id}
                  className="flex w-full shrink-0 snap-start flex-col justify-between gap-6 rounded-[10px] bg-[#FCF9EC] p-8 sm:w-[calc((100%-24px)/2)] lg:w-[calc((100%-48px)/3)]"
                >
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
                    <div className="absolute inset-0 flex items-center justify-center bg-prime-gray/30">
                      <span className="inline-flex h-12 w-12 items-center justify-center rounded-full bg-blossom-green text-on-blossom-green shadow-md transition-transform duration-150 group-hover:scale-105">
                        <Play className="h-5 w-5 fill-current ml-0.5" aria-hidden="true" />
                      </span>
                    </div>
                  </button>
                  <footer className="flex items-center gap-4 pt-2">
                    <ResilientImage
                      src={item.avatar}
                      alt={item.role}
                      containerClassName="h-12 w-12 shrink-0 rounded-[10px]"
                      className="object-top"
                      sizes="48px"
                    />
                    <div>
                      <p className="text-[18px] font-semibold">{item.role}</p>
                      <p className="text-[18px] text-light-on-surface-variant">{item.org}</p>
                    </div>
                  </footer>
                </article>
              ))}
            </HorizontalCarousel>
          </div>
        </section>

        {/* SECTION 10: WHO SHOULD ATTEND */}
        <section id="audience" className="bg-[#FCF9EC] py-14">
          <div className="mx-auto max-w-[1380px] px-6 lg:px-8">
            <div className="mb-8 max-w-2xl">
              <p className="text-[16px] font-semibold text-primary-30">
                Who should attend
              </p>
              <h2 className="mt-1 text-[36px] font-bold leading-[44px] tracking-[-0.5px]">
                Who Is This Training For?
              </h2>
            </div>

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {OPT_AUDIENCE.map((item) => (
                <div
                  key={item.title}
                  className="flex items-center gap-4 rounded-[10px] bg-[#B2EAD3] p-6"
                >
                  <span className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-[10px] bg-secondary-95 text-primary-30">
                    <AudienceIcon kind={item.icon} />
                  </span>
                  <p className="text-[18px] font-semibold">{item.title}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* SECTION 10: ENQUIRY */}
        <EnquirySection
          programme="OPT"
          heading="Interested in OPT Training?"
          description="Take the next step in your professional learning journey. Connect with the Floreo Trainings team to learn more about upcoming OPT programmes, registration and participation details."
          interestOptions={['OPT Level 1', 'Other OPT Levels', 'General Enquiry']}
          selectedInterest={selectedInterest}
          onInterestChange={setSelectedInterest}
          surfaceVariant="white"
        />
      </main>

      <SiteFooter activeProgramme="opt" />

      <VideoModal video={activeVideo} onClose={() => setActiveVideo(null)} />
      <EnquiryModal
        isOpen={isRegisterModalOpen}
        onClose={() => setIsRegisterModalOpen(false)}
        programme="OPT"
        title="Register for OPT Training"
        interestOptions={['OPT Level 1', 'Other OPT Levels', 'General Enquiry']}
        selectedInterest={selectedInterest}
        onInterestChange={setSelectedInterest}
      />
      <GalleryLightbox
        items={OPT_GALLERY}
        activeIndex={lightboxIndex}
        onSelectIndex={setLightboxIndex}
        onClose={() => setLightboxIndex(null)}
      />
    </div>
  );
}

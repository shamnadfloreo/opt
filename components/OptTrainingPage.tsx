'use client';

import { useState } from 'react';
import {
  Accessibility,
  ArrowLeft,
  ArrowRight,
  AudioLines,
  BadgeCheck,
  CheckCircle2,
  ClipboardList,
  Play,
  Speech,
  Utensils,
} from 'lucide-react';
import {
  IMAGES,
  OPT_COHORTS,
  OPT_CURRICULUM,
  OPT_FEATURED_VIDEO,
  OPT_GALLERY,
  OPT_LEVELS,
  OPT_TESTIMONIALS,
  OPT_TRAINER_VIDEO,
  OPT_VIDEOS,
  type VideoItem,
} from '@/lib/trainings-data';
import { EnquirySection } from './EnquirySection';
import { GalleryLightbox } from './GalleryLightbox';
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

export function OptTrainingPage() {
  const [activeVideo, setActiveVideo] = useState<VideoItem | null>(null);
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);
  const [selectedInterest, setSelectedInterest] = useState<string>('');
  const [testimonialOffset, setTestimonialOffset] = useState<number>(0);

  const orderedTestimonials = OPT_TESTIMONIALS.map(
    (_, idx) =>
      OPT_TESTIMONIALS[(idx + testimonialOffset) % OPT_TESTIMONIALS.length]
  );

  function handleSelectCohortAction(interestValue: string) {
    setSelectedInterest(interestValue);
    const el = document.getElementById('enquiry');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  }

  return (
    <div id="top" className="min-h-screen bg-bloom-white text-prime-gray">
      <SiteHeader activeProgramme="opt" />

      <main>
        {/* SECTION 1: HERO SECTION */}
        <section className="bg-bloom-white py-16 lg:py-24">
          <div className="mx-auto grid max-w-7xl grid-cols-1 items-center gap-8 px-6 lg:grid-cols-12 lg:px-8">
            <div className="flex flex-col gap-6 lg:col-span-6">
              <p className="text-xs font-semibold tracking-wider text-primary-30">
                International Professional Training
              </p>
              <h1 className="text-[32px] font-bold leading-[38px] tracking-[-0.5px] text-prime-gray text-balance md:text-[52px] md:leading-[60px] md:tracking-[-1px]">
                Build Clinical Skills. Empower Better Communication.
              </h1>
              <p className="max-w-prose text-lg leading-7 text-light-on-surface-variant text-pretty">
                Explore Oral Placement Therapy training with internationally recognised
                TalkTools® faculty. Develop practical knowledge and techniques that
                support speech clarity and feeding-related goals.
              </p>
              <div className="flex flex-wrap items-center gap-4 pt-1">
                <a
                  href="#upcoming-opt"
                  className="inline-flex items-center justify-center gap-2 rounded-full bg-blossom-green px-6 py-3.5 text-[15px] font-semibold text-on-blossom-green transition-colors duration-150 hover:bg-primary-90 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-prime-gray whitespace-nowrap shrink-0"
                >
                  Explore Upcoming Trainings
                </a>
                <a
                  href="#trainer"
                  className="inline-flex items-center justify-center gap-2 rounded-full border border-prime-gray bg-transparent px-6 py-3.5 text-[15px] font-semibold text-prime-gray transition-colors duration-150 hover:bg-secondary-95 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-prime-gray whitespace-nowrap shrink-0"
                >
                  Meet Our Trainer
                </a>
              </div>
            </div>

            <div className="relative lg:col-span-6">
              <div className="overflow-hidden rounded-[24px] border border-light-outline-variant bg-light-surface-container-lowest p-2">
                <ResilientImage
                  src={IMAGES.optHeroTrainer}
                  alt="Speech-language pathology trainer conducting a practical Oral Placement Therapy clinical training session"
                  containerClassName="aspect-[4/3] w-full rounded-[16px]"
                  sizes="(max-width: 1024px) 100vw, 50vw"
                  priority
                />
              </div>

              <div className="mt-4 flex items-center gap-4 rounded-[16px] border border-light-outline-variant bg-light-surface-container-lowest px-6 py-4 shadow-md sm:absolute sm:bottom-6 sm:left-6 sm:mt-0">
                <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-secondary-95 text-primary-30">
                  <BadgeCheck className="h-5 w-5" aria-hidden="true" />
                </span>
                <div>
                  <p className="text-xs font-semibold text-light-on-surface-variant">
                    Accredited Partner Protocol
                  </p>
                  <p className="text-base font-semibold text-prime-gray">
                    Delivered through TalkTools®
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* SECTION 2: ABOUT OPT */}
        <section
          id="about-opt"
          className="border-y border-light-outline-variant bg-light-surface-container-lowest py-16"
        >
          <div className="mx-auto grid max-w-7xl grid-cols-1 items-center gap-8 px-6 lg:grid-cols-12 lg:px-8">
            <div className="overflow-hidden rounded-[24px] border border-light-outline-variant bg-bloom-white p-2 lg:col-span-6">
              <ResilientImage
                src={IMAGES.optAboutTherapy}
                alt="Speech-language pathologist demonstrating oral-motor and tactile-proprioceptive therapy tools"
                containerClassName="aspect-[4/3] w-full rounded-[16px]"
                sizes="(max-width: 1024px) 100vw, 50vw"
              />
            </div>

            <div className="flex flex-col gap-4 lg:col-span-6">
              <p className="text-[13px] font-semibold text-primary-30">About OPT</p>
              <h2 className="text-[28px] font-bold leading-[34px] tracking-[-0.25px] text-prime-gray text-balance md:text-[36px] md:leading-[44px] md:tracking-[-0.5px]">
                Understanding Oral Placement Therapy
              </h2>
              <p className="max-w-prose text-lg leading-7 text-prime-gray text-pretty">
                Oral Placement Therapy offers an approach to developing the muscle movements
                that underlie speech clarity and safe, effective feeding.
              </p>
              <p className="max-w-prose text-base leading-[26px] text-light-on-surface-variant text-pretty">
                Rather than relying solely on auditory or visual cues, OPT integrates
                tactile-proprioceptive input into structured clinical hierarchies—helping
                speech-language pathologists, occupational therapists, and
                multidisciplinary teams support clients who benefit from targeted oral-motor
                stability and placement awareness.
              </p>
              <div className="mt-1 grid grid-cols-1 gap-2 sm:grid-cols-2">
                <div className="flex items-center gap-2.5 rounded-[12px] border border-light-outline-variant bg-bloom-white px-4 py-2.5">
                  <Speech className="h-5 w-5 shrink-0 text-primary-30" aria-hidden="true" />
                  <span className="text-[13px] font-semibold text-prime-gray">
                    Speech-Language Pathologists
                  </span>
                </div>
                <div className="flex items-center gap-2.5 rounded-[12px] border border-light-outline-variant bg-bloom-white px-4 py-2.5">
                  <Accessibility
                    className="h-5 w-5 shrink-0 text-primary-30"
                    aria-hidden="true"
                  />
                  <span className="text-[13px] font-semibold text-prime-gray">
                    Occupational &amp; Feeding Teams
                  </span>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* SECTION 3: UPCOMING OPT TRAININGS */}
        <section id="upcoming-opt" className="bg-bloom-white py-16">
          <div className="mx-auto max-w-7xl px-6 lg:px-8">
            <div className="mb-8 flex flex-col gap-2 md:flex-row md:items-end md:justify-between">
              <div className="max-w-2xl">
                <p className="text-[13px] font-semibold text-primary-30">
                  Upcoming Programmes
                </p>
                <h2 className="mt-1 text-[28px] font-bold leading-[34px] tracking-[-0.25px] text-prime-gray text-balance md:text-[36px] md:leading-[44px] md:tracking-[-0.5px]">
                  Upcoming OPT Training Programmes
                </h2>
              </div>
              <p className="max-w-md text-sm leading-[22px] text-light-on-surface-variant">
                Each cohort supports individual registration and payment links. Where dates
                or fees are pending confirmation, enquiries reserve priority updates.
              </p>
            </div>

            <div className="grid grid-cols-1 items-stretch gap-6 lg:grid-cols-2">
              {OPT_COHORTS.map((cohort) => (
                <article
                  key={cohort.id}
                  className="flex h-full flex-col justify-between rounded-[16px] border border-light-outline-variant bg-light-surface-container-lowest p-8 transition-shadow duration-150 hover:shadow-md"
                >
                  <div>
                    <header className="mb-6">
                      <div className="mb-3 flex flex-wrap items-center justify-between gap-2 text-xs">
                        <span className="font-semibold text-primary-30">
                          {cohort.badge}
                        </span>
                        <span className="font-mono text-sm text-light-on-surface-variant tabular-nums">
                          {cohort.statusNote}
                        </span>
                      </div>
                      <h3 className="text-[28px] font-bold leading-[34px] tracking-[-0.25px] text-prime-gray">
                        {cohort.title}
                      </h3>
                    </header>

                    {/* Trainer Row */}
                    <div className="mb-6 flex items-center gap-4 rounded-[12px] border border-light-outline-variant bg-bloom-white p-4">
                      <ResilientImage
                        src={cohort.trainerImage}
                        alt="Monica Purdy"
                        containerClassName="h-14 w-14 shrink-0 rounded-full"
                        className="object-top"
                        sizes="56px"
                      />
                      <div>
                        <p className="text-xs font-semibold text-light-on-surface-variant">
                          {cohort.trainerRole}
                        </p>
                        <p className="text-base font-semibold text-prime-gray">
                          {cohort.trainerName}
                        </p>
                      </div>
                    </div>

                    {/* Event Metadata Grid */}
                    <dl className="mb-6 grid grid-cols-1 gap-3 border-y border-light-outline-variant py-4 sm:grid-cols-2">
                      <div>
                        <dt className="text-xs font-semibold text-light-on-surface-variant">
                          Date
                        </dt>
                        <dd className="text-base font-semibold text-prime-gray">
                          {cohort.date}
                        </dd>
                      </div>
                      <div>
                        <dt className="text-xs font-semibold text-light-on-surface-variant">
                          Venue / Location
                        </dt>
                        <dd className="text-base font-semibold text-prime-gray">
                          {cohort.venue}
                        </dd>
                      </div>
                      <div>
                        <dt className="text-xs font-semibold text-light-on-surface-variant">
                          Duration &amp; Mode
                        </dt>
                        <dd className="text-base font-semibold text-prime-gray">
                          {cohort.mode}
                        </dd>
                      </div>
                      <div>
                        <dt className="text-xs font-semibold text-light-on-surface-variant">
                          Training Fee
                        </dt>
                        <dd className="text-base font-semibold text-prime-gray">
                          {cohort.fee}
                        </dd>
                      </div>
                    </dl>

                    <p className="mb-6 text-base leading-[26px] text-light-on-surface-variant">
                      {cohort.description}
                    </p>
                  </div>

                  <footer className="flex flex-wrap items-center gap-2 pt-2">
                    <button
                      type="button"
                      onClick={() => handleSelectCohortAction(cohort.interestValue)}
                      className="inline-flex items-center justify-center rounded-full bg-blossom-green px-5 py-2.5 text-[15px] font-semibold text-on-blossom-green transition-colors duration-150 hover:bg-primary-90 whitespace-nowrap shrink-0"
                    >
                      Register Now
                    </button>
                    <button
                      type="button"
                      onClick={() => handleSelectCohortAction(cohort.interestValue)}
                      className="inline-flex items-center justify-center rounded-full bg-prime-gray px-5 py-2.5 text-[15px] font-semibold text-on-prime-gray transition-colors duration-150 hover:bg-secondary-20 whitespace-nowrap shrink-0"
                    >
                      Pay Now
                    </button>
                    <a
                      href="#levels"
                      className="inline-flex items-center justify-center rounded-full border border-light-outline-variant bg-transparent px-4 py-2.5 text-[13px] font-semibold text-prime-gray transition-colors duration-150 hover:bg-secondary-95 whitespace-nowrap shrink-0"
                    >
                      View Training Details
                    </a>
                  </footer>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* SECTION 4: TRAINING LEVELS */}
        <section
          id="levels"
          className="border-y border-light-outline-variant bg-secondary-95 py-16"
        >
          <div className="mx-auto max-w-7xl px-6 lg:px-8">
            <div className="mb-8 max-w-2xl">
              <p className="text-[13px] font-semibold text-primary-30">
                Structured Pathway
              </p>
              <h2 className="mt-1 text-[28px] font-bold leading-[34px] tracking-[-0.25px] text-prime-gray text-balance md:text-[36px] md:leading-[44px] md:tracking-[-0.5px]">
                Explore OPT Training Levels
              </h2>
              <p className="mt-2 text-base leading-[26px] text-light-on-surface-variant">
                OPT levels can be registered for individually or completed sequentially
                according to your clinical background and the available programme calendar.
              </p>
            </div>

            <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
              {OPT_LEVELS.map((level) => (
                <div
                  key={level.stage}
                  className="flex flex-col justify-between rounded-[16px] border border-light-outline-variant bg-light-surface-container-lowest p-8"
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
                    <h3 className="text-[22px] font-bold leading-7 text-prime-gray">
                      {level.title}
                    </h3>
                    <p className="mt-2 text-base leading-[26px] text-light-on-surface-variant">
                      {level.description}
                    </p>
                  </div>
                  <p
                    className={`mt-6 border-t border-light-outline-variant pt-4 text-xs font-semibold ${
                      level.highlighted ? 'text-primary-30' : 'text-light-on-surface-variant'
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
        <section id="trainer" className="bg-prime-gray py-16 text-on-prime-gray">
          <div className="mx-auto grid max-w-7xl grid-cols-1 items-center gap-8 px-6 lg:grid-cols-12 lg:px-8">
            <div className="lg:col-span-5">
              <div className="overflow-hidden rounded-[24px] border border-secondary-20 bg-secondary-10 p-2">
                <ResilientImage
                  src={IMAGES.trainerMonicaPurdy}
                  alt="Monica Purdy, TalkTools Faculty Trainer"
                  containerClassName="aspect-[3/4] w-full rounded-[16px]"
                  className="object-top"
                  sizes="(max-width: 1024px) 100vw, 40vw"
                />
              </div>
            </div>

            <div className="flex flex-col gap-6 lg:col-span-7">
              <div>
                <p className="text-[13px] font-semibold text-blossom-green">
                  Meet Your Trainer
                </p>
                <h2 className="mt-1 text-[28px] font-bold leading-[34px] tracking-[-0.25px] text-bloom-white text-balance md:text-[36px] md:leading-[44px] md:tracking-[-0.5px]">
                  Learn from International Faculty
                </h2>
              </div>

              <div className="border-b border-secondary-20 pb-4">
                <h3 className="text-[28px] font-bold leading-[34px] tracking-[-0.25px] text-bloom-white">
                  Monica Purdy
                </h3>
                <p className="text-base font-semibold text-blossom-green">
                  TalkTools Faculty Trainer
                </p>
              </div>

              <p className="max-w-prose text-lg leading-7 text-secondary-90 text-pretty">
                Monica Purdy leads Floreo Trainings&apos; Oral Placement Therapy cohorts as
                an accredited TalkTools® Faculty Trainer, guiding speech-language
                pathologists and clinical teams through structured, practical OPT instruction.
              </p>

              {/* Featured Trainer Video Preview Card */}
              <button
                type="button"
                onClick={() => setActiveVideo(OPT_TRAINER_VIDEO)}
                className="group flex flex-col items-center gap-4 rounded-[16px] border border-secondary-20 bg-secondary-20 p-4 text-left transition-colors duration-150 hover:border-blossom-green sm:flex-row"
              >
                <div className="relative w-full shrink-0 overflow-hidden rounded-[12px] sm:w-44">
                  <ResilientImage
                    src={OPT_TRAINER_VIDEO.thumbnail}
                    alt={OPT_TRAINER_VIDEO.alt}
                    containerClassName="aspect-video w-full"
                    sizes="176px"
                  />
                  <div className="absolute inset-0 flex items-center justify-center bg-prime-gray/40">
                    <span className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-blossom-green text-on-blossom-green transition-transform duration-150 group-hover:scale-105">
                      <Play className="h-5 w-5 fill-current ml-0.5" aria-hidden="true" />
                    </span>
                  </div>
                </div>
                <div className="flex flex-col gap-1">
                  <span className="text-xs font-semibold text-blossom-green">
                    Faculty Introduction Video · {OPT_TRAINER_VIDEO.duration}
                  </span>
                  <p className="text-base font-semibold text-bloom-white">
                    {OPT_TRAINER_VIDEO.shortTitle}
                  </p>
                  <p className="text-sm leading-[22px] text-secondary-90">
                    Preview how tactile-proprioceptive principles are taught live online.
                  </p>
                </div>
              </button>
            </div>
          </div>
        </section>

        {/* SECTION 6: WHAT YOU WILL LEARN */}
        <section id="learn" className="bg-light-surface-container-lowest py-16">
          <div className="mx-auto max-w-7xl px-6 lg:px-8">
            <div className="mb-8 max-w-2xl">
              <p className="text-[13px] font-semibold text-primary-30">
                What You Will Learn
              </p>
              <h2 className="mt-1 text-[28px] font-bold leading-[34px] tracking-[-0.25px] text-prime-gray text-balance md:text-[36px] md:leading-[44px] md:tracking-[-0.5px]">
                Practical Knowledge for Clinical Practice
              </h2>
              <p className="mt-2 text-base leading-[26px] text-light-on-surface-variant">
                Training focuses on clinical reasoning, structured assessment, and practical
                strategies that integrate into multidisciplinary care.
              </p>
            </div>

            <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
              {OPT_CURRICULUM.map((item) => (
                <article
                  key={item.title}
                  className="flex items-start gap-4 rounded-[16px] border border-light-outline-variant bg-bloom-white p-8"
                >
                  <span className="inline-flex h-12 w-12 shrink-0 items-center justify-center rounded-[12px] bg-secondary-95 text-primary-30">
                    <CurriculumIcon kind={item.icon} />
                  </span>
                  <div>
                    <h3 className="text-lg font-semibold text-prime-gray">{item.title}</h3>
                    <p className="mt-1 text-base leading-[26px] text-light-on-surface-variant">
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
          className="border-y border-light-outline-variant bg-bloom-white py-16"
        >
          <div className="mx-auto max-w-7xl px-6 lg:px-8">
            <div className="mb-8 flex flex-col gap-2 md:flex-row md:items-end md:justify-between">
              <div className="max-w-2xl">
                <p className="text-[13px] font-semibold text-primary-30">
                  Watch OPT in Action
                </p>
                <h2 className="mt-1 text-[28px] font-bold leading-[34px] tracking-[-0.25px] text-prime-gray md:text-[36px] md:leading-[44px] md:tracking-[-0.5px]">
                  Experience the Training
                </h2>
              </div>
              <p className="text-sm text-light-on-surface-variant">
                Click any video thumbnail to open the interactive player.
              </p>
            </div>

            {/* Featured Video */}
            <button
              type="button"
              onClick={() => setActiveVideo(OPT_FEATURED_VIDEO)}
              className="group mb-6 grid w-full grid-cols-1 overflow-hidden rounded-[16px] border border-light-outline-variant bg-light-surface-container-lowest text-left transition-shadow duration-150 hover:shadow-md lg:grid-cols-12"
            >
              <div className="relative lg:col-span-7">
                <ResilientImage
                  src={OPT_FEATURED_VIDEO.thumbnail}
                  alt={OPT_FEATURED_VIDEO.alt}
                  containerClassName="aspect-video h-full w-full"
                  sizes="(max-width: 1024px) 100vw, 58vw"
                />
                <div className="absolute inset-0 flex items-center justify-center bg-prime-gray/30">
                  <span className="inline-flex h-16 w-16 items-center justify-center rounded-full bg-blossom-green text-on-blossom-green shadow-md transition-transform duration-150 group-hover:scale-105">
                    <Play className="h-7 w-7 fill-current ml-0.5" aria-hidden="true" />
                  </span>
                </div>
              </div>
              <div className="flex flex-col justify-center gap-4 p-8 lg:col-span-5">
                <span className="text-xs font-semibold text-primary-30 tabular-nums">
                  Featured Trainer Video · {OPT_FEATURED_VIDEO.duration}
                </span>
                <h3 className="text-[28px] font-bold leading-[34px] tracking-[-0.25px] text-prime-gray">
                  {OPT_FEATURED_VIDEO.shortTitle}
                </h3>
                <p className="text-base leading-[26px] text-light-on-surface-variant">
                  See how TalkTools® faculty walk clinicians through assessment hierarchies,
                  tool selection, and live case discussions.
                </p>
              </div>
            </button>

            {/* 4 Additional Video Thumbnails */}
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {OPT_VIDEOS.map((video) => (
                <button
                  key={video.id}
                  type="button"
                  onClick={() => setActiveVideo(video)}
                  className="group flex flex-col overflow-hidden rounded-[16px] border border-light-outline-variant bg-light-surface-container-lowest text-left transition-shadow duration-150 hover:shadow-md"
                >
                  <div className="relative w-full">
                    <ResilientImage
                      src={video.thumbnail}
                      alt={video.alt}
                      containerClassName="aspect-video w-full"
                      sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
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
                  <div className="p-4">
                    <p className="text-base font-semibold text-prime-gray">
                      {video.shortTitle}
                    </p>
                  </div>
                </button>
              ))}
            </div>
          </div>
        </section>

        {/* SECTION 8: PREVIOUS OPT TRAININGS */}
        <section id="gallery" className="bg-light-surface-container-lowest py-16">
          <div className="mx-auto max-w-7xl px-6 lg:px-8">
            <div className="mb-8 flex flex-col gap-2 md:flex-row md:items-end md:justify-between">
              <div className="max-w-2xl">
                <p className="text-[13px] font-semibold text-primary-30">
                  Previous OPT Trainings
                </p>
                <h2 className="mt-1 text-[28px] font-bold leading-[34px] tracking-[-0.25px] text-prime-gray md:text-[36px] md:leading-[44px] md:tracking-[-0.5px]">
                  Moments from Our Previous Trainings
                </h2>
              </div>
              <p className="text-sm text-light-on-surface-variant">
                Select any photograph to open it in the lightbox viewer.
              </p>
            </div>

            <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {OPT_GALLERY.map((item, idx) => (
                <button
                  key={item.title}
                  type="button"
                  onClick={() => setLightboxIndex(idx)}
                  className={`group overflow-hidden rounded-[16px] border border-light-outline-variant bg-bloom-white text-left focus-visible:outline-2 focus-visible:outline-prime-gray ${
                    item.wide ? 'sm:col-span-2 lg:col-span-2' : ''
                  }`}
                >
                  <ResilientImage
                    src={item.src}
                    alt={item.alt}
                    containerClassName={
                      item.wide
                        ? 'aspect-[4/3] w-full lg:aspect-[16/6]'
                        : 'aspect-[4/3] w-full'
                    }
                    className="transition-transform duration-200 group-hover:scale-[1.02]"
                    sizes={
                      item.wide
                        ? '(max-width: 1024px) 100vw, 66vw'
                        : '(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw'
                    }
                  />
                  <div className="p-4">
                    <p className="text-base font-semibold text-prime-gray">{item.title}</p>
                    <p className="text-sm text-light-on-surface-variant">
                      {item.subtitle}
                    </p>
                  </div>
                </button>
              ))}
            </div>
          </div>
        </section>

        {/* SECTION 9: PARTICIPANT TESTIMONIALS */}
        <section
          id="testimonials"
          className="border-y border-light-outline-variant bg-secondary-95 py-16"
        >
          <div className="mx-auto max-w-7xl px-6 lg:px-8">
            <div className="mb-8 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
              <div>
                <p className="text-[13px] font-semibold text-primary-30">
                  Participant Testimonials
                </p>
                <h2 className="mt-1 text-[28px] font-bold leading-[34px] tracking-[-0.25px] text-prime-gray md:text-[36px] md:leading-[44px] md:tracking-[-0.5px]">
                  What Our Participants Say
                </h2>
              </div>

              <div className="hidden items-center gap-2 lg:flex">
                <button
                  type="button"
                  aria-label="Previous testimonial"
                  onClick={() =>
                    setTestimonialOffset(
                      (prev) =>
                        (prev - 1 + OPT_TESTIMONIALS.length) % OPT_TESTIMONIALS.length
                    )
                  }
                  className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-light-outline-variant bg-light-surface-container-lowest text-prime-gray transition-colors duration-150 hover:bg-bloom-white"
                >
                  <ArrowLeft className="h-5 w-5" aria-hidden="true" />
                </button>
                <button
                  type="button"
                  aria-label="Next testimonial"
                  onClick={() =>
                    setTestimonialOffset((prev) => (prev + 1) % OPT_TESTIMONIALS.length)
                  }
                  className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-light-outline-variant bg-light-surface-container-lowest text-prime-gray transition-colors duration-150 hover:bg-bloom-white"
                >
                  <ArrowRight className="h-5 w-5" aria-hidden="true" />
                </button>
              </div>
            </div>

            <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
              {orderedTestimonials.map((item) => (
                <blockquote
                  key={item.id}
                  className="flex flex-col justify-between gap-6 rounded-[16px] border border-light-outline-variant bg-light-surface-container-lowest p-8"
                >
                  <p className="text-base leading-[26px] text-prime-gray text-pretty">
                    {item.quote}
                  </p>
                  <footer className="flex items-center gap-4 border-t border-light-outline-variant pt-4">
                    <ResilientImage
                      src={item.avatar}
                      alt={item.role}
                      containerClassName="h-12 w-12 shrink-0 rounded-full"
                      className="object-top"
                      sizes="48px"
                    />
                    <div>
                      <p className="text-base font-semibold text-prime-gray">{item.role}</p>
                      <p className="text-sm text-light-on-surface-variant">{item.org}</p>
                    </div>
                  </footer>
                </blockquote>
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
      <GalleryLightbox
        items={OPT_GALLERY}
        activeIndex={lightboxIndex}
        onSelectIndex={setLightboxIndex}
        onClose={() => setLightboxIndex(null)}
      />
    </div>
  );
}

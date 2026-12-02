'use client';

import { useState } from 'react';
import {
  Accessibility,
  ArrowRight,
  Award,
  Baby,
  Brain,
  Download,
  Footprints,
  GraduationCap,
  Handshake,
  Info,
  LayoutGrid,
  ListChecks,
  MessageCircle,
  MessageSquare,
  Play,
  Pointer,
  Speech,
  Users,
} from 'lucide-react';
import {
  IMAGES,
  PECS_AUDIENCE,
  PECS_FEATURED_VIDEO,
  PECS_GALLERY,
  PECS_PATHWAY,
  PECS_PHASES,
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

function PhaseIcon({
  kind,
}: {
  kind: 'touch' | 'distance' | 'grid' | 'strip' | 'question' | 'comment';
}) {
  switch (kind) {
    case 'touch':
      return <Pointer className="h-5 w-5 text-primary-30" aria-hidden="true" />;
    case 'distance':
      return <Footprints className="h-5 w-5 text-primary-30" aria-hidden="true" />;
    case 'grid':
      return <LayoutGrid className="h-5 w-5 text-primary-30" aria-hidden="true" />;
    case 'strip':
      return <ListChecks className="h-5 w-5 text-primary-30" aria-hidden="true" />;
    case 'question':
      return <MessageSquare className="h-5 w-5 text-primary-30" aria-hidden="true" />;
    case 'comment':
      return <MessageCircle className="h-5 w-5 text-primary-30" aria-hidden="true" />;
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

export function PecsTrainingPage() {
  const [activeVideo, setActiveVideo] = useState<VideoItem | null>(null);
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);
  const [selectedInterest, setSelectedInterest] = useState<string>('');
  const [brochureNotice, setBrochureNotice] = useState<string | null>(null);

  function handleActionScroll(interest: string) {
    setSelectedInterest(interest);
    const el = document.getElementById('enquiry');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  }

  function handleDownloadBrochure() {
    const content = [
      'FLOREO TRAININGS — PECS® LEVEL 1 FOUNDATION TRAINING',
      'In Official Collaboration with Pyramid Educational Consultants',
      '============================================================',
      '',
      'Programme Overview:',
      'A comprehensive foundation workshop covering the six phases of PECS®,',
      'reinforcement principles, error correction strategies, and practical',
      'implementation across clinical and educational teams.',
      '',
      'Six Phases Covered:',
      '  Phase I   - How to Communicate',
      '  Phase II  - Distance and Persistence',
      '  Phase III - Picture Discrimination',
      '  Phase IV  - Sentence Structure',
      '  Phase V   - Answering Questions',
      '  Phase VI  - Commenting',
      '',
      'Faculty Trainers:',
      '  - Louise Maggs (Clinical Director, Pyramid Educational Consultants)',
      '  - Julia Hoffman (Supervisor & Trainer, Pyramid Educational Consultants)',
      '',
      'Certification Pathway:',
      '  1. Complete PECS Level 1 Foundation Training (Certificate of Attendance)',
      '  2. Complete Level 1 Knowledge Examination',
      '  3. Meet all assessment criteria',
      '  4. Earn PECS Level 1 Certified Implementer™ credential',
      '',
      'Contact Floreo Trainings:',
      '  Email: trainings@floreo.in',
      '  Phone: +91 73564 71121',
    ].join('\n');

    const blob = new Blob([content], { type: 'text/plain;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = 'Floreo-PECS-Level-1-Brochure.txt';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);

    setSelectedInterest('PECS Level 1');
    setBrochureNotice(
      'Your PECS® Level 1 Foundation Training summary brochure has been downloaded. Enter your details below if you would like upcoming cohort dates and fee schedules sent to your inbox.'
    );
    const el = document.getElementById('enquiry');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  }

  return (
    <div id="top" className="min-h-screen bg-bloom-white text-prime-gray">
      <SiteHeader activeProgramme="pecs" />

      <main>
        {/* SECTION 1: HERO */}
        <section className="bg-bloom-white py-16 lg:py-24">
          <div className="mx-auto grid max-w-7xl grid-cols-1 items-center gap-8 px-6 lg:grid-cols-12 lg:px-8">
            <div className="flex flex-col gap-6 lg:col-span-6">
              <p className="text-xs font-semibold tracking-wider text-primary-30">
                International Professional Training
              </p>
              <h1 className="text-[32px] font-bold leading-[38px] tracking-[-0.5px] text-prime-gray text-balance md:text-[52px] md:leading-[60px] md:tracking-[-1px]">
                Empowering Communication. Building Possibilities.
              </h1>
              <p className="max-w-prose text-lg leading-7 text-light-on-surface-variant text-pretty">
                Learn the Picture Exchange Communication System through official PECS®
                Level 1 Foundation Training, delivered in partnership with Pyramid Educational
                Consultants.
              </p>
              <div className="flex flex-wrap items-center gap-4 pt-1">
                <a
                  href="#upcoming-pecs"
                  className="inline-flex items-center justify-center gap-2 rounded-full bg-blossom-green px-6 py-3.5 text-[15px] font-semibold text-on-blossom-green transition-colors duration-150 hover:bg-primary-90 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-prime-gray whitespace-nowrap shrink-0"
                >
                  Explore Upcoming Training
                </a>
                <a
                  href="#trainers"
                  className="inline-flex items-center justify-center gap-2 rounded-full border border-prime-gray bg-transparent px-6 py-3.5 text-[15px] font-semibold text-prime-gray transition-colors duration-150 hover:bg-secondary-95 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-prime-gray whitespace-nowrap shrink-0"
                >
                  Meet the Trainers
                </a>
              </div>
            </div>

            <div className="relative lg:col-span-6">
              <div className="overflow-hidden rounded-[24px] border border-light-outline-variant bg-light-surface-container-lowest p-2">
                <ResilientImage
                  src={IMAGES.pecsHeroCommunication}
                  alt="Therapist and special educator using picture communication cards in a learning environment"
                  containerClassName="aspect-[4/3] w-full rounded-[16px]"
                  sizes="(max-width: 1024px) 100vw, 50vw"
                  priority
                />
              </div>

              <div className="mt-4 flex items-center gap-4 rounded-[16px] border border-light-outline-variant bg-light-surface-container-lowest px-6 py-4 shadow-md sm:absolute sm:bottom-6 sm:left-6 sm:mt-0">
                <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-secondary-95 text-primary-30">
                  <Handshake className="h-5 w-5" aria-hidden="true" />
                </span>
                <div>
                  <p className="text-xs font-semibold text-light-on-surface-variant">
                    Official Collaboration
                  </p>
                  <p className="text-base font-semibold text-prime-gray">
                    In partnership with Pyramid Educational Consultants
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* SECTION 2: ABOUT PECS */}
        <section
          id="about-pecs"
          className="border-y border-light-outline-variant bg-light-surface-container-lowest py-16"
        >
          <div className="mx-auto grid max-w-7xl grid-cols-1 items-center gap-8 px-6 lg:grid-cols-12 lg:px-8">
            <div className="flex flex-col gap-4 lg:col-span-6">
              <p className="text-[13px] font-semibold text-primary-30">About PECS®</p>
              <h2 className="text-[28px] font-bold leading-[34px] tracking-[-0.25px] text-prime-gray text-balance md:text-[36px] md:leading-[44px] md:tracking-[-0.5px]">
                Understanding PECS®
              </h2>
              <p className="max-w-prose text-lg leading-7 text-prime-gray text-pretty">
                The Picture Exchange Communication System (PECS) is a structured approach to
                functional communication for individuals with limited or emerging speech. This
                foundation training introduces the complete protocol through structured
                learning and hands-on practice.
              </p>
              <p className="max-w-prose text-base leading-[26px] text-light-on-surface-variant text-pretty">
                Grounded in the Pyramid Approach to Education, PECS® begins by teaching
                learners to initiate communication by exchanging a picture for a desired
                item—building spontaneous, functional communication across home, school, and
                clinical environments.
              </p>
            </div>

            <div className="overflow-hidden rounded-[24px] border border-light-outline-variant bg-bloom-white p-2 lg:col-span-6">
              <ResilientImage
                src={IMAGES.pecsAboutCards}
                alt="Picture Exchange Communication System binder and visual communication cards"
                containerClassName="aspect-[4/3] w-full rounded-[16px]"
                sizes="(max-width: 1024px) 100vw, 50vw"
              />
            </div>
          </div>
        </section>

        {/* SECTION 3: UPCOMING TRAINING */}
        <section id="upcoming-pecs" className="bg-bloom-white py-16">
          <div className="mx-auto max-w-7xl px-6 lg:px-8">
            <div className="mb-8 max-w-2xl">
              <p className="text-[13px] font-semibold text-primary-30">Next Cohort</p>
              <h2 className="mt-1 text-[28px] font-bold leading-[34px] tracking-[-0.25px] text-prime-gray md:text-[36px] md:leading-[44px] md:tracking-[-0.5px]">
                Upcoming PECS® Level 1 Training
              </h2>
            </div>

            <article className="grid grid-cols-1 gap-8 rounded-[20px] border border-light-outline-variant bg-light-surface-container-lowest p-8 shadow-sm lg:grid-cols-12">
              <div className="flex flex-col justify-between gap-6 lg:col-span-7">
                <div>
                  <div className="mb-3 flex flex-wrap items-center gap-2 text-xs font-semibold text-primary-30">
                    <span>Level 1</span>
                    <span aria-hidden="true">·</span>
                    <span>Official Pyramid® Curriculum</span>
                  </div>
                  <h3 className="text-[28px] font-bold leading-[34px] tracking-[-0.25px] text-prime-gray">
                    PECS® Level 1 Foundation Training
                  </h3>
                  <p className="mt-4 max-w-prose text-base leading-[26px] text-light-on-surface-variant">
                    A comprehensive foundation workshop covering the six phases of PECS®,
                    reinforcement principles, error correction strategies, and practical
                    implementation across clinical and educational teams.
                  </p>
                </div>

                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                  {PECS_TRAINERS.map((trainer) => (
                    <div
                      key={trainer.name}
                      className="flex items-center gap-4 rounded-[12px] border border-light-outline-variant bg-bloom-white p-4"
                    >
                      <ResilientImage
                        src={trainer.image}
                        alt={trainer.name}
                        containerClassName="h-14 w-14 shrink-0 rounded-full"
                        className="object-top"
                        sizes="56px"
                      />
                      <div>
                        <p className="text-base font-semibold text-prime-gray">
                          {trainer.name}
                        </p>
                        <p className="text-sm text-light-on-surface-variant">
                          {trainer.shortRole}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              <div className="flex flex-col justify-between gap-6 rounded-[16px] border border-light-outline-variant bg-bloom-white p-6 lg:col-span-5">
                <dl className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-1">
                  <div className="flex items-start justify-between gap-4 border-b border-light-outline-variant pb-2">
                    <dt className="text-xs font-semibold text-light-on-surface-variant">
                      Date
                    </dt>
                    <dd className="text-right text-base font-semibold text-prime-gray">
                      Date to be announced
                    </dd>
                  </div>
                  <div className="flex items-start justify-between gap-4 border-b border-light-outline-variant pb-2">
                    <dt className="text-xs font-semibold text-light-on-surface-variant">
                      Venue
                    </dt>
                    <dd className="text-right text-base font-semibold text-prime-gray">
                      Venue to be announced
                    </dd>
                  </div>
                  <div className="flex items-start justify-between gap-4 border-b border-light-outline-variant pb-2">
                    <dt className="text-xs font-semibold text-light-on-surface-variant">
                      Duration
                    </dt>
                    <dd className="text-right text-base font-semibold text-prime-gray">
                      Duration TBA
                    </dd>
                  </div>
                  <div className="flex items-start justify-between gap-4 border-b border-light-outline-variant pb-2">
                    <dt className="text-xs font-semibold text-light-on-surface-variant">
                      Training Mode
                    </dt>
                    <dd className="text-right text-base font-semibold text-prime-gray">
                      Live Online / TBA
                    </dd>
                  </div>
                  <div className="flex items-start justify-between gap-4">
                    <dt className="text-xs font-semibold text-light-on-surface-variant">
                      Training Fee
                    </dt>
                    <dd className="text-right text-base font-semibold text-prime-gray">
                      Fee announced upon release
                    </dd>
                  </div>
                </dl>

                <div className="flex flex-col gap-2">
                  <div className="flex flex-wrap items-center gap-2">
                    <button
                      type="button"
                      onClick={() => handleActionScroll('PECS Level 1')}
                      className="flex-1 inline-flex items-center justify-center rounded-full bg-blossom-green px-5 py-3 text-[15px] font-semibold text-on-blossom-green transition-colors duration-150 hover:bg-primary-90 whitespace-nowrap shrink-0"
                    >
                      Register Now
                    </button>
                    <button
                      type="button"
                      onClick={() => handleActionScroll('PECS Level 1')}
                      className="flex-1 inline-flex items-center justify-center rounded-full bg-prime-gray px-5 py-3 text-[15px] font-semibold text-on-prime-gray transition-colors duration-150 hover:bg-secondary-20 whitespace-nowrap shrink-0"
                    >
                      Pay Now
                    </button>
                  </div>
                  <button
                    type="button"
                    onClick={handleDownloadBrochure}
                    className="inline-flex items-center justify-center gap-2 rounded-full border border-light-outline-variant bg-light-surface-container-lowest px-5 py-2.5 text-[13px] font-semibold text-prime-gray transition-colors duration-150 hover:bg-secondary-95 whitespace-nowrap shrink-0"
                  >
                    <Download className="h-4 w-4 text-primary-30" aria-hidden="true" />
                    <span>Download Brochure</span>
                  </button>
                </div>
              </div>
            </article>
          </div>
        </section>

        {/* SECTION 4: SIX PHASES OF PECS */}
        <section
          id="phases"
          className="border-y border-light-outline-variant bg-secondary-95 py-16"
        >
          <div className="mx-auto max-w-7xl px-6 lg:px-8">
            <div className="mb-8 max-w-2xl">
              <p className="text-[13px] font-semibold text-primary-30">
                What You Will Learn
              </p>
              <h2 className="mt-1 text-[28px] font-bold leading-[34px] tracking-[-0.25px] text-prime-gray text-balance md:text-[36px] md:leading-[44px] md:tracking-[-0.5px]">
                Explore the Six Phases of PECS®
              </h2>
              <p className="mt-2 text-base leading-[26px] text-light-on-surface-variant">
                A structured six-phase progression guiding learners from their first
                spontaneous picture exchange to commenting and sentence expansion.
              </p>
            </div>

            <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {PECS_PHASES.map((phase) => (
                <article
                  key={phase.phase}
                  className="flex flex-col justify-between rounded-[16px] border border-light-outline-variant bg-light-surface-container-lowest p-8"
                >
                  <div>
                    <div className="mb-4 flex items-center justify-between">
                      <span
                        className={
                          phase.highlighted
                            ? 'text-xs font-semibold text-primary-30'
                            : 'text-xs font-semibold text-light-on-surface-variant'
                        }
                      >
                        {phase.phase}
                      </span>
                      <PhaseIcon kind={phase.icon} />
                    </div>
                    <h3 className="text-lg font-semibold text-prime-gray">
                      {phase.title}
                    </h3>
                    <p className="mt-1.5 text-base leading-[26px] text-light-on-surface-variant">
                      {phase.description}
                    </p>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* SECTION 5: MEET THE TRAINERS */}
        <section id="trainers" className="bg-prime-gray py-16 text-on-prime-gray">
          <div className="mx-auto max-w-7xl px-6 lg:px-8">
            <div className="mb-8 max-w-2xl">
              <p className="text-[13px] font-semibold text-blossom-green">
                Meet the Trainers
              </p>
              <h2 className="mt-1 text-[28px] font-bold leading-[34px] tracking-[-0.25px] text-bloom-white text-balance md:text-[36px] md:leading-[44px] md:tracking-[-0.5px]">
                Learn from Experienced International Faculty
              </h2>
            </div>

            <div className="grid grid-cols-1 gap-8 lg:grid-cols-2">
              {PECS_TRAINERS.map((trainer) => (
                <article
                  key={trainer.name}
                  className="flex flex-col justify-between gap-6 rounded-[16px] border border-secondary-20 bg-secondary-20 p-8"
                >
                  <div className="flex flex-col gap-6 sm:flex-row sm:items-start">
                    <ResilientImage
                      src={trainer.image}
                      alt={trainer.alt}
                      containerClassName="aspect-[3/4] w-full shrink-0 rounded-[16px] sm:w-44"
                      className="object-top"
                      sizes="(max-width: 640px) 100vw, 176px"
                    />
                    <div className="flex flex-col gap-2">
                      <h3 className="text-[28px] font-bold leading-[34px] tracking-[-0.25px] text-bloom-white">
                        {trainer.name}
                      </h3>
                      <p className="text-base font-semibold text-blossom-green">
                        {trainer.role}
                      </p>
                      <p className="text-base leading-[26px] text-secondary-90">
                        {trainer.bio}
                      </p>
                    </div>
                  </div>

                  <button
                    type="button"
                    onClick={() => setActiveVideo(trainer.video)}
                    className="flex items-center justify-between gap-4 rounded-[12px] border border-secondary-10 bg-prime-gray p-4 text-left transition-colors duration-150 hover:border-blossom-green"
                  >
                    <div className="flex items-center gap-4">
                      <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-blossom-green text-on-blossom-green">
                        <Play className="h-5 w-5 fill-current ml-0.5" aria-hidden="true" />
                      </span>
                      <div>
                        <p className="text-base font-semibold text-bloom-white">
                          {trainer.video.shortTitle}
                        </p>
                        <p className="text-sm text-secondary-90">
                          {trainer.videoSubtitle}
                        </p>
                      </div>
                    </div>
                    <span className="font-mono text-sm font-medium text-blossom-green tabular-nums">
                      {trainer.video.duration}
                    </span>
                  </button>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* SECTION 6: CERTIFICATION PATHWAY */}
        <section id="pathway" className="bg-light-surface-container-lowest py-16">
          <div className="mx-auto max-w-7xl px-6 lg:px-8">
            <div className="mb-8 max-w-2xl">
              <p className="text-[13px] font-semibold text-primary-30">
                Certification Pathway
              </p>
              <h2 className="mt-1 text-[28px] font-bold leading-[34px] tracking-[-0.25px] text-prime-gray text-balance md:text-[36px] md:leading-[44px] md:tracking-[-0.5px]">
                Your PECS® Level 1 Learning Journey
              </h2>
            </div>

            <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
              {PECS_PATHWAY.map((item) => (
                <div
                  key={item.step}
                  className={
                    item.variant === 'credential'
                      ? 'flex flex-col justify-between rounded-[16px] border border-blossom-green bg-secondary-95 p-6'
                      : 'flex flex-col justify-between rounded-[16px] border border-light-outline-variant bg-bloom-white p-6'
                  }
                >
                  <div className="flex items-center justify-between">
                    <span
                      className={
                        item.variant === 'active'
                          ? 'text-xs font-semibold text-primary-30'
                          : item.variant === 'credential'
                            ? 'text-xs font-semibold text-prime-gray'
                            : 'text-xs font-semibold text-light-on-surface-variant'
                      }
                    >
                      {item.step}
                    </span>
                    {item.variant === 'credential' ? (
                      <Award className="h-5 w-5 text-primary-30" aria-hidden="true" />
                    ) : (
                      <ArrowRight className="h-5 w-5 text-primary-30" aria-hidden="true" />
                    )}
                  </div>
                  <h3 className="mt-4 text-base font-semibold text-prime-gray">
                    {item.title}
                  </h3>
                  <p className="mt-1 text-sm leading-[22px] text-light-on-surface-variant">
                    {item.description}
                  </p>
                </div>
              ))}
            </div>

            <div className="mt-6 flex items-start gap-4 rounded-[16px] border border-light-outline-variant bg-bloom-white p-6">
              <Info className="mt-0.5 h-5 w-5 shrink-0 text-primary-30" aria-hidden="true" />
              <p className="text-base leading-[26px] text-prime-gray">
                Participants receive a Certificate of Attendance upon completion of the
                workshop. The Certified Implementer credential is awarded separately upon
                successful completion of the applicable training and Level 1 knowledge
                examination.
              </p>
            </div>
          </div>
        </section>

        {/* SECTION 7: FEATURED TRAINING VIDEO */}
        <section
          id="videos"
          className="border-y border-light-outline-variant bg-bloom-white py-16"
        >
          <div className="mx-auto max-w-7xl px-6 lg:px-8">
            <div className="mb-8 flex flex-col gap-2 md:flex-row md:items-end md:justify-between">
              <div className="max-w-2xl">
                <p className="text-[13px] font-semibold text-primary-30">
                  Featured Training Video
                </p>
                <h2 className="mt-1 text-[28px] font-bold leading-[34px] tracking-[-0.25px] text-prime-gray md:text-[36px] md:leading-[44px] md:tracking-[-0.5px]">
                  Experience PECS® Training
                </h2>
              </div>
              <p className="text-sm text-light-on-surface-variant">
                Select any video thumbnail to preview the session.
              </p>
            </div>

            <button
              type="button"
              onClick={() => setActiveVideo(PECS_FEATURED_VIDEO)}
              className="group mb-6 grid w-full grid-cols-1 overflow-hidden rounded-[16px] border border-light-outline-variant bg-light-surface-container-lowest text-left transition-shadow duration-150 hover:shadow-md lg:grid-cols-12"
            >
              <div className="relative lg:col-span-7">
                <ResilientImage
                  src={PECS_FEATURED_VIDEO.thumbnail}
                  alt={PECS_FEATURED_VIDEO.alt}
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
                  Featured Video · {PECS_FEATURED_VIDEO.duration}
                </span>
                <h3 className="text-[28px] font-bold leading-[34px] tracking-[-0.25px] text-prime-gray">
                  {PECS_FEATURED_VIDEO.shortTitle}
                </h3>
                <p className="text-base leading-[26px] text-light-on-surface-variant">
                  See how Pyramid Educational Consultants faculty guide clinicians through all
                  six phases with live demonstrations and feedback.
                </p>
              </div>
            </button>

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {PECS_VIDEOS.map((video) => (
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

        {/* SECTION 8: PREVIOUS TRAININGS */}
        <section id="gallery" className="bg-light-surface-container-lowest py-16">
          <div className="mx-auto max-w-7xl px-6 lg:px-8">
            <div className="mb-8 flex flex-col gap-2 md:flex-row md:items-end md:justify-between">
              <div className="max-w-2xl">
                <p className="text-[13px] font-semibold text-primary-30">
                  Previous Trainings
                </p>
                <h2 className="mt-1 text-[28px] font-bold leading-[34px] tracking-[-0.25px] text-prime-gray md:text-[36px] md:leading-[44px] md:tracking-[-0.5px]">
                  Learning Together. Growing Together.
                </h2>
              </div>
              <p className="text-sm text-light-on-surface-variant">
                Click any image to view in full-screen lightbox.
              </p>
            </div>

            <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {PECS_GALLERY.map((item, idx) => (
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

        {/* SECTION 9: TESTIMONIALS */}
        <section
          id="testimonials"
          className="border-y border-light-outline-variant bg-secondary-95 py-16"
        >
          <div className="mx-auto max-w-7xl px-6 lg:px-8">
            <div className="mb-8 max-w-2xl">
              <p className="text-[13px] font-semibold text-primary-30">
                Participant Feedback
              </p>
              <h2 className="mt-1 text-[28px] font-bold leading-[34px] tracking-[-0.25px] text-prime-gray md:text-[36px] md:leading-[44px] md:tracking-[-0.5px]">
                Hear from Our Participants
              </h2>
              <p className="mt-2 text-sm text-light-on-surface-variant">
                Verified participant quotes and attributions are published with permission for
                each completed cohort.
              </p>
            </div>

            <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
              {PECS_TESTIMONIALS.map((item) => (
                <article
                  key={item.role}
                  className="flex flex-col justify-between gap-4 rounded-[16px] border border-light-outline-variant bg-light-surface-container-lowest p-8"
                >
                  <p className="text-base leading-[26px] text-light-on-surface-variant">
                    {item.quote}
                  </p>
                  <div className="flex items-center gap-4 border-t border-light-outline-variant pt-4">
                    <ResilientImage
                      src={item.avatar}
                      alt={item.role}
                      containerClassName="h-11 w-11 shrink-0 rounded-full"
                      className="object-top"
                      sizes="44px"
                    />
                    <div>
                      <p className="text-base font-semibold text-prime-gray">{item.role}</p>
                      <p className="text-sm text-light-on-surface-variant">{item.org}</p>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* SECTION 10: WHO SHOULD ATTEND */}
        <section id="audience" className="bg-light-surface-container-lowest py-16">
          <div className="mx-auto max-w-7xl px-6 lg:px-8">
            <div className="mb-8 max-w-2xl">
              <p className="text-[13px] font-semibold text-primary-30">
                Who Should Attend
              </p>
              <h2 className="mt-1 text-[28px] font-bold leading-[34px] tracking-[-0.25px] text-prime-gray md:text-[36px] md:leading-[44px] md:tracking-[-0.5px]">
                Who Is This Training For?
              </h2>
            </div>

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {PECS_AUDIENCE.map((item) => (
                <div
                  key={item.title}
                  className="flex items-center gap-4 rounded-[16px] border border-light-outline-variant bg-bloom-white p-6"
                >
                  <span className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-[12px] bg-secondary-95 text-primary-30">
                    <AudienceIcon kind={item.icon} />
                  </span>
                  <p className="text-base font-semibold text-prime-gray">{item.title}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* SECTION 11: ENQUIRY FORM */}
        <EnquirySection
          programme="PECS"
          heading="Ready to Take the Next Step?"
          description="Interested in PECS® Level 1 Foundation Training? Contact the Floreo team to receive programme information, upcoming dates and registration assistance."
          interestOptions={[
            'PECS Level 1',
            'Future PECS Training',
            'General Enquiry',
          ]}
          selectedInterest={selectedInterest}
          onInterestChange={setSelectedInterest}
          externalNotice={brochureNotice}
          surfaceVariant="bloom"
        />
      </main>

      <SiteFooter activeProgramme="pecs" />

      <VideoModal video={activeVideo} onClose={() => setActiveVideo(null)} />
      <GalleryLightbox
        items={PECS_GALLERY}
        activeIndex={lightboxIndex}
        onSelectIndex={setLightboxIndex}
        onClose={() => setLightboxIndex(null)}
      />
    </div>
  );
}

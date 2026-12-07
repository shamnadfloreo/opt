'use client';

import { useEffect, useRef, useState } from 'react';
import {
  Accessibility,
  ArrowLeft,
  ArrowRight,
  Award,
  Baby,
  Brain,
  Download,
  Footprints,
  GraduationCap,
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
  const [testimonialOffset, setTestimonialOffset] = useState<number>(0);
  const [isVideoPaused, setIsVideoPaused] = useState<boolean>(false);
  const videoScrollRef = useRef<HTMLDivElement | null>(null);

  const orderedTestimonials = PECS_TESTIMONIALS.map(
    (_, idx) =>
      PECS_TESTIMONIALS[(idx + testimonialOffset) % PECS_TESTIMONIALS.length]
  );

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
    <div id="top" className="min-h-screen overflow-x-clip bg-bloom-white text-[#303E36]">
      <SiteHeader activeProgramme="pecs" />

      <main>
        {/* SECTION 1: HERO SECTION */}
        <section className="relative isolate flex min-h-[700px] w-full flex-col overflow-hidden bg-[#B2EAD3]">
          <ResilientImage
            src={IMAGES.pecsHeroCommunication}
            alt=""
            containerClassName="absolute inset-0 -z-20 h-full w-full"
            sizes="100vw"
            priority
          />
          <div className="absolute inset-0 -z-10 bg-gradient-to-r from-[#B2EAD3]/95 via-[#B2EAD3]/80 to-[#B2EAD3]/30" />

          <div className="relative z-10 flex flex-1 items-center">
            <div className="mx-auto w-full max-w-7xl px-6 py-14 lg:px-8">
              <div className="flex max-w-[650px] flex-col gap-2">
                <p className="text-[16px] font-semibold tracking-normal text-primary-30">
                  International professional training
                </p>

                <h1 className="text-[42px] font-bold leading-[1.12] tracking-[-0.5px] text-prime-gray text-balance md:text-[76px] md:leading-[84px] md:tracking-[-1px]">
                  Empowering Communication. Building Possibilities.
                </h1>

                <p className="text-[20px] font-bold tracking-wider text-primary-30">
                  Official Pyramid® Curriculum &amp; Live Faculty Training.
                </p>

                <p className="max-w-prose text-[20px] leading-[30px] text-light-on-surface-variant text-pretty">
                  Learn the Picture Exchange Communication System through official PECS®
                  Level 1 Foundation Training, delivered in partnership with Pyramid Educational
                  Consultants.
                </p>

                <div className="flex flex-wrap items-center gap-4 pt-1">
                  <a href="#upcoming-pecs" className="ctaBtn">
                    Explore Upcoming Training
                  </a>
                  <a href="#trainers" className="ctaBtn">
                    Meet the Trainers
                  </a>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* SECTION 2: ABOUT PECS */}
        <section
          id="about-pecs"
          className="bg-[#FCF9EC] py-14"
        >
          <div className="mx-auto grid max-w-7xl grid-cols-1 items-center gap-8 px-6 lg:grid-cols-12 lg:px-8">
            <div className="overflow-hidden rounded-[10px] lg:col-span-6">
              <ResilientImage
                src={IMAGES.pecsAboutCards}
                alt="Picture Exchange Communication System binder and visual communication cards"
                containerClassName="aspect-[4/2.7] w-full"
                sizes="(max-width: 1024px) 100vw, 50vw"
              />
            </div>

            <div className="flex flex-col gap-3 lg:col-span-6">
              <p className="text-[16px] font-semibold text-primary-30">About PECS®</p>
              <h2 className="text-[36px] font-bold leading-[44px] tracking-[-0.5px] text-balance">
                Understanding PECS®
              </h2>
              <p className="max-w-prose text-[20px] leading-[30px] text-pretty">
                The Picture Exchange Communication System (PECS) is a structured approach to
                functional communication for individuals with limited or emerging speech. This
                foundation training introduces the complete protocol through structured
                learning.
              </p>
              <p className="max-w-prose text-[20px] leading-[30px] text-light-on-surface-variant text-pretty">
                Grounded in the Pyramid Approach to Education, PECS® begins by teaching
                learners to initiate communication by exchanging a picture for a desired
                item—building spontaneous, functional communication across home, school, and
                clinical environments.
              </p>
              <div className="mt-1 grid grid-cols-1 gap-2 sm:grid-cols-2">
                <div className="flex items-center gap-2.5 rounded-[10px] bg-[#f5e29e] px-2 py-2.5">
                  <span className="text-[18px] font-semibold">
                    Speech &amp; Language Clinicians
                  </span>
                </div>
                <div className="flex items-center gap-2.5 rounded-[10px] bg-[#f5e29e] px-4 py-2.5">
                  <span className="text-[18px] font-semibold">
                    Special Educators &amp; Teams
                  </span>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* SECTION 3: UPCOMING TRAINING */}
        <section id="upcoming-pecs" className="bg-[#B2EAD3] py-14">
          <div className="mx-auto max-w-7xl px-6 lg:px-8">
            <div className="mb-8 flex flex-col gap-2 md:flex-row md:items-end md:justify-between">
              <div className="max-w-2xl">
                <p className="text-[16px] font-semibold text-primary-30">Next cohort</p>
                <h2 className="mt-1 text-[36px] font-bold leading-[44px] tracking-[-0.5px]">
                  Upcoming PECS® Level 1 Training
                </h2>
              </div>

            </div>

            <article className="flex flex-col justify-between rounded-[10px] bg-[#FCF9EC] p-8 transition-shadow duration-150 hover:shadow-md">
              <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
                <div className="flex flex-col justify-between gap-6 lg:col-span-7">
                  <div>
                    <div className="mb-3 flex flex-wrap items-center justify-between gap-2 text-xs">
                      <span className="font-semibold text-primary-30">
                        Level 1 · Official Pyramid® Curriculum
                      </span>

                    </div>
                    <h3 className="text-[20px] font-bold leading-[28px] tracking-[-0.25px]">
                      PECS® Level 1 Foundation Training
                    </h3>
                    <p className="mt-4 max-w-prose text-[18px] leading-[28px] text-light-on-surface-variant">
                      A comprehensive foundation workshop covering the six phases of PECS®,
                      reinforcement principles, error correction strategies, and practical
                      implementation across clinical and educational teams.
                    </p>
                  </div>

                  <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                    {PECS_TRAINERS.map((trainer) => (
                      <div
                        key={trainer.name}
                        className="flex items-center gap-4 rounded-[10px] bg-bloom-white p-4"
                      >
                        <ResilientImage
                          src={trainer.image}
                          alt={trainer.name}
                          containerClassName="h-14 w-14 shrink-0 rounded-full"
                          className="object-top"
                          sizes="56px"
                        />
                        <div>
                          <p className="text-[18px] font-semibold">
                            {trainer.name}
                          </p>
                          <p className="text-xs font-semibold text-light-on-surface-variant">
                            {trainer.shortRole}
                          </p>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="flex flex-col justify-between  gap-6 rounded-[10px] bg-[#f5e29e] p-6 lg:col-span-5">
                  <dl className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                    <div>
                      <dt className="text-xs font-semibold text-light-on-surface-variant">
                        Date
                      </dt>
                      <dd className="text-[18px] font-semibold">
                        Date to be announced
                      </dd>
                    </div>
                    <div>
                      <dt className="text-xs font-semibold text-light-on-surface-variant">
                        Venue / Location
                      </dt>
                      <dd className="text-[18px] font-semibold">
                        Venue to be announced
                      </dd>
                    </div>
                    <div>
                      <dt className="text-xs font-semibold text-light-on-surface-variant">
                        Duration &amp; Mode
                      </dt>
                      <dd className="text-[18px] font-semibold">
                        Duration TBA · Live Online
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

                  <div className="flex flex-col gap-2">
                    <div className="flex flex-wrap items-center gap-2">
                      <button
                        type="button"
                        onClick={() => handleActionScroll('PECS Level 1')}
                        className="ctaBtn flex-1 whitespace-nowrap shrink-0"
                      >
                        Register Now
                      </button>
                      {/* <button
                        type="button"
                        onClick={() => handleActionScroll('PECS Level 1')}
                        className="ctaBtn flex-1 whitespace-nowrap shrink-0"
                      >
                        Pay Now
                      </button> */}
                    </div>
                    <button
                      type="button"
                      onClick={handleDownloadBrochure}
                      className="ctaBtn gap-2 whitespace-nowrap shrink-0"
                    >
                      <Download className="h-4 w-4 text-primary-30" aria-hidden="true" />
                      <span>Download Brochure</span>
                    </button>
                  </div>
                </div>
              </div>
            </article>
          </div>
        </section>

        {/* SECTION 4: SIX PHASES OF PECS */}
        <section
          id="phases"
          className="bg-[#FCF9EC] py-14"
        >
          <div className="mx-auto max-w-7xl px-6 lg:px-8">
            <div className="mb-8 max-w-2xl">
              <p className="text-[16px] font-semibold text-primary-30">
                What you will learn
              </p>
              <h2 className="mt-1 text-[36px] font-bold leading-[44px] tracking-[-0.5px] text-balance">
                Explore the Six Phases of PECS®
              </h2>
              <p className="mt-2 text-[20px] leading-[30px] text-light-on-surface-variant">
                A structured six-phase progression guiding learners from their first
                spontaneous picture exchange to commenting and sentence expansion.
              </p>
            </div>

            <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {PECS_PHASES.map((phase) => (
                <article
                  key={phase.phase}
                  className="flex flex-col justify-between rounded-[10px] bg-[#B2EAD3] p-8"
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
                    <h3 className="text-[20px] font-bold leading-7">
                      {phase.title}
                    </h3>
                    <p className="mt-2 text-[18px] leading-[28px] text-light-on-surface-variant">
                      {phase.description}
                    </p>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* SECTION 5: MEET THE TRAINERS */}
        <section id="trainers" className="bg-secondary-20 py-14 text-on-prime-gray">
          <div className="mx-auto max-w-7xl px-6 lg:px-8">
            <div className="mb-8 max-w-2xl">
              <p className="text-[16px] font-semibold text-blossom-green">
                Meet the trainers
              </p>
              <h2 className="mt-1 text-[36px] font-bold leading-[44px] tracking-[-0.5px] text-bloom-white text-balance">
                Learn from Experienced International Faculty
              </h2>
            </div>

            <div className="grid grid-cols-1 gap-8 lg:grid-cols-2">
              {PECS_TRAINERS.map((trainer) => (
                <article
                  key={trainer.name}
                  className="flex flex-col justify-between gap-6 rounded-[10px] bg-prime-gray  p-8"
                >
                  <div className="flex flex-col gap-6 sm:flex-row sm:items-start">
                    <ResilientImage
                      src={trainer.image}
                      alt={trainer.alt}
                      containerClassName="aspect-[3/4] w-full shrink-0 rounded-[10px] sm:w-44"
                      className="object-top"
                      sizes="(max-width: 640px) 100vw, 176px"
                    />
                    <div className="flex flex-col gap-2">
                      <h3 className="text-[20px] font-bold leading-[28px] tracking-[-0.25px] text-bloom-white">
                        {trainer.name}
                      </h3>
                      <p className="text-[18px] font-semibold text-blossom-green">
                        {trainer.role}
                      </p>
                      <p className="text-[18px] leading-[28px] text-secondary-90">
                        {trainer.bio}
                      </p>
                    </div>
                  </div>

                  <button
                    type="button"
                    onClick={() => setActiveVideo(trainer.video)}
                    className="flex items-center justify-between gap-4 rounded-[10px] bg-secondary-20 p-4 text-left transition-colors duration-150"
                  >
                    <div className="flex items-center gap-4">
                      <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-blossom-green text-on-blossom-green">
                        <Play className="h-5 w-5 fill-current ml-0.5" aria-hidden="true" />
                      </span>
                      <div>
                        <p className="text-[18px] font-semibold text-bloom-white">
                          {trainer.video.shortTitle}
                        </p>
                        <p className="text-[18px] text-secondary-90">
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
        <section id="pathway" className="bg-[#FCF9EC] py-14">
          <div className="mx-auto max-w-7xl px-6 lg:px-8">
            <div className="mb-8 max-w-2xl">
              <p className="text-[16px] font-semibold text-primary-30">
                Certification pathway
              </p>
              <h2 className="mt-1 text-[36px] font-bold leading-[44px] tracking-[-0.5px] text-balance">
                Your PECS® Level 1 Learning Journey
              </h2>
            </div>

            <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
              {PECS_PATHWAY.map((item) => (
                <div
                  key={item.step}
                  className="flex flex-col justify-between rounded-[10px] bg-[#B2EAD3] p-8"
                >
                  <div className="flex items-center justify-between">
                    <span
                      className={
                        item.variant === 'active' || item.variant === 'credential'
                          ? 'text-xs font-semibold text-primary-30'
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
                  <h3 className="mt-4 text-[20px] font-bold">
                    {item.title}
                  </h3>
                  <p className="mt-2 text-[18px] leading-[28px] text-light-on-surface-variant">
                    {item.description}
                  </p>
                </div>
              ))}
            </div>

            <div className="mt-6 flex items-start gap-4 rounded-[10px] bg-[#B2EAD3] p-6">
              <Info className="mt-0.5 h-5 w-5 shrink-0 text-primary-30" aria-hidden="true" />
              <p className="text-[18px] leading-[28px]">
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
          className="bg-[#B2EAD3] py-14"
        >
          <div className="mx-auto max-w-7xl px-6 lg:px-8">
            <div className="mb-8 flex flex-col gap-2 md:flex-row md:items-end md:justify-between">
              <div className="max-w-2xl">
                <p className="text-[16px] font-semibold text-primary-30">
                  Featured training video
                </p>
                <h2 className="mt-1 text-[36px] font-bold leading-[44px] tracking-[-0.5px]">
                  Experience PECS® Training
                </h2>
              </div>
            </div>

            <button
              type="button"
              onClick={() => setActiveVideo(PECS_FEATURED_VIDEO)}
              className="group mb-6 grid w-full grid-cols-1 overflow-hidden rounded-[10px] bg-[#FCF9EC] text-left transition-shadow duration-150 hover:shadow-md lg:grid-cols-12"
            >
              <div className="relative lg:col-span-7">
                <ResilientImage
                  src={PECS_FEATURED_VIDEO.thumbnail}
                  alt={PECS_FEATURED_VIDEO.alt}
                  containerClassName="aspect-video h-full w-full"
                  sizes="(max-width: 1024px) 100vw, 58vw"
                />
                <div className="absolute inset-0 flex items-center justify-center bg-prime-gray/30 rounded-[10px]">
                  <span className="inline-flex h-16 w-16 items-center justify-center rounded-full bg-blossom-green text-on-blossom-green shadow-md transition-transform duration-150 group-hover:scale-105">
                    <Play className="h-7 w-7 fill-current ml-0.5" aria-hidden="true" />
                  </span>
                </div>
              </div>
              <div className="flex flex-col justify-center gap-4 p-8 lg:col-span-5">
                <span className="text-xs font-semibold text-primary-30 tabular-nums">
                  Featured Video · {PECS_FEATURED_VIDEO.duration}
                </span>
                <h3 className="text-[20px] font-bold leading-[28px] tracking-[-0.25px]">
                  {PECS_FEATURED_VIDEO.shortTitle}
                </h3>
                <p className="text-[18px] leading-[28px] text-light-on-surface-variant">
                  See how Pyramid Educational Consultants faculty guide clinicians through all
                  six phases with live demonstrations and feedback.
                </p>
              </div>
            </button>

            {/* Scrollable Video Thumbnails */}
            <div
              className="relative"
              onMouseEnter={() => setIsVideoPaused(true)}
              onMouseLeave={() => setIsVideoPaused(false)}
            >
              <button
                type="button"
                aria-label="Scroll videos left"
                onClick={() => scrollVideos('left')}
                className="absolute left-2 top-1/2 z-10 inline-flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-[10px] bg-[#FCF9EC] shadow-md transition-colors duration-150 hover:bg-bloom-white md:-left-4"
              >
                <ArrowLeft className="h-5 w-5" aria-hidden="true" />
              </button>

              <div
                ref={videoScrollRef}
                className="flex gap-3 overflow-x-auto scroll-smooth snap-x snap-mandatory pb-2 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
              >
                {PECS_VIDEOS.map((video) => (
                  <button
                    key={video.id}
                    type="button"
                    onClick={() => setActiveVideo(video)}
                    className="group flex w-[280px] shrink-0 snap-start flex-col overflow-hidden rounded-[10px] bg-[#FCF9EC] text-left transition-shadow duration-150 hover:shadow-md sm:w-[294px]"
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
                      <p className="text-[20px] font-bold">
                        {video.shortTitle}
                      </p>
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
                className="absolute right-2 top-1/2 z-10 inline-flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-[10px] bg-[#FCF9EC] shadow-md transition-colors duration-150 hover:bg-bloom-white md:-right-4"
              >
                <ArrowRight className="h-5 w-5" aria-hidden="true" />
              </button>
            </div>
          </div>
        </section>

        {/* SECTION 8: PREVIOUS TRAININGS */}
        <section id="gallery" className="bg-[#FCF9EC] py-14">
          <div className="mx-auto max-w-7xl px-6 lg:px-8">
            <div className="mb-8 flex flex-col gap-2 md:flex-row md:items-end md:justify-between">
              <div className="max-w-2xl">
                <p className="text-[16px] font-semibold text-primary-30">
                  Previous trainings
                </p>
                <h2 className="mt-1 text-[36px] font-bold leading-[44px] tracking-[-0.5px]">
                  Learning Together. Growing Together.
                </h2>
              </div>

            </div>

            <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {PECS_GALLERY.map((item, idx) => (
                <button
                  key={item.title}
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

        {/* SECTION 9: TESTIMONIALS */}
        <section
          id="testimonials"
          className="bg-[#B2EAD3] py-14"
        >
          <div className="mx-auto max-w-7xl px-6 lg:px-8">
            <div className="mb-8 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
              <div>
                <p className="text-[16px] font-semibold text-primary-30">
                  Participant feedback
                </p>
                <h2 className="mt-1 text-[36px] font-bold leading-[44px] tracking-[-0.5px]">
                  Hear from Our Participants
                </h2>
              </div>

              <div className="hidden items-center gap-2 lg:flex">
                <button
                  type="button"
                  aria-label="Previous testimonial"
                  onClick={() =>
                    setTestimonialOffset(
                      (prev) =>
                        (prev - 1 + PECS_TESTIMONIALS.length) % PECS_TESTIMONIALS.length
                    )
                  }
                  className="inline-flex h-11 w-11 items-center justify-center rounded-[10px] bg-[#FCF9EC] transition-colors duration-150 hover:bg-bloom-white"
                >
                  <ArrowLeft className="h-5 w-5" aria-hidden="true" />
                </button>
                <button
                  type="button"
                  aria-label="Next testimonial"
                  onClick={() =>
                    setTestimonialOffset((prev) => (prev + 1) % PECS_TESTIMONIALS.length)
                  }
                  className="inline-flex h-11 w-11 items-center justify-center rounded-[10px] bg-[#FCF9EC] transition-colors duration-150 hover:bg-bloom-white"
                >
                  <ArrowRight className="h-5 w-5" aria-hidden="true" />
                </button>
              </div>
            </div>

            <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
              {orderedTestimonials.map((item) => (
                <blockquote
                  key={item.role}
                  className="flex flex-col justify-between gap-6 rounded-[10px] bg-[#FCF9EC] p-8"
                >
                  <p className="text-[18px] leading-[28px] text-pretty">
                    {item.quote}
                  </p>
                  <footer className="flex items-center gap-4 pt-4">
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
                </blockquote>
              ))}
            </div>
          </div>
        </section>

        {/* SECTION 10: WHO SHOULD ATTEND */}
        <section id="audience" className="bg-[#FCF9EC] py-14">
          <div className="mx-auto max-w-7xl px-6 lg:px-8">
            <div className="mb-8 max-w-2xl">
              <p className="text-[16px] font-semibold text-primary-30">
                Who should attend
              </p>
              <h2 className="mt-1 text-[36px] font-bold leading-[44px] tracking-[-0.5px]">
                Who Is This Training For?
              </h2>
            </div>

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {PECS_AUDIENCE.map((item) => (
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
          surfaceVariant="white"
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

'use client';

import Link from 'next/link';
import { useState } from 'react';
import { ArrowLeft, Award, CheckCircle2 } from 'lucide-react';
import type { TrainingCohortDetail } from '@/lib/trainings-data';
import { EnquiryModal } from './EnquiryModal';
import { EnquirySection } from './EnquirySection';
import { ResilientImage } from './ResilientImage';
import { SiteFooter } from './SiteFooter';
import { SiteHeader } from './SiteHeader';

interface TrainingDetailPageProps {
  detail: TrainingCohortDetail;
}

export function TrainingDetailPage({ detail }: TrainingDetailPageProps) {
  const [selectedInterest, setSelectedInterest] = useState(
    detail.interestValue
  );
  const [isRegisterModalOpen, setIsRegisterModalOpen] = useState(false);

  const apiProgramme =
    detail.programme === 'opt'
      ? 'OPT'
      : detail.programme === 'pecs'
        ? 'PECS'
        : 'DIR';

  return (
    <div id="top" className="min-h-screen overflow-x-clip bg-bloom-white">
      <SiteHeader
        activeProgramme={detail.programme}
        onRegisterClick={() => {
          setSelectedInterest(detail.interestValue);
          setIsRegisterModalOpen(true);
        }}
      />

      <main>
        {/* HEADER BANNER */}
        <section className="bg-[#FCF9EC] py-14">
          <div className="mx-auto max-w-[1380px] px-6 lg:px-8">
            <Link
              href={detail.backHref}
              className="mb-6 inline-flex items-center gap-2 text-[16px] font-semibold text-primary-30 hover:underline"
            >
              <ArrowLeft className="h-4 w-4" aria-hidden="true" />
              <span>Back to {detail.programmeLabel}</span>
            </Link>

            <p className="text-[16px] font-semibold text-primary-30">
              {detail.badge}
            </p>
            <h1 className="mt-1 max-w-4xl text-[36px] font-bold leading-[44px] tracking-[-0.5px] text-prime-gray md:text-[56px] md:leading-[64px]">
              {detail.title}
            </h1>
            <p className="mt-4 max-w-3xl text-[20px] leading-[30px] text-light-on-surface-variant">
              {detail.description}
            </p>

            <div className="mt-6 flex flex-wrap items-center gap-4">
              <button
                type="button"
                onClick={() => {
                  setSelectedInterest(detail.interestValue);
                  setIsRegisterModalOpen(true);
                }}
                className="ctaBtn"
              >
                Register Now
              </button>
              <Link href={detail.backHref} className="ctaBtn">
                View All {detail.programmeLabel}
              </Link>
            </div>
          </div>
        </section>

        {/* OVERVIEW + COHORT METADATA */}
        <section className="bg-[#B2EAD3]/30 py-14">
          <div className="mx-auto grid max-w-[1380px] grid-cols-1 gap-8 px-6 lg:grid-cols-12 lg:px-8">
            <div className="flex flex-col gap-6 lg:col-span-7">
              <div>
                <p className="text-[16px] font-semibold text-primary-30">
                  Programme overview
                </p>
                <h2 className="mt-1 text-[36px] font-bold leading-[44px] tracking-[-0.5px]">
                  About This Training
                </h2>
              </div>

              {detail.overview.map((paragraph, idx) => (
                <p
                  key={idx}
                  className="max-w-prose text-[20px] leading-[30px] text-light-on-surface-variant"
                >
                  {paragraph}
                </p>
              ))}

              <div className="mt-4">
                <p className="text-[16px] font-semibold text-primary-30">
                  Curriculum focus
                </p>
                <h3 className="mt-1 text-[28px] font-bold leading-[36px]">
                  What You Will Learn
                </h3>
                <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-2">
                  {detail.modules.map((mod) => (
                    <div
                      key={mod.title}
                      className="flex items-start gap-3 rounded-[10px] bg-[#B2EAD3] p-6"
                    >
                      <CheckCircle2
                        className="mt-1 h-5 w-5 shrink-0 text-primary-30"
                        aria-hidden="true"
                      />
                      <div>
                        <h4 className="text-[20px] font-bold">{mod.title}</h4>
                        <p className="mt-1 text-[18px] leading-[26px] text-light-on-surface-variant">
                          {mod.detail}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Cohort Details Card */}
            <aside className="lg:col-span-5">
              <div className="rounded-[10px] bg-[#B2EAD3] p-8">
                <p className="text-[16px] font-semibold text-primary-30">
                  Cohort information
                </p>
                <h3 className="mt-1 text-[24px] font-bold leading-[32px]">
                  Schedule &amp; Faculty
                </h3>

                <div className="mt-6 flex items-center gap-4 rounded-[10px] bg-[#FCF9EC] p-4">
                  <ResilientImage
                    src={detail.trainerImage}
                    alt={detail.trainerName}
                    containerClassName="h-20 w-24 shrink-0"
                    className="rounded-[10px] object-top"
                    sizes="96px"
                  />
                  <div>
                    <p className="text-xs font-semibold text-light-on-surface-variant">
                      {detail.trainerRole}
                    </p>
                    <p className="text-[18px] font-semibold">
                      {detail.trainerName}
                    </p>
                  </div>
                </div>

                <dl className="mt-6 grid grid-cols-1 gap-4 py-2">
                  <div>
                    <dt className="text-xs font-semibold text-light-on-surface-variant">
                      Date
                    </dt>
                    <dd className="text-[18px] font-semibold">{detail.date}</dd>
                  </div>
                  <div>
                    <dt className="text-xs font-semibold text-light-on-surface-variant">
                      Venue / Location
                    </dt>
                    <dd className="text-[18px] font-semibold">{detail.venue}</dd>
                  </div>
                  <div>
                    <dt className="text-xs font-semibold text-light-on-surface-variant">
                      Duration &amp; Mode
                    </dt>
                    <dd className="text-[18px] font-semibold">{detail.mode}</dd>
                  </div>
                  <div>
                    <dt className="text-xs font-semibold text-light-on-surface-variant">
                      Training Fee
                    </dt>
                    <dd className="text-[18px] font-semibold">{detail.fee}</dd>
                  </div>
                </dl>

                <button
                  type="button"
                  onClick={() => {
                    setSelectedInterest(detail.interestValue);
                    setIsRegisterModalOpen(true);
                  }}
                  className="ctaBtn mt-6 w-full"
                >
                  Register for {detail.title}
                </button>
              </div>
            </aside>
          </div>
        </section>

        {/* WHO SHOULD ATTEND & CERTIFICATION */}
        <section className="bg-[#FCF9EC] py-14">
          <div className="mx-auto grid max-w-[1380px] grid-cols-1 gap-6 px-6 lg:grid-cols-2 lg:px-8">
            <div className="rounded-[10px] bg-[#FCF9EC] p-8">
              <p className="text-[16px] font-semibold text-primary-30">
                Eligibility
              </p>
              <h2 className="mt-1 text-[28px] font-bold leading-[36px]">
                Who Should Attend
              </h2>
              <ul className="mt-4 flex flex-col gap-3">
                {detail.whoShouldAttend.map((role) => (
                  <li
                    key={role}
                    className="flex items-start gap-3 text-[18px] leading-[28px]"
                  >
                    <CheckCircle2
                      className="mt-1 h-5 w-5 shrink-0 text-primary-30"
                      aria-hidden="true"
                    />
                    <span>{role}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="flex flex-col justify-between rounded-[10px] bg-[#FCF9EC] p-8">
              <div>
                <p className="text-[16px] font-semibold text-primary-30">
                  Credentialing
                </p>
                <h2 className="mt-1 text-[28px] font-bold leading-[36px]">
                  Certification &amp; Attendance
                </h2>
                <p className="mt-4 text-[18px] leading-[28px] text-light-on-surface-variant">
                  {detail.certification}
                </p>
              </div>
              <div className="mt-6 flex items-center gap-3 rounded-[10px] bg-[#B2EAD3] p-4">
                <Award
                  className="h-6 w-6 shrink-0 text-primary-30"
                  aria-hidden="true"
                />
                <span className="text-[18px] font-semibold">
                  Official Floreo Trainings Cohort Support
                </span>
              </div>
            </div>
          </div>
        </section>

        {/* ENQUIRY SECTION */}
        <EnquirySection
          programme={apiProgramme}
          heading={`Enquire about ${detail.title}`}
          description="Connect with the Floreo Trainings team for upcoming dates, fee schedules, or group registration."
          interestOptions={detail.interestOptions}
          selectedInterest={selectedInterest}
          onInterestChange={setSelectedInterest}
          surfaceVariant="white"
        />
      </main>

      <SiteFooter activeProgramme={detail.programme} />

      <EnquiryModal
        isOpen={isRegisterModalOpen}
        onClose={() => setIsRegisterModalOpen(false)}
        programme={apiProgramme}
        title={`Register: ${detail.title}`}
        interestOptions={detail.interestOptions}
        selectedInterest={selectedInterest}
        onInterestChange={setSelectedInterest}
      />
    </div>
  );
}

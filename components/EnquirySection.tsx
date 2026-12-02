'use client';

import { useState } from 'react';
import { Mail, Phone } from 'lucide-react';
import { FLOREO_CONTACT } from '@/lib/trainings-data';

interface EnquirySectionProps {
  programme: 'OPT' | 'PECS';
  heading: string;
  description: string;
  interestOptions: string[];
  selectedInterest: string;
  onInterestChange: (value: string) => void;
  externalNotice?: string | null;
  surfaceVariant?: 'white' | 'bloom';
}

export function EnquirySection({
  programme,
  heading,
  description,
  interestOptions,
  selectedInterest,
  onInterestChange,
  externalNotice,
  surfaceVariant = 'white',
}: EnquirySectionProps) {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [message, setMessage] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [feedback, setFeedback] = useState<{
    title: string;
    detail: string;
  } | null>(null);

  const displayedFeedback =
    feedback ??
    (externalNotice
      ? {
          title: 'Brochure & Programme Details',
          detail: externalNotice,
        }
      : null);

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setErrorMsg(null);
    setIsSubmitting(true);

    try {
      const response = await fetch('/api/enquiry', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name,
          email,
          phone,
          interest: selectedInterest,
          message,
          programme,
        }),
      });

      const data = await response.json();

      if (!response.ok) {
        setErrorMsg(data.error || 'Please check all required fields.');
        return;
      }

      setFeedback({
        title: `Enquiry received (${data.referenceId})`,
        detail: `Thank you, ${data.name}. Your enquiry for ${data.interest} has been registered for ${data.email}. Our training desk will respond shortly.`,
      });
      setName('');
      setEmail('');
      setPhone('');
      setMessage('');
    } catch {
      setErrorMsg('Unable to submit your enquiry right now. Please try again.');
    } finally {
      setIsSubmitting(false);
    }
  }

  const sectionBg =
    surfaceVariant === 'white'
      ? 'bg-light-surface-container-lowest'
      : 'border-t border-light-outline-variant bg-bloom-white';

  const cardBg =
    surfaceVariant === 'white'
      ? 'bg-bloom-white'
      : 'bg-light-surface-container-lowest';

  const inputBg =
    surfaceVariant === 'white'
      ? 'bg-light-surface-container-lowest'
      : 'bg-bloom-white';

  return (
    <section id="enquiry" className={`${sectionBg} py-16`}>
      <div className="mx-auto grid max-w-7xl grid-cols-1 gap-8 px-6 lg:grid-cols-12 lg:px-8">
        <div className="flex flex-col justify-between gap-6 lg:col-span-5">
          <div className="flex flex-col gap-4">
            <p className="text-[13px] font-semibold tracking-wide text-primary-30">
              Enquiry &amp; Registration
            </p>
            <h2 className="text-[28px] font-bold leading-[34px] tracking-[-0.25px] text-prime-gray text-balance md:text-[36px] md:leading-[44px] md:tracking-[-0.5px]">
              {heading}
            </h2>
            <p className="text-base leading-[26px] text-light-on-surface-variant text-pretty">
              {description}
            </p>
          </div>

          <div
            className={`flex flex-col gap-4 rounded-[16px] border border-light-outline-variant ${cardBg} p-6`}
          >
            <div className="flex items-center gap-4">
              <Mail className="h-5 w-5 shrink-0 text-primary-30" aria-hidden="true" />
              <div>
                <p className="text-xs font-semibold text-light-on-surface-variant">
                  Direct Training Desk
                </p>
                <a
                  href={`mailto:${FLOREO_CONTACT.email}`}
                  className="text-base font-semibold text-prime-gray transition-colors hover:text-primary-30"
                >
                  {FLOREO_CONTACT.email}
                </a>
              </div>
            </div>
            <div className="flex items-center gap-4">
              <Phone className="h-5 w-5 shrink-0 text-primary-30" aria-hidden="true" />
              <div>
                <p className="text-xs font-semibold text-light-on-surface-variant">
                  Phone
                </p>
                <p className="text-base font-semibold text-prime-gray tabular-nums">
                  {FLOREO_CONTACT.phone}
                </p>
              </div>
            </div>
          </div>
        </div>

        <div
          className={`rounded-[16px] border border-light-outline-variant ${cardBg} p-8 lg:col-span-7`}
        >
          <form onSubmit={handleSubmit} className="flex flex-col gap-4">
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <label className="flex flex-col gap-1.5">
                <span className="text-[13px] font-semibold text-prime-gray">
                  Full Name
                </span>
                <input
                  type="text"
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Enter your full name"
                  className={`w-full rounded-[12px] border border-light-outline-variant ${inputBg} px-4 py-3 text-base text-prime-gray placeholder:text-light-on-surface-variant focus:border-primary-30 focus:outline-none focus:ring-2 focus:ring-blossom-green`}
                />
              </label>

              <label className="flex flex-col gap-1.5">
                <span className="text-[13px] font-semibold text-prime-gray">
                  Email Address
                </span>
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="clinician@example.org"
                  inputMode="email"
                  className={`w-full rounded-[12px] border border-light-outline-variant ${inputBg} px-4 py-3 text-base text-prime-gray placeholder:text-light-on-surface-variant focus:border-primary-30 focus:outline-none focus:ring-2 focus:ring-blossom-green`}
                />
              </label>
            </div>

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <label className="flex flex-col gap-1.5">
                <span className="text-[13px] font-semibold text-prime-gray">
                  Phone Number
                </span>
                <input
                  type="tel"
                  required
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  placeholder="+91 98000 00000"
                  inputMode="tel"
                  className={`w-full rounded-[12px] border border-light-outline-variant ${inputBg} px-4 py-3 text-base text-prime-gray placeholder:text-light-on-surface-variant focus:border-primary-30 focus:outline-none focus:ring-2 focus:ring-blossom-green`}
                />
              </label>

              <label className="flex flex-col gap-1.5">
                <span className="text-[13px] font-semibold text-prime-gray">
                  Training Interested In
                </span>
                <select
                  required
                  value={selectedInterest}
                  onChange={(e) => onInterestChange(e.target.value)}
                  className={`w-full rounded-[12px] border border-light-outline-variant ${inputBg} px-4 py-3 text-base text-prime-gray focus:border-primary-30 focus:outline-none focus:ring-2 focus:ring-blossom-green`}
                >
                  <option value="" disabled>
                    Select an option
                  </option>
                  {interestOptions.map((option) => (
                    <option key={option} value={option}>
                      {option}
                    </option>
                  ))}
                </select>
              </label>
            </div>

            <label className="flex flex-col gap-1.5">
              <span className="text-[13px] font-semibold text-prime-gray">
                Message
              </span>
              <textarea
                rows={3}
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                placeholder="Share your clinical role, team size, or questions..."
                className={`w-full rounded-[12px] border border-light-outline-variant ${inputBg} px-4 py-3 text-base text-prime-gray placeholder:text-light-on-surface-variant focus:border-primary-30 focus:outline-none focus:ring-2 focus:ring-blossom-green`}
              />
            </label>

            <div className="pt-1">
              <button
                type="submit"
                disabled={isSubmitting}
                className="inline-flex items-center justify-center gap-2 rounded-full bg-blossom-green px-7 py-3.5 text-[15px] font-semibold text-on-blossom-green transition-colors duration-150 hover:bg-primary-90 disabled:opacity-60 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-prime-gray whitespace-nowrap shrink-0"
              >
                {isSubmitting ? 'Submitting...' : 'Send Enquiry'}
              </button>
            </div>

            {errorMsg && (
              <div
                role="alert"
                className="rounded-[12px] border border-red-300 bg-red-50 p-4 text-sm text-red-900"
              >
                {errorMsg}
              </div>
            )}

            {displayedFeedback && (
              <div
                role="status"
                className="rounded-[12px] border border-blossom-green bg-secondary-95 p-4"
              >
                <p className="text-base font-semibold text-prime-gray">
                  {displayedFeedback.title}
                </p>
                <p className="mt-1 text-sm text-light-on-surface-variant">
                  {displayedFeedback.detail}
                </p>
              </div>
            )}
          </form>
        </div>
      </div>
    </section>
  );
}

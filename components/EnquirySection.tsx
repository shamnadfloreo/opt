'use client';

import { useState } from 'react';
import { Mail, Phone, MessageCircle } from 'lucide-react';
import { FLOREO_CONTACT } from '@/lib/trainings-data';

interface EnquirySectionProps {
  programme: 'OPT' | 'PECS' | 'DIR' | 'GENERAL';
  heading: string;
  description: string;
  interestOptions: string[];
  selectedInterest: string;
  onInterestChange: (value: string) => void;
  externalNotice?: string | null;
  surfaceVariant?: 'white' | 'bloom';
}

const PROFESSION_OPTIONS = [
  'Speech Therapist',
  'Occupational Therapist',
  'Special Educator',
  'Psychologist / Behaviour Therapist',
  'Developmental Pediatrician',
  'Child Development Professional',
  'Parent / Caregiver',
  'Other',
];

interface EnquiryFormProps {
  programme: 'OPT' | 'PECS' | 'DIR' | 'GENERAL';
  interestOptions: string[];
  selectedInterest: string;
  onInterestChange: (value: string) => void;
  externalNotice?: string | null;
  inputBg?: string;
}

export function EnquiryForm({
  programme,
  interestOptions,
  selectedInterest,
  onInterestChange,
  externalNotice,
  inputBg = 'bg-light-surface-container-lowest',
}: EnquiryFormProps) {
  const [profession, setProfession] = useState('');
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [location, setLocation] = useState('');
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
          profession,
          name,
          email,
          phone,
          location,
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
        title: `Enquiry received`,
        detail: `Thank you, ${data.name}. Your enquiry for ${data.interest} has been registered for ${data.email}. Our training desk will respond shortly.`,
      });
      setProfession('');
      setName('');
      setEmail('');
      setPhone('');
      setLocation('');
      setMessage('');
    } catch {
      setErrorMsg('Unable to submit your enquiry right now. Please try again.');
    } finally {
      setIsSubmitting(false);
    }
  }

  return (
    <form onSubmit={handleSubmit} className="flex flex-col gap-4">
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        <label className="flex flex-col gap-1.5">
          <span className="text-[13px] font-semibold ">
            Profession
          </span>
          <select
            required
            value={profession}
            onChange={(e) => setProfession(e.target.value)}
            className={`w-full rounded-[10px] border border-light-outline-variant ${inputBg} px-4 py-3 text-base  focus:border-primary-30 focus:outline-none focus:ring-2 focus:ring-blossom-green`}
          >
            <option value="" disabled>
              Select your profession
            </option>
            {PROFESSION_OPTIONS.map((option) => (
              <option key={option} value={option}>
                {option}
              </option>
            ))}
          </select>
        </label>

        <label className="flex flex-col gap-1.5">
          <span className="text-[13px] font-semibold ">
            What are you looking for
          </span>
          <select
            required
            value={selectedInterest}
            onChange={(e) => onInterestChange(e.target.value)}
            className={`w-full rounded-[10px] border border-light-outline-variant ${inputBg} px-4 py-3 text-base  focus:border-primary-30 focus:outline-none focus:ring-2 focus:ring-blossom-green`}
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

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        <label className="flex flex-col gap-1.5">
          <span className="text-[13px] font-semibold ">
            Phone Number
          </span>
          <input
            type="tel"
            required
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
            placeholder="+91 98000 00000"
            inputMode="tel"
            className={`w-full rounded-[10px] border border-light-outline-variant ${inputBg} px-4 py-3 text-base  placeholder:text-light-on-surface-variant focus:border-primary-30 focus:outline-none focus:ring-2 focus:ring-blossom-green`}
          />
        </label>

        <label className="flex flex-col gap-1.5">
          <span className="text-[13px] font-semibold ">
            Full Name
          </span>
          <input
            type="text"
            required
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="Enter your full name"
            className={`w-full rounded-[10px] border border-light-outline-variant ${inputBg} px-4 py-3 text-base  placeholder:text-light-on-surface-variant focus:border-primary-30 focus:outline-none focus:ring-2 focus:ring-blossom-green`}
          />
        </label>
      </div>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        <label className="flex flex-col gap-1.5">
          <span className="text-[13px] font-semibold ">
            Location
          </span>
          <input
            type="text"
            required
            value={location}
            onChange={(e) => setLocation(e.target.value)}
            placeholder="City, State"
            className={`w-full rounded-[10px] border border-light-outline-variant ${inputBg} px-4 py-3 text-base  placeholder:text-light-on-surface-variant focus:border-primary-30 focus:outline-none focus:ring-2 focus:ring-blossom-green`}
          />
        </label>

        <label className="flex flex-col gap-1.5">
          <span className="text-[13px] font-semibold ">
            Email Address
          </span>
          <input
            type="email"
            required
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="clinician@example.org"
            inputMode="email"
            className={`w-full rounded-[10px] border border-light-outline-variant ${inputBg} px-4 py-3 text-base  placeholder:text-light-on-surface-variant focus:border-primary-30 focus:outline-none focus:ring-2 focus:ring-blossom-green`}
          />
        </label>
      </div>

      <label className="flex flex-col gap-1.5">
        <span className="text-[13px] font-semibold ">
          Message
        </span>
        <textarea
          rows={3}
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          placeholder="Share your clinical role, team size, or questions..."
          className={`w-full rounded-[10px] border border-light-outline-variant ${inputBg} px-4 py-3 text-base  placeholder:text-light-on-surface-variant focus:border-primary-30 focus:outline-none focus:ring-2 focus:ring-blossom-green`}
        />
      </label>

      <div className="pt-1">
        <button
          type="submit"
          disabled={isSubmitting}
          className="ctaBtn gap-2 disabled:opacity-60 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-prime-gray whitespace-nowrap shrink-0"
        >
          {isSubmitting ? 'Submitting...' : 'Send Enquiry'}
        </button>
      </div>

      {errorMsg && (
        <div
          role="alert"
          className="rounded-[10px] border border-red-300 bg-red-50 p-4 text-sm text-red-900"
        >
          {errorMsg}
        </div>
      )}

      {displayedFeedback && (
        <div
          role="status"
          className="rounded-[10px] border border-blossom-green bg-secondary-95 p-4"
        >
          <p className="text-base font-semibold ">
            {displayedFeedback.title}
          </p>
          <p className="mt-1 text-sm text-light-on-surface-variant">
            {displayedFeedback.detail}
          </p>
        </div>
      )}
    </form>
  );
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

  const sectionBg =
    surfaceVariant === 'white'
      ? 'bg-[#FCF9EC]'
      : 'bg-bloom-white';

  const cardBg =
    surfaceVariant === 'white'
      ? 'bg-bloom-white'
      : 'bg-light-surface-container-lowest';

  const inputBg =
    surfaceVariant === 'white'
      ? 'bg-light-surface-container-lowest'
      : 'bg-[#FCF9EC]';

  return (
    <section id="enquiry" className="bg-[#B2EAD3]/40 py-16">
      <div className="mx-auto grid max-w-[1380px] grid-cols-1 gap-8 px-6 lg:grid-cols-12 lg:px-8">
        <div className="flex flex-col justify-between gap-6 lg:col-span-5">
          <div className="flex flex-col gap-4">
            <p className="text-[16px] font-semibold tracking-wide text-primary-30">
              Enquiry &amp; registration
            </p>
            <h2 className="text-[36px] font-bold leading-[44px] tracking-[-0.5px] text-balance">
              {heading}
            </h2>
            <p className="text-[20px] leading-[30px] text-light-on-surface-variant text-pretty">
              {description}
            </p>
          </div>

          <div
            className={`flex flex-col gap-4 rounded-[10px] py-8 `}
          >
            <div className="flex items-center gap-4">
              <Mail className="h-5 w-5 shrink-0 text-primary-30" aria-hidden="true" />
              <div>
                <p className="text-xs font-semibold text-light-on-surface-variant">
                  Direct Training Desk
                </p>
                <a
                  href={`mailto:${FLOREO_CONTACT.email}`}
                  className="text-base font-semibold transition-colors hover:text-primary-30"
                >
                  {FLOREO_CONTACT.email}
                </a>
              </div>
            </div>

            <div className="flex items-center gap-4">
              <Phone className="h-5 w-5 shrink-0 text-primary-30" aria-hidden="true" />
              <div>
                <p className="text-xs font-semibold text-light-on-surface-variant">
                  Phone &amp; Landline
                </p>
                <div className="flex gap-2">
                  <a
                    href={`tel:${FLOREO_CONTACT.phone.replace(/\s+/g, '')}`}
                    className="text-base font-semibold tabular-nums transition-colors hover:text-primary-30"
                  >
                    {FLOREO_CONTACT.phone}
                  </a>
                  <a
                    href={FLOREO_CONTACT.landlineHref}
                    className="text-base font-semibold tabular-nums transition-colors hover:text-primary-30"
                  >
                    {FLOREO_CONTACT.landline}
                  </a>
                </div>
              </div>
            </div>

            {/* <div className="flex items-center gap-4">
              <MessageCircle className="h-5 w-5 shrink-0 text-primary-30" aria-hidden="true" />
              <div>
                <p className="text-xs font-semibold text-light-on-surface-variant">
                  WhatsApp
                </p>
                <a
                  href={`https://wa.me/${FLOREO_CONTACT.whatsapp}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-base font-semibold transition-colors hover:text-primary-30"
                >
                  {FLOREO_CONTACT.whatsapp}
                </a>
              </div>
            </div> */}
          </div>
        </div>

        <div
          className={`rounded-[10px] p-8 lg:col-span-7`}
        >
          <EnquiryForm
            programme={programme}
            interestOptions={interestOptions}
            selectedInterest={selectedInterest}
            onInterestChange={onInterestChange}
            externalNotice={externalNotice}
            inputBg={inputBg}
          />
        </div>
      </div>
    </section>
  );
}

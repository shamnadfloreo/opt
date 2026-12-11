'use client';

import { useEffect } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { X } from 'lucide-react';
import { EnquiryForm } from './EnquirySection';

interface EnquiryModalProps {
  isOpen: boolean;
  onClose: () => void;
  programme: 'OPT' | 'PECS' | 'DIR' | 'GENERAL';
  title?: string;
  description?: string;
  interestOptions: string[];
  selectedInterest: string;
  onInterestChange: (value: string) => void;
}

export function EnquiryModal({
  isOpen,
  onClose,
  programme,
  title = 'Training Registration & Enquiry',
  description = 'Complete your details below and our training desk will respond with cohort schedules and registration assistance.',
  interestOptions,
  selectedInterest,
  onInterestChange,
}: EnquiryModalProps) {
  useEffect(() => {
    if (!isOpen) return;
    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === 'Escape') onClose();
    }
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.18 }}
          className="fixed inset-0 z-50 flex items-center justify-center bg-secondary-10/80 p-4"
          role="dialog"
          aria-modal="true"
          aria-labelledby="enquiry-modal-title"
          onClick={(e) => {
            if (e.target === e.currentTarget) onClose();
          }}
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.97, y: 8 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.97, y: 8 }}
            transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
            className="max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-[10px] bg-[#FCF9EC] p-6 text-prime-gray shadow-xl sm:p-8"
          >
            <div className="mb-6 flex items-start justify-between gap-4">
              <div>
                <p className="text-[16px] font-semibold text-primary-30">
                  Enquiry &amp; registration
                </p>
                <h3
                  id="enquiry-modal-title"
                  className="mt-1 text-[28px] font-bold leading-[34px] tracking-[-0.25px]"
                >
                  {title}
                </h3>
                <p className="mt-1 text-[16px] leading-[24px] text-light-on-surface-variant">
                  {description}
                </p>
              </div>
              <button
                type="button"
                aria-label="Close registration modal"
                onClick={onClose}
                className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-[10px] bg-[#B2EAD3] text-prime-gray transition-colors hover:bg-blossom-green"
              >
                <X className="h-5 w-5" aria-hidden="true" />
              </button>
            </div>

            <EnquiryForm
              programme={programme}
              interestOptions={interestOptions}
              selectedInterest={selectedInterest}
              onInterestChange={onInterestChange}
              inputBg="bg-light-surface-container-lowest"
            />
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

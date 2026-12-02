'use client';

import { useEffect } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { ArrowLeft, ArrowRight, X } from 'lucide-react';
import type { GalleryItem } from '@/lib/trainings-data';
import { ResilientImage } from './ResilientImage';

interface GalleryLightboxProps {
  items: GalleryItem[];
  activeIndex: number | null;
  onSelectIndex: (index: number) => void;
  onClose: () => void;
}

export function GalleryLightbox({
  items,
  activeIndex,
  onSelectIndex,
  onClose,
}: GalleryLightboxProps) {
  const isOpen = activeIndex !== null && items.length > 0;
  const safeIndex =
    activeIndex !== null
      ? ((activeIndex % items.length) + items.length) % items.length
      : 0;
  const currentItem = items[safeIndex];

  useEffect(() => {
    if (!isOpen) return;
    function handleKeyDown(e: KeyboardEvent) {
      if (e.key === 'Escape') {
        onClose();
      } else if (e.key === 'ArrowLeft') {
        onSelectIndex((safeIndex - 1 + items.length) % items.length);
      } else if (e.key === 'ArrowRight') {
        onSelectIndex((safeIndex + 1) % items.length);
      }
    }
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, safeIndex, items.length, onClose, onSelectIndex]);

  return (
    <AnimatePresence>
      {isOpen && currentItem && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.18 }}
          className="fixed inset-0 z-50 flex items-center justify-center bg-secondary-10/85 p-4"
          role="dialog"
          aria-modal="true"
          aria-labelledby="lightbox-caption"
          onClick={(e) => {
            if (e.target === e.currentTarget) onClose();
          }}
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.97, y: 8 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.97, y: 8 }}
            transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
            className="relative w-full max-w-4xl overflow-hidden rounded-[20px] border border-light-outline-variant bg-light-surface-container-lowest shadow-xl"
          >
            <div className="flex items-center justify-between gap-4 border-b border-light-outline-variant px-6 py-4">
              <p id="lightbox-caption" className="text-base font-semibold text-prime-gray">
                {currentItem.caption}
              </p>
              <button
                type="button"
                aria-label="Close lightbox"
                onClick={onClose}
                className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-light-outline-variant text-prime-gray transition-colors hover:bg-secondary-95"
              >
                <X className="h-5 w-5" aria-hidden="true" />
              </button>
            </div>

            <div className="bg-bloom-white p-4">
              <ResilientImage
                src={currentItem.src}
                alt={currentItem.alt}
                containerClassName="aspect-[16/10] max-h-[68vh] w-full rounded"
                className="object-contain"
                sizes="(max-width: 1024px) 100vw, 896px"
              />
            </div>

            <div className="flex items-center justify-between border-t border-light-outline-variant px-6 py-3">
              <button
                type="button"
                onClick={() =>
                  onSelectIndex((safeIndex - 1 + items.length) % items.length)
                }
                className="inline-flex items-center gap-1.5 rounded-full px-4 py-2 text-[13px] font-semibold text-prime-gray transition-colors hover:bg-secondary-95 whitespace-nowrap shrink-0"
              >
                <ArrowLeft className="h-4 w-4" aria-hidden="true" />
                <span>Previous</span>
              </button>

              <span className="font-mono text-sm text-light-on-surface-variant tabular-nums">
                {safeIndex + 1} / {items.length}
              </span>

              <button
                type="button"
                onClick={() => onSelectIndex((safeIndex + 1) % items.length)}
                className="inline-flex items-center gap-1.5 rounded-full px-4 py-2 text-[13px] font-semibold text-prime-gray transition-colors hover:bg-secondary-95 whitespace-nowrap shrink-0"
              >
                <span>Next</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

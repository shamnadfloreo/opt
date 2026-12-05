'use client';

import { useEffect } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { MonitorPlay, X } from 'lucide-react';
import type { VideoItem } from '@/lib/trainings-data';

interface VideoModalProps {
  video: VideoItem | null;
  onClose: () => void;
}

function VideoModalContent({
  video,
  onClose,
}: {
  video: VideoItem;
  onClose: () => void;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.97, y: 8 }}
      animate={{ opacity: 1, scale: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.97, y: 8 }}
      transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
      className="w-full max-w-3xl overflow-hidden rounded-[10px] border border-light-outline-variant bg-prime-gray text-on-prime-gray shadow-xl"
    >
      <div className="flex items-center justify-between gap-4 border-b border-secondary-20 px-6 py-4">
        <div className="flex items-center gap-2.5 min-w-0">
          <MonitorPlay
            className="h-5 w-5 shrink-0 text-blossom-green"
            aria-hidden="true"
          />
          <h3
            id="video-modal-title"
            className="truncate text-base font-semibold text-bloom-white"
          >
            {video.title}
          </h3>
        </div>
        <button
          type="button"
          aria-label="Close video player"
          onClick={onClose}
          className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-secondary-20 text-bloom-white transition-colors hover:bg-secondary-20"
        >
          <X className="h-5 w-5" aria-hidden="true" />
        </button>
      </div>

      <div className="aspect-video w-full bg-black">
        <iframe
          src={
            video.vimeoUrl ??
            'https://player.vimeo.com/video/1227670327?autoplay=1&title=0&byline=0&portrait=0'
          }
          title={video.title}
          className="h-full w-full"
          allow="autoplay; fullscreen; picture-in-picture"
          allowFullScreen
        />
      </div>
    </motion.div>
  );
}

export function VideoModal({ video, onClose }: VideoModalProps) {
  useEffect(() => {
    if (!video) return;
    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === 'Escape') onClose();
    }
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [video, onClose]);

  return (
    <AnimatePresence>
      {video && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.18 }}
          className="fixed inset-0 z-50 flex items-center justify-center bg-secondary-10/80 p-4"
          role="dialog"
          aria-modal="true"
          aria-labelledby="video-modal-title"
          onClick={(e) => {
            if (e.target === e.currentTarget) onClose();
          }}
        >
          <VideoModalContent key={video.id} video={video} onClose={onClose} />
        </motion.div>
      )}
    </AnimatePresence>
  );
}

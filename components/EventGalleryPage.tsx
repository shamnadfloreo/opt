'use client';

import Link from 'next/link';
import { useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  Calendar,
  Images,
  MapPin,
  Play,
  PlayCircle,
} from 'lucide-react';
import {
  getPaginatedEventPhotos,
  PROGRAMME_GALLERY_DATA,
  type ProgrammeSlug,
  type VideoItem,
} from '@/lib/trainings-data';
import { GalleryLightbox } from './GalleryLightbox';
import { HorizontalCarousel } from './HorizontalCarousel';
import { ResilientImage } from './ResilientImage';
import { SiteFooter } from './SiteFooter';
import { SiteHeader } from './SiteHeader';
import { VideoModal } from './VideoModal';

interface EventGalleryPageProps {
  programme: ProgrammeSlug;
  levelSlug: string;
  locationSlug: string;
}

const PAGE_SIZE = 20;

export function EventGalleryPage({
  programme,
  levelSlug,
  locationSlug,
}: EventGalleryPageProps) {
  const programmeData = PROGRAMME_GALLERY_DATA[programme];
  const levelData = programmeData.levels.find((l) => l.slug === levelSlug);
  const eventData = levelData?.events.find((e) => e.slug === locationSlug);

  const [filter, setFilter] = useState<'all' | 'photos' | 'videos'>('all');
  const [currentPage, setCurrentPage] = useState(1);
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);
  const [activeVideo, setActiveVideo] = useState<VideoItem | null>(null);

  if (!levelData || !eventData) {
    return null;
  }

  const totalPhotos = eventData.photoCount;
  const totalPages = Math.max(1, Math.ceil(totalPhotos / PAGE_SIZE));
  const safePage = Math.min(Math.max(1, currentPage), totalPages);
  const highlightPhotos = getPaginatedEventPhotos(eventData, 1, 6);
  const pagePhotos = getPaginatedEventPhotos(eventData, safePage, PAGE_SIZE);
  const videos = eventData.videos ?? [];

  const startItem = (safePage - 1) * PAGE_SIZE + 1;
  const endItem = Math.min(safePage * PAGE_SIZE, totalPhotos);

  function handlePageChange(nextPage: number) {
    setCurrentPage(nextPage);
    setLightboxIndex(null);
    const el = document.getElementById('photos-grid');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  }

  return (
    <div id="top" className="min-h-screen overflow-x-clip bg-bloom-white">
      <SiteHeader activeProgramme={programme} />

      <main>
        {/* HEADER BANNER */}
        <section className="bg-[#B2EAD3] py-14">
          <div className="mx-auto max-w-[1380px] px-6 lg:px-8">
            <Link
              href={`/gallery/${programme}/${levelSlug}`}
              className="mb-6 inline-flex items-center gap-2 text-[16px] font-semibold text-primary-30 hover:underline"
            >
              <ArrowLeft className="h-4 w-4" aria-hidden="true" />
              <span>Back to {levelData.title} Gallery</span>
            </Link>

            <div className="flex flex-wrap items-center gap-4 text-[16px] font-semibold text-primary-30">
              <span className="inline-flex items-center gap-1.5">
                <MapPin className="h-4 w-4" aria-hidden="true" />
                {eventData.location}
              </span>
              <span className="inline-flex items-center gap-1.5">
                <Calendar className="h-4 w-4" aria-hidden="true" />
                {eventData.date}
              </span>
              <span className="inline-flex items-center gap-1.5">
                <Images className="h-4 w-4" aria-hidden="true" />
                {totalPhotos} Photos
              </span>
              {videos.length > 0 && (
                <span className="inline-flex items-center gap-1.5">
                  <PlayCircle className="h-4 w-4" aria-hidden="true" />
                  {videos.length} Videos
                </span>
              )}
            </div>

            <h1 className="mt-2 text-[36px] font-bold leading-[44px] tracking-[-0.5px] text-prime-gray md:text-[56px] md:leading-[64px]">
              {eventData.title}
            </h1>
            <p className="mt-3 max-w-2xl text-[20px] leading-[30px] text-light-on-surface-variant">
              {eventData.subtitle}
            </p>

            {/* Filter Tabs */}
            <div className="mt-6 flex flex-wrap items-center gap-3">
              <button
                type="button"
                onClick={() => setFilter('all')}
                className={`rounded-[10px] px-5 py-2.5 text-[16px] font-semibold transition-colors ${
                  filter === 'all'
                    ? 'bg-prime-gray text-bloom-white'
                    : 'bg-[#FCF9EC] text-prime-gray hover:bg-bloom-white'
                }`}
              >
                All Media ({totalPhotos + videos.length})
              </button>
              <button
                type="button"
                onClick={() => setFilter('photos')}
                className={`rounded-[10px] px-5 py-2.5 text-[16px] font-semibold transition-colors ${
                  filter === 'photos'
                    ? 'bg-prime-gray text-bloom-white'
                    : 'bg-[#FCF9EC] text-prime-gray hover:bg-bloom-white'
                }`}
              >
                Photos ({totalPhotos})
              </button>
              {videos.length > 0 && (
                <button
                  type="button"
                  onClick={() => setFilter('videos')}
                  className={`rounded-[10px] px-5 py-2.5 text-[16px] font-semibold transition-colors ${
                    filter === 'videos'
                      ? 'bg-prime-gray text-bloom-white'
                      : 'bg-[#FCF9EC] text-prime-gray hover:bg-bloom-white'
                  }`}
                >
                  Videos ({videos.length})
                </button>
              )}
            </div>
          </div>
        </section>

        {/* FEATURED 16:9 HIGHLIGHT CAROUSEL + PAGINATED MOMENTS & MILESTONES GRID */}
        {(filter === 'all' || filter === 'photos') && (
          <section id="photos-grid" className="bg-[#FCF9EC] py-14">
            <div className="mx-auto max-w-[1380px] px-6 lg:px-8">
              {/* Top 16:9 Highlight Carousel */}
              {highlightPhotos.length > 0 && safePage === 1 && (
                <div className="mb-14">
                  <HorizontalCarousel
                    leftLabel="Previous highlight photo"
                    rightLabel="Next highlight photo"
                    paused={lightboxIndex !== null || activeVideo !== null}
                  >
                    {highlightPhotos.map((item, idx) => (
                      <button
                        key={`highlight-${idx}`}
                        type="button"
                        onClick={() => setLightboxIndex(idx)}
                        aria-label={`Open photo ${idx + 1} in lightbox`}
                        className="group w-full shrink-0 snap-start overflow-hidden rounded-[10px] focus-visible:outline-2 focus-visible:outline-prime-gray"
                      >
                        <ResilientImage
                          src={item.src}
                          alt={item.alt}
                          containerClassName="aspect-video w-full overflow-hidden"
                          className="h-full w-full object-cover transition-transform duration-200 group-hover:scale-[1.02]"
                          sizes="(max-width: 1380px) 100vw, 1380px"
                        />
                      </button>
                    ))}
                  </HorizontalCarousel>
                </div>
              )}

              {/* Moments & Milestones Header */}
              <div className="mb-8 flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
                <div className="max-w-xl">
                  <p className="text-[16px] font-semibold text-primary-30">
                    Gallery
                  </p>
                  <h2 className="mt-1 text-[36px] font-bold leading-[44px] tracking-[-0.5px]">
                    Moments &amp; Milestones
                  </h2>
                </div>
                <p className="max-w-md text-[18px] leading-[28px] text-light-on-surface-variant">
                  Showing {startItem}–{endItem} of {totalPhotos} photos (Page{' '}
                  {safePage} of {totalPages})
                </p>
              </div>

              {/* Alternating 2-Column / 3-Column 16:9 Image-Only Grid (20 per page) */}
              <div className="grid grid-cols-1 gap-4 md:grid-cols-6">
                {pagePhotos.map((item, idx) => {
                  const isTwoColRow = idx % 5 < 2;
                  return (
                    <button
                      key={`photo-${safePage}-${idx}`}
                      type="button"
                      onClick={() => setLightboxIndex(idx)}
                      aria-label={`Open photo ${startItem + idx} in lightbox`}
                      className={`group overflow-hidden rounded-[10px] focus-visible:outline-2 focus-visible:outline-prime-gray ${
                        isTwoColRow ? 'md:col-span-3' : 'md:col-span-2'
                      }`}
                    >
                      <ResilientImage
                        src={item.src}
                        alt={item.alt}
                        containerClassName="aspect-video w-full overflow-hidden"
                        className="h-full w-full object-cover transition-transform duration-200 group-hover:scale-[1.03]"
                        sizes={
                          isTwoColRow
                            ? '(max-width: 768px) 100vw, 50vw'
                            : '(max-width: 768px) 100vw, 33vw'
                        }
                      />
                    </button>
                  );
                })}
              </div>

              {/* Pagination Controls (20 images per page) */}
              {totalPages > 1 && (
                <nav
                  aria-label="Gallery pagination"
                  className="mt-10 flex flex-wrap items-center justify-center gap-2"
                >
                  <button
                    type="button"
                    disabled={safePage === 1}
                    onClick={() => handlePageChange(safePage - 1)}
                    className="inline-flex h-11 items-center gap-1.5 rounded-[10px] bg-[#B2EAD3] px-4 text-[16px] font-semibold text-prime-gray transition-colors hover:bg-blossom-green disabled:cursor-not-allowed disabled:opacity-40"
                  >
                    <ArrowLeft className="h-4 w-4" aria-hidden="true" />
                    <span>Previous</span>
                  </button>

                  {Array.from({ length: totalPages }, (_, i) => i + 1).map(
                    (pageNum) => (
                      <button
                        key={pageNum}
                        type="button"
                        onClick={() => handlePageChange(pageNum)}
                        aria-current={pageNum === safePage ? 'page' : undefined}
                        className={`inline-flex h-11 min-w-[44px] items-center justify-center rounded-[10px] px-3 text-[16px] font-semibold transition-colors ${
                          pageNum === safePage
                            ? 'bg-prime-gray text-bloom-white'
                            : 'bg-[#B2EAD3] text-prime-gray hover:bg-blossom-green'
                        }`}
                      >
                        {pageNum}
                      </button>
                    )
                  )}

                  <button
                    type="button"
                    disabled={safePage === totalPages}
                    onClick={() => handlePageChange(safePage + 1)}
                    className="inline-flex h-11 items-center gap-1.5 rounded-[10px] bg-[#B2EAD3] px-4 text-[16px] font-semibold text-prime-gray transition-colors hover:bg-blossom-green disabled:cursor-not-allowed disabled:opacity-40"
                  >
                    <span>Next</span>
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </button>
                </nav>
              )}
            </div>
          </section>
        )}

        {/* VIDEOS GRID */}
        {(filter === 'all' || filter === 'videos') && videos.length > 0 && (
          <section className="bg-[#B2EAD3]/30 py-14">
            <div className="mx-auto max-w-[1380px] px-6 lg:px-8">
              <div className="mb-8 max-w-2xl">
                <p className="text-[16px] font-semibold text-primary-30">
                  Event videos
                </p>
                <h2 className="mt-1 text-[36px] font-bold leading-[44px] tracking-[-0.5px]">
                  Cohort Videos ({videos.length})
                </h2>
              </div>

              <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
                {videos.map((video) => (
                  <button
                    key={video.id}
                    type="button"
                    onClick={() => setActiveVideo(video)}
                    className="group flex flex-col overflow-hidden rounded-[10px] bg-[#FCF9EC] text-left transition-shadow duration-150 hover:shadow-md"
                  >
                    <div className="relative w-full">
                      <ResilientImage
                        src={video.thumbnail}
                        alt={video.alt}
                        containerClassName="aspect-video w-full"
                        sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                      />
                      <div className="absolute inset-0 flex items-center justify-center bg-prime-gray/30">
                        <span className="inline-flex h-12 w-12 items-center justify-center rounded-full bg-blossom-green text-on-blossom-green transition-transform duration-150 group-hover:scale-105">
                          <Play className="h-5 w-5 fill-current ml-0.5" aria-hidden="true" />
                        </span>
                      </div>
                    </div>
                    <div className="flex flex-1 flex-col gap-1 p-4">
                      <p className="text-[20px] font-bold">{video.shortTitle}</p>
                      <p className="text-[18px] leading-[26px] text-light-on-surface-variant">
                        {video.caption}
                      </p>
                    </div>
                  </button>
                ))}
              </div>
            </div>
          </section>
        )}
      </main>

      <SiteFooter activeProgramme={programme} />

      <GalleryLightbox
        items={pagePhotos}
        activeIndex={lightboxIndex}
        onSelectIndex={setLightboxIndex}
        onClose={() => setLightboxIndex(null)}
      />
      <VideoModal video={activeVideo} onClose={() => setActiveVideo(null)} />
    </div>
  );
}


// gallery page a specific event(training /workshop in a specific place)
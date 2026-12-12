import { notFound } from 'next/navigation';
import type { Metadata } from 'next';
import { EventGalleryPage } from '@/components/EventGalleryPage';
import {
  PROGRAMME_GALLERY_DATA,
  type ProgrammeSlug,
} from '@/lib/trainings-data';

function isValidProgramme(value: string): value is ProgrammeSlug {
  return value === 'opt' || value === 'pecs' || value === 'dir';
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ programme: string; level: string; location: string }>;
}): Promise<Metadata> {
  const { programme, level, location } = await params;
  if (!isValidProgramme(programme)) {
    return { title: 'Gallery | Floreo Trainings' };
  }
  const levelData = PROGRAMME_GALLERY_DATA[programme].levels.find(
    (l) => l.slug === level
  );
  const eventData = levelData?.events.find((e) => e.slug === location);
  return {
    title: eventData
      ? `${eventData.title} (${eventData.date}) | Floreo Trainings`
      : 'Gallery | Floreo Trainings',
  };
}

export default async function GalleryLocationRoute({
  params,
}: {
  params: Promise<{ programme: string; level: string; location: string }>;
}) {
  const { programme, level, location } = await params;
  if (!isValidProgramme(programme)) notFound();

  const levelData = PROGRAMME_GALLERY_DATA[programme].levels.find(
    (l) => l.slug === level
  );
  const exists = levelData?.events.some((e) => e.slug === location);
  if (!exists) notFound();

  return (
    <EventGalleryPage
      programme={programme}
      levelSlug={level}
      locationSlug={location}
    />
  );
}

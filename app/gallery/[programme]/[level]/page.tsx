import { notFound } from 'next/navigation';
import type { Metadata } from 'next';
import { LevelGalleryPage } from '@/components/LevelGalleryPage';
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
  params: Promise<{ programme: string; level: string }>;
}): Promise<Metadata> {
  const { programme, level } = await params;
  if (!isValidProgramme(programme)) {
    return { title: 'Gallery | Floreo Trainings' };
  }
  const levelData = PROGRAMME_GALLERY_DATA[programme].levels.find(
    (l) => l.slug === level
  );
  return {
    title: levelData
      ? `${levelData.title} Gallery | Floreo Trainings`
      : 'Gallery | Floreo Trainings',
  };
}

export default async function GalleryLevelRoute({
  params,
}: {
  params: Promise<{ programme: string; level: string }>;
}) {
  const { programme, level } = await params;
  if (!isValidProgramme(programme)) notFound();

  const exists = PROGRAMME_GALLERY_DATA[programme].levels.some(
    (l) => l.slug === level
  );
  if (!exists) notFound();

  return <LevelGalleryPage programme={programme} levelSlug={level} />;
}

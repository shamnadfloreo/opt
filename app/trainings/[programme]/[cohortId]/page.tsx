import { notFound } from 'next/navigation';
import type { Metadata } from 'next';
import { TrainingDetailPage } from '@/components/TrainingDetailPage';
import {
  getTrainingCohortDetail,
  type ProgrammeSlug,
} from '@/lib/trainings-data';

function isValidProgramme(value: string): value is ProgrammeSlug {
  return value === 'opt' || value === 'pecs' || value === 'dir';
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ programme: string; cohortId: string }>;
}): Promise<Metadata> {
  const { programme, cohortId } = await params;
  if (!isValidProgramme(programme)) {
    return { title: 'Training Details | Floreo Trainings' };
  }
  const detail = getTrainingCohortDetail(programme, cohortId);
  return {
    title: detail
      ? `${detail.title} | Floreo Trainings`
      : 'Training Details | Floreo Trainings',
    description: detail?.description,
  };
}

export default async function TrainingCohortDetailRoute({
  params,
}: {
  params: Promise<{ programme: string; cohortId: string }>;
}) {
  const { programme, cohortId } = await params;
  if (!isValidProgramme(programme)) notFound();

  const detail = getTrainingCohortDetail(programme, cohortId);
  if (!detail) notFound();

  return <TrainingDetailPage detail={detail} />;
}

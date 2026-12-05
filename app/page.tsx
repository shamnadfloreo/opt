import type { Metadata } from 'next';
import { TrainingsIndexPage } from '@/components/TrainingsIndexPage';

export const metadata: Metadata = {
  title: 'Floreo Trainings | OPT & PECS® International Programmes',
  description:
    'Explore accredited Oral Placement Therapy (OPT) and PECS® Level 1 Foundation Training programmes through Floreo Trainings.',
};

export default function HomePage() {
  return <TrainingsIndexPage />;
}

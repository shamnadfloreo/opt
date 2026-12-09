import type { Metadata } from 'next';
import { DirTrainingPage } from '@/components/DirTrainingPage';

export const metadata: Metadata = {
  title: 'DIR® – DIRFloortime® Training | Floreo Trainings',
  description:
    'Explore Developmental, Individual-differences, and Relationship-based (DIR®) training programmes through Floreo Trainings.',
};

export default function DirPage() {
  return <DirTrainingPage />;
}

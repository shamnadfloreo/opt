import type { Metadata } from 'next';
import { PecsTrainingPage } from '@/components/PecsTrainingPage';

export const metadata: Metadata = {
  title: 'PECS® Level 1 Foundation Training | Floreo Trainings',
  description:
    'Learn the Picture Exchange Communication System through official PECS® Level 1 Foundation Training delivered in partnership with Pyramid Educational Consultants.',
};

export default function PecsPage() {
  return <PecsTrainingPage />;
}

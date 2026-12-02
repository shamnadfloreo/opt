import type { Metadata } from 'next';
import { OptTrainingPage } from '@/components/OptTrainingPage';

export const metadata: Metadata = {
  title: 'OPT – Oral Placement Therapy | Floreo Trainings',
  description:
    'Explore Oral Placement Therapy training with internationally recognised TalkTools® faculty through Floreo Trainings.',
};

export default function HomePage() {
  return <OptTrainingPage />;
}

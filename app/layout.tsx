import type { Metadata } from 'next';
import { Source_Code_Pro } from 'next/font/google';
import { WhatsAppFAB } from '@/components/WhatsAppFAB';
import './globals.css';

const sourceCodePro = Source_Code_Pro({
  subsets: ['latin'],
  weight: ['400', '500', '600'],
  variable: '--font-source-code-pro',
  display: 'swap',
});

export const metadata: Metadata = {
  title: 'Floreo Trainings | OPT & PECS® Level 1 Foundation Training',
  description:
    'International clinical professional training programmes in Oral Placement Therapy (OPT) and PECS® Level 1 Foundation Training by Floreo Trainings.',
  openGraph: {
    title: 'Floreo Trainings | OPT & PECS® Level 1 Foundation Training',
    description:
      'International clinical professional training programmes in Oral Placement Therapy (OPT) and PECS® Level 1 Foundation Training by Floreo Trainings.',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Floreo Trainings | OPT & PECS® Level 1 Foundation Training',
    description:
      'International clinical professional training programmes in Oral Placement Therapy (OPT) and PECS® Level 1 Foundation Training by Floreo Trainings.',
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html
      lang="en"
      className={sourceCodePro.variable}
    >
      <body
        suppressHydrationWarning
        className="min-h-screen bg-bloom-white  font-body antialiased selection:bg-blossom-green selection:text-on-blossom-green"
      >
        {children}
        <WhatsAppFAB />
      </body>
    </html>
  );
}

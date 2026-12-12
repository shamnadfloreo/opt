import Link from 'next/link';
import { notFound } from 'next/navigation';
import type { Metadata } from 'next';
import { ArrowLeft } from 'lucide-react';
import { ResilientImage } from '@/components/ResilientImage';
import { SiteFooter } from '@/components/SiteFooter';
import { SiteHeader } from '@/components/SiteHeader';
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
  params: Promise<{ programme: string }>;
}): Promise<Metadata> {
  const { programme } = await params;
  if (!isValidProgramme(programme)) {
    return { title: 'Gallery | Floreo Trainings' };
  }
  return {
    title: `${PROGRAMME_GALLERY_DATA[programme].programmeName} Gallery | Floreo Trainings`,
  };
}

export default async function ProgrammeGalleryRoute({
  params,
}: {
  params: Promise<{ programme: string }>;
}) {
  const { programme } = await params;
  if (!isValidProgramme(programme)) notFound();

  const data = PROGRAMME_GALLERY_DATA[programme];

  return (
    <div id="top" className="min-h-screen overflow-x-clip bg-bloom-white">
      <SiteHeader activeProgramme={programme} />

      <main>
        <section className="bg-[#B2EAD3] py-14">
          <div className="mx-auto max-w-[1380px] px-6 lg:px-8">
            <Link
              href="/gallery"
              className="mb-6 inline-flex items-center gap-2 text-[16px] font-semibold text-primary-30 hover:underline"
            >
              <ArrowLeft className="h-4 w-4" aria-hidden="true" />
              <span>All Training Galleries</span>
            </Link>
            <p className="text-[16px] font-semibold text-primary-30">
              Training gallery
            </p>
            <h1 className="mt-1 text-[36px] font-bold leading-[44px] tracking-[-0.5px] text-prime-gray md:text-[56px] md:leading-[64px]">
              {data.programmeName}
            </h1>
          </div>
        </section>

        <section className="bg-[#FCF9EC] py-14">
          <div className="mx-auto max-w-[1380px] px-6 lg:px-8">
            <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
              {data.levels.map((level) => (
                <Link
                  key={level.slug}
                  href={`/gallery/${programme}/${level.slug}`}
                  className="group flex h-full flex-col overflow-hidden rounded-[10px] bg-[#B2EAD3] text-left transition-shadow duration-150 hover:shadow-md focus-visible:outline-2 focus-visible:outline-prime-gray"
                >
                  <ResilientImage
                    src={level.coverImage}
                    alt={level.coverAlt}
                    containerClassName="aspect-[16/9] w-full shrink-0 overflow-hidden"
                    className="h-full w-full object-cover transition-transform duration-200 group-hover:scale-[1.02]"
                    sizes="(max-width: 768px) 100vw, 33vw"
                  />
                  <div className="flex flex-1 flex-col justify-between gap-4 p-6">
                    <div>
                      <p className="text-[16px] font-semibold text-primary-30">
                        {level.events.length} Locations
                      </p>
                      <h2 className="mt-1 text-[20px] font-bold">
                        {level.title}
                      </h2>
                      <p className="mt-1 text-[18px] text-light-on-surface-variant">
                        {level.description}
                      </p>
                    </div>
                    <span className="ctaBtn w-fit">View {level.title}</span>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </section>
      </main>

      <SiteFooter activeProgramme={programme} />
    </div>
  );
}

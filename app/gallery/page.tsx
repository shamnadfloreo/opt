import Link from 'next/link';
import type { Metadata } from 'next';
import { ResilientImage } from '@/components/ResilientImage';
import { SiteFooter } from '@/components/SiteFooter';
import { SiteHeader } from '@/components/SiteHeader';
import {
  PROGRAMME_GALLERY_DATA,
  type ProgrammeSlug,
} from '@/lib/trainings-data';

export const metadata: Metadata = {
  title: 'Training Galleries | Floreo Trainings',
  description:
    'Browse workshop photographs and videos across OPT, PECS®, and DIRFloortime® cohorts.',
};

const PROGRAMMES: ProgrammeSlug[] = ['opt', 'pecs', 'dir'];

export default function GalleryIndexRoute() {
  return (
    <div id="top" className="min-h-screen overflow-x-clip bg-bloom-white">
      <SiteHeader activeProgramme="index" />

      <main>
        <section className="bg-[#B2EAD3] py-14">
          <div className="mx-auto max-w-[1380px] px-6 lg:px-8">
            <p className="text-[16px] font-semibold text-primary-30">
              Floreo trainings archive
            </p>
            <h1 className="mt-1 text-[36px] font-bold leading-[44px] tracking-[-0.5px] text-prime-gray md:text-[56px] md:leading-[64px]">
              Training Galleries
            </h1>
            <p className="mt-3 max-w-2xl text-[20px] leading-[30px] text-light-on-surface-variant">
              Select a programme to browse cohorts by training level, city, and
              date.
            </p>
          </div>
        </section>

        <section className="bg-[#FCF9EC] py-14">
          <div className="mx-auto max-w-[1380px] px-6 lg:px-8">
            <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
              {PROGRAMMES.map((slug) => {
                const data = PROGRAMME_GALLERY_DATA[slug];
                const firstLevel = data.levels[0];
                return (
                  <Link
                    key={slug}
                    href={`/gallery/${slug}`}
                    className="group flex h-full flex-col overflow-hidden rounded-[10px] bg-[#B2EAD3] text-left transition-shadow duration-150 hover:shadow-md focus-visible:outline-2 focus-visible:outline-prime-gray"
                  >
                    <ResilientImage
                      src={firstLevel.coverImage}
                      alt={firstLevel.coverAlt}
                      containerClassName="aspect-square w-full shrink-0 overflow-hidden"
                      className="h-full w-full object-cover transition-transform duration-200 group-hover:scale-[1.02]"
                      sizes="(max-width: 768px) 100vw, 33vw"
                    />
                    <div className="flex flex-1 flex-col justify-between gap-4 p-6">
                      <div>
                        <p className="text-[16px] font-semibold text-primary-30">
                          {data.levels.length} Training Levels
                        </p>
                        <h2 className="mt-1 text-[20px] font-bold">
                          {data.programmeName}
                        </h2>
                      </div>
                      <span className="ctaBtn w-fit">Explore Gallery</span>
                    </div>
                  </Link>
                );
              })}
            </div>
          </div>
        </section>
      </main>

      <SiteFooter activeProgramme="index" />
    </div>
  );
}

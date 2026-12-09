'use client';

import { useEffect, useRef, useState, type ReactNode } from 'react';
import { ArrowLeft, ArrowRight } from 'lucide-react';

interface HorizontalCarouselProps {
  children: ReactNode;
  leftLabel: string;
  rightLabel: string;
  paused?: boolean;
  autoScrollMs?: number;
  stepPx?: number;
  gapClassName?: string;
}

/**
 * Reusable horizontal snap carousel with left/right controls and pause-on-hover auto-scroll.
 */
export function HorizontalCarousel({
  children,
  leftLabel,
  rightLabel,
  paused = false,
  autoScrollMs = 4500,
  stepPx = 380,
  gapClassName = 'gap-6',
}: HorizontalCarouselProps) {
  const scrollRef = useRef<HTMLDivElement | null>(null);
  const [isHovered, setIsHovered] = useState(false);

  function scrollByDirection(direction: 'left' | 'right') {
    const container = scrollRef.current;
    if (!container) return;

    const firstChild = container.firstElementChild as HTMLElement | null;
    const computedGap =
      parseFloat(window.getComputedStyle(container).columnGap || '0') || 0;
    const cardStep = firstChild ? firstChild.offsetWidth + computedGap : stepPx;

    if (direction === 'right') {
      const atEnd =
        container.scrollLeft + container.clientWidth >= container.scrollWidth - 8;
      if (atEnd) {
        container.scrollTo({ left: 0, behavior: 'smooth' });
      } else {
        container.scrollBy({ left: cardStep, behavior: 'smooth' });
      }
    } else if (container.scrollLeft <= 8) {
      container.scrollTo({ left: container.scrollWidth, behavior: 'smooth' });
    } else {
      container.scrollBy({ left: -cardStep, behavior: 'smooth' });
    }
  }

  useEffect(() => {
    if (paused || isHovered) return;
    const timer = window.setInterval(() => {
      scrollByDirection('right');
    }, autoScrollMs);
    return () => window.clearInterval(timer);
  }, [paused, isHovered, autoScrollMs, stepPx]);

  return (
    <div
      className="relative"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      <div
        ref={scrollRef}
        className={`flex ${gapClassName} overflow-x-auto scroll-smooth snap-x snap-mandatory pb-2 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden`}
      >
        {children}
      </div>

      <div className="mt-3 flex items-center justify-center gap-3 md:contents">
        <button
          type="button"
          aria-label={leftLabel}
          onClick={() => scrollByDirection('left')}
          className="inline-flex h-11 w-11 items-center justify-center rounded-[10px] bg-[#f5e29e] text-prime-gray shadow-md transition-colors duration-150 hover:bg-bloom-white md:absolute md:-left-6 md:top-[42%] md:z-10 md:-translate-y-1/2"
        >
          <ArrowLeft className="h-5 w-5" aria-hidden="true" />
        </button>

        <button
          type="button"
          aria-label={rightLabel}
          onClick={() => scrollByDirection('right')}
          className="inline-flex h-11 w-11 items-center justify-center rounded-[10px] bg-[#f5e29e] text-prime-gray shadow-md transition-colors duration-150 hover:bg-bloom-white md:absolute md:-right-6 md:top-[42%] md:z-10 md:-translate-y-1/2"
        >
          <ArrowRight className="h-5 w-5" aria-hidden="true" />
        </button>
      </div>
    </div>
  );
}

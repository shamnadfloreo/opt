'use client';

import Image from 'next/image';
import { useState } from 'react';
import { ImageOff } from 'lucide-react';
import { cn } from '@/lib/utils';

interface ResilientImageProps {
  src: string;
  alt: string;
  className?: string;
  containerClassName?: string;
  sizes?: string;
  priority?: boolean;
}

export function ResilientImage({
  src,
  alt,
  className,
  containerClassName,
  sizes = '(max-width: 768px) 100vw, 50vw',
  priority = false,
}: ResilientImageProps) {
  const [hasError, setHasError] = useState(false);

  if (hasError) {
    return (
      <div
        className={cn(
          'flex flex-col items-center justify-center gap-2 bg-secondary-95 text-primary-30 p-4 text-center',
          containerClassName
        )}
        role="img"
        aria-label={alt}
      >
        <ImageOff className="h-6 w-6 opacity-70" aria-hidden="true" />
        <span className="text-xs font-medium text-light-on-surface-variant line-clamp-2 max-w-[20ch]">
          {alt}
        </span>
      </div>
    );
  }

  return (
    <div className={cn('relative overflow-hidden', containerClassName)}>
      <Image
        src={src}
        alt={alt}
        fill
        sizes={sizes}
        priority={priority}
        referrerPolicy="no-referrer"
        onError={() => setHasError(true)}
        className={cn('object-cover', className)}
      />
    </div>
  );
}

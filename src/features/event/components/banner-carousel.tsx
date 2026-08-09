'use client';

import { useEffect, useState } from 'react';
import { useSuspenseQuery } from '@tanstack/react-query';
import { cn } from '@/lib/utils';
import { Button } from '@/components/ui/button';
import { bannersQueryOptions } from '../api/queries';

const AUTO_ROLL_MS = 4000;

export function BannerCarousel() {
  const { data: banners } = useSuspenseQuery(bannersQueryOptions());
  // B3: 항상 order 1번(정렬 후 첫 배너)부터 — 랜덤 시작 금지
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    if (paused || banners.length < 2) return;
    const timer = setInterval(() => {
      setIndex((i) => (i + 1) % banners.length);
    }, AUTO_ROLL_MS);
    return () => clearInterval(timer);
  }, [paused, banners.length]);

  const go = (next: number) => setIndex((next + banners.length) % banners.length);

  return (
    <section
      aria-label='이벤트 배너'
      className='relative overflow-hidden rounded-xl'
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocus={() => setPaused(true)}
      onBlur={() => setPaused(false)}
    >
      <div
        className='flex transition-transform duration-500'
        style={{ transform: `translateX(-${index * 100}%)` }}
      >
        {banners.map((banner) => (
          <div
            key={banner.id}
            className={cn(
              'flex h-48 w-full shrink-0 flex-col justify-center bg-gradient-to-br px-6 text-white',
              banner.themeClass
            )}
          >
            <div className='text-xs font-bold tracking-widest opacity-90'>{banner.eyebrow}</div>
            <div className='mt-1.5 text-2xl leading-tight font-black whitespace-pre-line'>
              {banner.title}
            </div>
            <div className='mt-2 text-[13px] opacity-90'>{banner.subtitle}</div>
          </div>
        ))}
      </div>
      <Button
        size='icon'
        variant='secondary'
        aria-label='이전 배너'
        className='absolute top-1/2 left-2 size-7 -translate-y-1/2 rounded-full opacity-85'
        onClick={() => go(index - 1)}
      >
        ‹
      </Button>
      <Button
        size='icon'
        variant='secondary'
        aria-label='다음 배너'
        className='absolute top-1/2 right-2 size-7 -translate-y-1/2 rounded-full opacity-85'
        onClick={() => go(index + 1)}
      >
        ›
      </Button>
      <div className='absolute right-3 bottom-3 rounded-full bg-black/45 px-2.5 py-0.5 text-[11px] text-white'>
        {index + 1} / {banners.length}
      </div>
    </section>
  );
}

export function BannerCarouselSkeleton() {
  return <div className='bg-muted h-48 w-full animate-pulse rounded-xl' />;
}

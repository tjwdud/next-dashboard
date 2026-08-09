'use client';

import { useState } from 'react';
import Link from 'next/link';
import { useSuspenseQuery } from '@tanstack/react-query';
import { cn } from '@/lib/utils';
import { eventProductsQueryOptions } from '../api/queries';
import type { EventProduct } from '../api/types';

const BADGE_LABEL: Record<EventProduct['badges'][number], string> = {
  sale: '세일',
  coupon: '쿠폰',
  today: '오늘드림'
};

const BADGE_CLASS: Record<EventProduct['badges'][number], string> = {
  sale: 'bg-red-50 text-red-600',
  coupon: 'bg-green-50 text-green-700',
  today: 'bg-pink-50 text-pink-600'
};

function discountRate(product: EventProduct) {
  return Math.round((1 - product.price / product.originalPrice) * 100);
}

export function ProductGrid() {
  const { data: products } = useSuspenseQuery(eventProductsQueryOptions());
  // 찜은 세션 내 유지만 (A1 — 회원 시스템이 과제 범위 밖)
  const [liked, setLiked] = useState<Set<string>>(new Set());

  const toggleLike = (id: string) => {
    setLiked((prev) => {
      const next = new Set(prev);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      return next;
    });
  };

  if (products.length === 0) {
    return (
      <section aria-label='이달의 특가 상품'>
        <h2 className='mb-3 text-base font-bold'>이달의 특가 상품</h2>
        <p className='text-muted-foreground rounded-xl border border-dashed py-10 text-center text-sm'>
          진행 중인 특가 상품이 없어요.
        </p>
      </section>
    );
  }

  return (
    <section aria-label='이달의 특가 상품'>
      <h2 className='mb-3 text-base font-bold'>이달의 특가 상품</h2>
      <div className='grid grid-cols-2 gap-x-3 gap-y-5'>
        {products.map((product) => (
          <article key={product.id} className='relative'>
            {/* 품절도 상세로 이동 가능 (P4 — 재입고 알림이 상세에 있음) */}
            <Link
              href={`/dashboard/product/${product.id}`}
              className='block focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:outline-none'
            >
              <div
                className={cn(
                  'relative flex aspect-square items-center justify-center rounded-lg bg-gradient-to-br text-5xl',
                  product.thumbClass
                )}
              >
                <span aria-hidden>{product.thumbEmoji}</span>
                {product.soldOut && (
                  <div className='absolute inset-0 flex items-center justify-center rounded-lg bg-black/55'>
                    <span className='rounded-full border-2 border-white px-3.5 py-1 text-sm font-extrabold text-white'>
                      품절
                    </span>
                  </div>
                )}
              </div>
              <div className='text-muted-foreground mt-2 text-[11px] font-semibold'>
                {product.brand}
              </div>
              <div className='mt-0.5 line-clamp-2 text-[13px] leading-snug'>{product.name}</div>
              <div className='mt-1.5 flex items-baseline gap-1.5'>
                <span className='text-[15px] font-black text-red-600'>
                  {discountRate(product)}%
                </span>
                <span className='text-[15px] font-black'>
                  {product.price.toLocaleString('ko-KR')}원
                </span>
                <span className='text-muted-foreground text-[11px] line-through'>
                  {product.originalPrice.toLocaleString('ko-KR')}원
                </span>
              </div>
              <div className='mt-1.5 flex items-center gap-1'>
                {product.badges.map((badge) => (
                  <span
                    key={badge}
                    className={cn(
                      'rounded-sm px-1.5 py-0.5 text-[10px] font-bold whitespace-nowrap',
                      BADGE_CLASS[badge]
                    )}
                  >
                    {BADGE_LABEL[badge]}
                  </span>
                ))}
              </div>
            </Link>
            <button
              type='button'
              aria-pressed={liked.has(product.id)}
              aria-label={`${product.name} 찜${liked.has(product.id) ? ' 해제' : ''}`}
              className='absolute top-2 right-2 text-lg drop-shadow-sm'
              onClick={() => toggleLike(product.id)}
            >
              {liked.has(product.id) ? '❤️' : '🤍'}
            </button>
          </article>
        ))}
      </div>
    </section>
  );
}

export function ProductGridSkeleton() {
  return (
    <section aria-label='이달의 특가 상품 로딩 중'>
      <div className='bg-muted mb-3 h-5 w-32 animate-pulse rounded' />
      <div className='grid grid-cols-2 gap-x-3 gap-y-5'>
        {Array.from({ length: 6 }).map((_, i) => (
          <div key={i}>
            <div className='bg-muted aspect-square animate-pulse rounded-lg' />
            <div className='bg-muted mt-2 h-3 w-2/3 animate-pulse rounded' />
            <div className='bg-muted mt-1.5 h-4 w-1/2 animate-pulse rounded' />
          </div>
        ))}
      </div>
    </section>
  );
}

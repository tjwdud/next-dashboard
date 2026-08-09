'use client';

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

  return (
    <section aria-label='이달의 특가 상품'>
      <h2 className='mb-3 text-base font-bold'>이달의 특가 상품</h2>
      <div className='grid grid-cols-2 gap-x-3 gap-y-5'>
        {products.map((product) => (
          <article key={product.id}>
            <div
              className={cn(
                'flex aspect-square items-center justify-center rounded-lg bg-gradient-to-br text-5xl',
                product.thumbClass
              )}
            >
              <span role='img' aria-label={product.name}>
                {product.thumbEmoji}
              </span>
            </div>
            <div className='text-muted-foreground mt-2 text-[11px] font-semibold'>
              {product.brand}
            </div>
            <div className='mt-0.5 line-clamp-2 text-[13px] leading-snug'>{product.name}</div>
            <div className='mt-1.5 flex items-baseline gap-1.5'>
              <span className='text-[15px] font-black text-red-600'>{discountRate(product)}%</span>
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

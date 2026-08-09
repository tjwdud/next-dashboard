'use client';

import { useMutation, useSuspenseQuery } from '@tanstack/react-query';
import { Button } from '@/components/ui/button';
import { cn } from '@/lib/utils';
import { couponsQueryOptions } from '../api/queries';
import { claimCouponMutation } from '../api/mutations';
import type { EventCoupon } from '../api/types';

// 보유(claimed)가 소진(soldOut)보다 우선 — 내가 받은 쿠폰은 이후 소진돼도 "받음"으로 남는다
function couponButtonLabel(coupon: EventCoupon) {
  if (coupon.claimed) return '받음 ✓';
  if (coupon.soldOut) return '마감';
  return '받기';
}

export function CouponStrip() {
  const { data: coupons } = useSuspenseQuery(couponsQueryOptions());
  const claim = useMutation(claimCouponMutation);

  if (coupons.length === 0) {
    return (
      <section aria-label='선착순 혜택 쿠폰'>
        <h2 className='mb-3 text-base font-bold'>선착순 혜택 쿠폰</h2>
        <p className='text-muted-foreground rounded-xl border border-dashed py-6 text-center text-sm'>
          진행 중인 쿠폰이 없어요. 내일 오전 10시에 다시 열려요!
        </p>
      </section>
    );
  }

  return (
    <section aria-label='선착순 혜택 쿠폰'>
      <h2 className='mb-3 text-base font-bold'>
        선착순 혜택 쿠폰 <span className='text-destructive text-xs font-semibold'>오늘만!</span>
      </h2>
      <span aria-live='polite' className='sr-only'>
        {claim.isPending
          ? '쿠폰을 받는 중입니다'
          : claim.isSuccess
            ? '쿠폰을 받았습니다'
            : claim.isError
              ? '쿠폰 받기에 실패했습니다'
              : ''}
      </span>
      {/* 마감·받음 쿠폰은 disabled라 탭 순서에서 빠진다 — 스크롤 영역을 키보드로 잡을 수 있어야 함
          (WAI 권장: role=region + label + tabindex=0). 린트 규칙이 이 케이스를 오탐해 예외 처리 */}
      {/* oxlint-disable-next-line no-noninteractive-tabindex */}
      <div
        role='region'
        aria-label='쿠폰 목록, 좌우로 스크롤'
        tabIndex={0}
        className='flex gap-2.5 overflow-x-auto pb-3 focus-visible:ring-2 focus-visible:outline-none'
      >
        {coupons.map((coupon) => {
          const pending = claim.isPending && claim.variables === coupon.id;
          const disabled = coupon.soldOut || coupon.claimed || pending;
          return (
            <div
              key={coupon.id}
              className={cn(
                'w-[150px] shrink-0 overflow-hidden rounded-xl border',
                coupon.soldOut ? 'bg-muted/40' : 'bg-card'
              )}
            >
              <div className='p-3'>
                <div
                  className={cn(
                    'text-xl font-black',
                    coupon.soldOut ? 'text-muted-foreground' : 'text-destructive'
                  )}
                >
                  {coupon.discountLabel}
                </div>
                <div className='text-muted-foreground mt-0.5 text-[11px]'>{coupon.condition}</div>
                <div className='mt-1 truncate text-xs font-semibold'>{coupon.name}</div>
              </div>
              <Button
                size='sm'
                variant={disabled ? 'secondary' : 'default'}
                disabled={disabled}
                aria-label={`${coupon.name} 쿠폰 ${couponButtonLabel(coupon)}`}
                className='w-full rounded-none font-bold'
                onClick={() => claim.mutate(coupon.id)}
              >
                {couponButtonLabel(coupon)}
              </Button>
            </div>
          );
        })}
      </div>
    </section>
  );
}

export function CouponStripSkeleton() {
  return (
    <section aria-label='선착순 혜택 쿠폰 로딩 중'>
      <div className='bg-muted mb-3 h-5 w-40 animate-pulse rounded' />
      <div className='flex gap-2.5 overflow-hidden pb-3'>
        {Array.from({ length: 3 }).map((_, i) => (
          <div key={i} className='bg-muted h-28 w-[150px] shrink-0 animate-pulse rounded-xl' />
        ))}
      </div>
    </section>
  );
}

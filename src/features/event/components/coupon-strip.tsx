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

  return (
    <section aria-label='선착순 혜택 쿠폰'>
      <h2 className='mb-3 text-base font-bold'>
        선착순 혜택 쿠폰 <span className='text-destructive text-xs font-semibold'>오늘만!</span>
      </h2>
      <div className='flex gap-2.5 overflow-x-auto pb-3'>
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

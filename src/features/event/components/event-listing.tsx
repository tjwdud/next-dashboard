import { Suspense } from 'react';
import { HydrationBoundary, dehydrate } from '@tanstack/react-query';
import { getQueryClient } from '@/lib/query-client';
import {
  bannersQueryOptions,
  couponsQueryOptions,
  eventProductsQueryOptions
} from '../api/queries';
import { BannerCarousel, BannerCarouselSkeleton } from './banner-carousel';
import { CouponStrip, CouponStripSkeleton } from './coupon-strip';
import { ProductGrid, ProductGridSkeleton } from './product-grid';

export default function EventListingPage() {
  const queryClient = getQueryClient();

  void queryClient.prefetchQuery(bannersQueryOptions());
  void queryClient.prefetchQuery(couponsQueryOptions());
  void queryClient.prefetchQuery(eventProductsQueryOptions());

  return (
    <HydrationBoundary state={dehydrate(queryClient)}>
      <div className='mx-auto flex w-full max-w-md flex-col gap-6'>
        <Suspense fallback={<BannerCarouselSkeleton />}>
          <BannerCarousel />
        </Suspense>
        <Suspense fallback={<CouponStripSkeleton />}>
          <CouponStrip />
        </Suspense>
        <Suspense fallback={<ProductGridSkeleton />}>
          <ProductGrid />
        </Suspense>
      </div>
    </HydrationBoundary>
  );
}

import { queryOptions } from '@tanstack/react-query';
import { getBanners, getCoupons, getEventProducts } from './service';

export const eventKeys = {
  all: ['event'] as const,
  banners: () => [...eventKeys.all, 'banners'] as const,
  coupons: () => [...eventKeys.all, 'coupons'] as const,
  products: () => [...eventKeys.all, 'products'] as const
};

export const bannersQueryOptions = () =>
  queryOptions({
    queryKey: eventKeys.banners(),
    queryFn: () => getBanners()
  });

export const eventProductsQueryOptions = () =>
  queryOptions({
    queryKey: eventKeys.products(),
    queryFn: () => getEventProducts()
  });

export const couponsQueryOptions = () =>
  queryOptions({
    queryKey: eventKeys.coupons(),
    queryFn: () => getCoupons(),
    // 보유 상태가 localStorage에 있으므로 마운트 시 항상 클라이언트에서 재동기화
    refetchOnMount: 'always'
  });

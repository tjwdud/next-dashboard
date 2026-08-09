// Event Service — Data Access Layer
// 백엔드 연결 시 이 파일만 수정한다 (users/service.ts와 동일 원칙)
// Current: Mock (in-memory + localStorage 보유 상태 시뮬레이션)

import { fakeEventCoupons, fakeEventProducts } from '@/constants/mock-api-event';
import type { EventCoupon, EventProduct } from './types';

export async function getCoupons(): Promise<EventCoupon[]> {
  return fakeEventCoupons.getCoupons();
}

export async function getEventProducts(): Promise<EventProduct[]> {
  return fakeEventProducts.getProducts();
}

export async function claimCoupon(id: string): Promise<EventCoupon> {
  return fakeEventCoupons.claimCoupon(id);
}

import { mutationOptions } from '@tanstack/react-query';
import { toast } from 'sonner';
import { getQueryClient } from '@/lib/query-client';
import { claimCoupon } from './service';
import { eventKeys } from './queries';
import type { EventCoupon } from './types';

// C2 낙관적 업데이트 + C3 실패 롤백.
// 원칙: 애매하면 미수령으로 보인다 — 실패 시 반드시 이전 스냅샷으로 되돌린다.
export const claimCouponMutation = mutationOptions({
  mutationFn: (id: string) => claimCoupon(id),
  onMutate: async (id: string) => {
    const queryClient = getQueryClient();
    await queryClient.cancelQueries({ queryKey: eventKeys.coupons() });
    const previous = queryClient.getQueryData<EventCoupon[]>(eventKeys.coupons());
    queryClient.setQueryData<EventCoupon[]>(eventKeys.coupons(), (coupons) =>
      coupons?.map((c) => (c.id === id ? { ...c, claimed: true } : c))
    );
    return { previous };
  },
  onError: (_err, _id, context) => {
    if (context?.previous) {
      getQueryClient().setQueryData(eventKeys.coupons(), context.previous);
    }
    toast.error('쿠폰을 받지 못했어요. 잠시 후 다시 시도해 주세요.');
  },
  onSettled: () => {
    getQueryClient().invalidateQueries({ queryKey: eventKeys.coupons() });
  }
});

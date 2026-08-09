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
    const prevCoupon = queryClient
      .getQueryData<EventCoupon[]>(eventKeys.coupons())
      ?.find((c) => c.id === id);
    queryClient.setQueryData<EventCoupon[]>(eventKeys.coupons(), (coupons) =>
      coupons?.map((c) => (c.id === id ? { ...c, claimed: true } : c))
    );
    return { prevCoupon };
  },
  // 전체 스냅샷 복원은 동시 진행 중인 다른 쿠폰의 낙관 상태를 덮는다 — 실패한 쿠폰만 되돌린다
  onError: (err, id, context) => {
    getQueryClient().setQueryData<EventCoupon[]>(eventKeys.coupons(), (coupons) =>
      coupons?.map((c) =>
        c.id === id ? { ...c, claimed: context?.prevCoupon?.claimed ?? false } : c
      )
    );
    toast.error(
      err.message === 'SOLD_OUT'
        ? '아쉽지만 오늘 수량이 모두 소진됐어요. 내일 오전 10시에 다시 열려요.'
        : '쿠폰을 받지 못했어요. 잠시 후 다시 시도해 주세요.'
    );
  },
  onSettled: () => {
    getQueryClient().invalidateQueries({ queryKey: eventKeys.coupons() });
  }
});

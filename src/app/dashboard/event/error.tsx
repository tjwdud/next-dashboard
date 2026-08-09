'use client';

import { Button } from '@/components/ui/button';
import { getQueryClient } from '@/lib/query-client';
import { eventKeys } from '@/features/event/api/queries';

// useSuspenseQuery는 로드 실패를 throw한다 — 세그먼트 경계에서 잡아 페이지 크래시를 막는다
export default function EventError({ reset }: { error: Error; reset: () => void }) {
  const retry = () => {
    void getQueryClient().resetQueries({ queryKey: eventKeys.all });
    reset();
  };

  return (
    <div className='flex min-h-[50vh] flex-col items-center justify-center gap-3'>
      <p className='text-base font-semibold'>화면을 불러오지 못했어요</p>
      <p className='text-muted-foreground text-sm'>잠시 후 다시 시도해 주세요.</p>
      <Button onClick={retry}>다시 시도</Button>
    </div>
  );
}

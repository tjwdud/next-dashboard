# AI 반려 기록 — 생기면 즉시 적기 (목표 3건, 나중엔 기억 안 남)

## X1. 쿠폰 받기 pending이 버튼 전체를 잠그는 구현 (S1)

- AI가 제안한 것: `disabled={disabled || claim.isPending}` — 쿠폰 A를 받는 600ms 동안 B·C의 받기 버튼도 비활성화
- 반려/수정한 이유: MD 요구가 "쿠폰 받기가 매끄러워야" — 연속으로 여러 장 받는 흐름을 끊는 건 요구와 반대
- 대신 이렇게 했다: `claim.variables === coupon.id`로 클릭한 쿠폰만 pending 처리 (검토에서 발견 → 수정 지시 → 확인 완료)

////////////////////////////////////////////////////////////////////////////////
// 🛑 Fake in-memory API for the event page (same idea as mock-api-users)
////////////////////////////////////////////////////////////////////////////////

export const delay = (ms: number) => new Promise((resolve) => setTimeout(resolve, ms));

// 검증용 실패 주입: 1로 올리면 모든 받기 요청이 실패한다 (C3 확인)
export const CLAIM_FAILURE_RATE = 0;

export type EventCoupon = {
  id: string;
  order: number;
  discountLabel: string;
  condition: string;
  name: string;
  soldOut: boolean;
  claimed: boolean;
};

const CLAIMED_KEY = 'event-claimed-coupons';

// 실서비스라면 보유 상태의 소스는 서버다. 목 환경이라 localStorage로 시뮬레이션한다.
function readClaimedIds(): string[] {
  if (typeof window === 'undefined') return [];
  try {
    return JSON.parse(window.localStorage.getItem(CLAIMED_KEY) ?? '[]');
  } catch {
    return [];
  }
}

function persistClaimedId(id: string) {
  if (typeof window === 'undefined') return;
  const ids = readClaimedIds();
  if (!ids.includes(id)) {
    window.localStorage.setItem(CLAIMED_KEY, JSON.stringify([...ids, id]));
  }
}

export type EventBanner = {
  id: string;
  order: number;
  eyebrow: string;
  title: string;
  subtitle: string;
  themeClass: string;
};

export const fakeEventBanners = {
  // order가 노출 순서 (B3·B4): 1번 자리는 최고가 광고 — 항상 order 순, 랜덤 금지
  records: [
    {
      id: 'banner-monthly',
      order: 1,
      eyebrow: '8월 ONLY',
      title: '이달의 특가\n최대 62% OFF',
      subtitle: '8/7 ~ 8/16 · 매일 오전 10시 오픈',
      themeClass: 'from-emerald-400 to-emerald-700'
    },
    {
      id: 'banner-collagen',
      order: 2,
      eyebrow: 'WEEKLY SPECIAL',
      title: '맛있게 채우는\n리쥬란 광채',
      subtitle: '#PDRN 콜라겐 젤리 #14+2기획',
      themeClass: 'from-violet-400 to-violet-700'
    },
    {
      id: 'banner-cooling',
      order: 3,
      eyebrow: '여름 루틴',
      title: '개운함의 완성\n쿨링 루틴',
      subtitle: '씻어내고, 식혀주고! 2-STEP 완성',
      themeClass: 'from-sky-400 to-sky-700'
    }
  ],

  async getBanners(): Promise<EventBanner[]> {
    await delay(300);
    return this.records.toSorted((a, b) => a.order - b.order);
  }
};

export type EventProduct = {
  id: string;
  brand: string;
  name: string;
  price: number;
  originalPrice: number;
  badges: ('sale' | 'coupon' | 'today')[];
  soldOut: boolean;
  thumbEmoji: string;
  thumbClass: string;
};

export const fakeEventProducts = {
  records: [
    {
      id: 'ep-1',
      brand: '블랑베르',
      name: '[단독기획] 시카 진정 클렌징 폼 150ml 기획 (+50ml 증정)',
      price: 13700,
      originalPrice: 23800,
      badges: ['sale', 'coupon', 'today'],
      soldOut: false,
      thumbEmoji: '🧴',
      thumbClass: 'from-emerald-100 to-emerald-200'
    },
    {
      id: 'ep-2',
      brand: '메리델',
      name: '콜라겐 캡슐 패치 60+60매 더블 기획 2종',
      price: 26400,
      originalPrice: 45000,
      badges: ['sale', 'today'],
      soldOut: false,
      thumbEmoji: '🌸',
      thumbClass: 'from-pink-100 to-pink-200'
    },
    {
      id: 'ep-3',
      brand: '아쿠아룬',
      name: '히알루론 수분 앰플 30ml 리필 기획',
      price: 17300,
      originalPrice: 28000,
      badges: ['sale'],
      soldOut: true,
      thumbEmoji: '💧',
      thumbClass: 'from-indigo-100 to-indigo-200'
    },
    {
      id: 'ep-4',
      brand: '허니레이어',
      name: '프로폴리스 광채 세럼 50ml 대용량 단독 기획',
      price: 19400,
      originalPrice: 29900,
      badges: ['sale', 'coupon'],
      soldOut: false,
      thumbEmoji: '🍯',
      thumbClass: 'from-amber-100 to-amber-200'
    },
    {
      id: 'ep-5',
      brand: '라벤다움',
      name: 'PDRN 콜라겐 젤리 크림 14+2 기획',
      price: 24900,
      originalPrice: 36000,
      badges: ['sale', 'today'],
      soldOut: false,
      thumbEmoji: '💜',
      thumbClass: 'from-purple-100 to-purple-200'
    },
    {
      id: 'ep-6',
      brand: '쿨스트림',
      name: '쿨링 바디워시 & 로션 2-STEP 세트',
      price: 18600,
      originalPrice: 25800,
      badges: ['sale'],
      soldOut: false,
      thumbEmoji: '🧊',
      thumbClass: 'from-cyan-100 to-cyan-200'
    },
    {
      id: 'ep-7',
      brand: '베일리픽',
      name: '피디알엔 리들샷 아이 리프터 15ml 1+1 리필기획',
      price: 27900,
      originalPrice: 42000,
      badges: ['sale', 'today'],
      soldOut: false,
      thumbEmoji: '✨',
      thumbClass: 'from-teal-100 to-teal-200'
    },
    {
      id: 'ep-8',
      brand: '블랑네이처',
      name: '아크네 클렌징 폼 기획 50ml 추가증정',
      price: 18400,
      originalPrice: 23800,
      badges: ['sale', 'coupon', 'today'],
      soldOut: false,
      thumbEmoji: '🌿',
      thumbClass: 'from-lime-100 to-lime-200'
    },
    {
      id: 'ep-9',
      brand: '메디베어',
      name: '하이퍼 겔마스크 4종 8+1 단독 기획',
      price: 25200,
      originalPrice: 36000,
      badges: ['sale', 'today'],
      soldOut: true,
      thumbEmoji: '🐻',
      thumbClass: 'from-rose-100 to-rose-200'
    },
    {
      id: 'ep-10',
      brand: '우르하임',
      name: '쿨링 루틴 워시 & 스킨 2종 세트',
      price: 21500,
      originalPrice: 29000,
      badges: ['sale'],
      soldOut: false,
      thumbEmoji: '🚿',
      thumbClass: 'from-sky-100 to-sky-200'
    },
    {
      id: 'ep-11',
      brand: '리쥬베르',
      name: '맛있게 채우는 리쥬란 광채 젤리 14+2',
      price: 29800,
      originalPrice: 41000,
      badges: ['sale', 'coupon'],
      soldOut: false,
      thumbEmoji: '🍇',
      thumbClass: 'from-violet-100 to-violet-200'
    },
    {
      id: 'ep-12',
      brand: '글로우린',
      name: '레티놀 캡슐 패치 60매 한정기획',
      price: 26400,
      originalPrice: 45000,
      badges: ['sale', 'today'],
      soldOut: false,
      thumbEmoji: '💊',
      thumbClass: 'from-orange-100 to-orange-200'
    }
  ] as EventProduct[],

  async getProducts(): Promise<EventProduct[]> {
    await delay(500);
    // 품절은 숨기지 않고 맨 뒤로 (P3 — MD: 인기 증거 + 재입고 알림 유도)
    return this.records.toSorted((a, b) => Number(a.soldOut) - Number(b.soldOut));
  }
};

export const fakeEventCoupons = {
  // order 필드가 노출 순서를 결정한다 (B4와 동일 원칙) — 운영이 데이터만 바꾸면 반영
  records: [
    {
      id: 'coupon-monthly-15',
      order: 1,
      discountLabel: '15%',
      condition: '3만원 이상 구매 시',
      name: '이달의 특가 전용',
      soldOut: false
    },
    {
      id: 'coupon-first-10',
      order: 2,
      discountLabel: '10%',
      condition: '전 상품',
      name: '퍼스트 방문 쿠폰',
      soldOut: false
    },
    {
      id: 'coupon-skincare-5000',
      order: 3,
      discountLabel: '5,000원',
      condition: '5만원 이상 구매 시',
      name: '스킨케어 전용',
      soldOut: true // 선착순 소진 상태 데모 (C4)
    }
  ],

  async getCoupons(): Promise<EventCoupon[]> {
    await delay(400);
    const claimedIds = readClaimedIds();
    return this.records
      .toSorted((a, b) => a.order - b.order)
      .map((c) => ({ ...c, claimed: claimedIds.includes(c.id) }));
  },

  async claimCoupon(id: string): Promise<EventCoupon> {
    await delay(600);
    if (Math.random() < CLAIM_FAILURE_RATE) {
      throw new Error('CLAIM_FAILED');
    }
    const record = this.records.find((c) => c.id === id);
    if (!record) throw new Error('NOT_FOUND');
    if (record.soldOut) throw new Error('SOLD_OUT');
    persistClaimedId(id);
    return { ...record, claimed: true };
  }
};

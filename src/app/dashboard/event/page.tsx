import PageContainer from '@/components/layout/page-container';
import EventListingPage from '@/features/event/components/event-listing';

export const metadata = {
  title: 'Dashboard: 이달의 특가'
};

export default function EventPage() {
  return (
    <PageContainer
      pageTitle='이달의 특가'
      pageDescription='선착순 쿠폰과 특가 상품으로 매일 재방문을 만드는 이벤트 페이지'
    >
      <EventListingPage />
    </PageContainer>
  );
}

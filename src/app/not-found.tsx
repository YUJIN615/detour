import Link from 'next/link';
import { Compass } from 'lucide-react';

export default function NotFound() {
  return (
    <div className="inner-page">
      <p className="eyebrow mono">OFF THE MAP / 404</p>
      <h1>잠시, 샛길로 들어왔네요.</h1>
      <div className="empty-state">
        <Compass size={40} strokeWidth={1.2} aria-hidden="true" />
        <h2>이 페이지는 아직 지도에 없어요.</h2>
        <p>가끔은 길을 잃는 것도 탐험의 일부지만, 이번엔 돌아가 볼까요?</p>
        <Link href="/" className="primary-button">
          탐험 지도로 돌아가기
        </Link>
      </div>
    </div>
  );
}

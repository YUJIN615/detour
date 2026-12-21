import { connection } from 'next/server';
import Link from 'next/link';
import { ArrowRight, Dices } from 'lucide-react';
import { scenes } from '@/components/scenes';

const messages = [
  [
    '아직 경험하지 않은 오늘.',
    '멀리 떠나지 않아도 새로운 하루를 만날 수 있어요.',
  ],
  [
    '늘 걷던 길에서 만난 처음.',
    '한 골목만 더 걸어볼까요? 좋아하는 길이 하나 더 생길지도 몰라요.',
  ],
  ['오늘은 조금 돌아가요.', '집으로 가는 길에 궁금했던 가게에 들러 봐요.'],
  ['한 시간만 여행자처럼.', '매일 보던 동네에도 처음 보는 풍경이 숨어 있어요.'],
  ['문득 시간이 비었어요.', '언젠가 해보고 싶던 그 일, 오늘은 어때요?'],
  ['함께라서 새로운 오늘.', '서로 좋아하는 곳을 하나씩 소개하며 걸어 봐요.'],
  [
    '오늘의 작은 첫 시도.',
    '늘 먹던 메뉴 옆에 새로 좋아할 맛이 기다릴지도 몰라요.',
  ],
  [
    '기억에 남을 보통날.',
    '오늘 처음 해본 일이 오래도록 이야기할 추억이 될 수 있어요.',
  ],
];

async function pickToday() {
  await connection();
  return {
    message: messages[Math.floor(Math.random() * messages.length)],
    scene: scenes[Math.floor(Math.random() * scenes.length)],
  };
}

export default async function Home() {
  const {
    message: [title, subtitle],
    scene,
  } = await pickToday();
  return (
    <div className="home-page">
      <p className="eyebrow mono">FIELD NOTES / 001</p>
      <h1 className="home-title">{title}</h1>
      <p className="home-sub">{subtitle}</p>

      <div className="map-panel">
        <span className="map-label mono" aria-hidden="true">
          {scene.label}
        </span>
        {scene.art}
      </div>

      <div className="action-stack">
        <Link href="/plan" className="action-card plan-card">
          <span>
            <b>나만의 하루 만들기</b>
            <small>나에게 맞는 경험을 계획해요</small>
          </span>
          <span className="card-icon" aria-hidden="true">
            <ArrowRight size={19} strokeWidth={1.9} />
          </span>
        </Link>
        <Link href="/random" className="action-card random-card">
          <span>
            <b>우연에 맡기기</b>
            <small>무엇이 나올지 아무도 몰라요</small>
          </span>
          <span className="card-icon" aria-hidden="true">
            <Dices size={19} strokeWidth={1.9} />
          </span>
        </Link>
      </div>

      <Link href="/profile" className="personality-link">
        나는 어떤 탐험가일까? <u>성향 테스트</u>
        <ArrowRight size={13} aria-hidden="true" />
      </Link>
      <p className="home-tagline mono">EXPLORE THE ORDINARY.</p>
    </div>
  );
}

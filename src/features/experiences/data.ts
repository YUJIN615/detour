import type { Experience } from '@/types/experience';

// UI 개발용 예시입니다. 실제 장소, 영업시간, 가격을 보장하지 않습니다.
export const sampleExperiences: Experience[] = [
  {
    id: 'color-hunt',
    title: '오늘의 색을 따라 걷기',
    description:
      '늘 걷던 길에서 하나의 색만 따라가 보세요. 익숙한 동네가 전혀 다른 지도가 됩니다.',
    duration: 'short',
    minutes: 45,
    estimatedCost: 0,
    quests: [
      '오늘 눈에 들어온 색 하나를 골라보세요.',
      '공개된 산책길에서 그 색을 가진 장면 5개를 찾아보세요.',
      '가장 마음에 드는 장면에 이름을 붙여보세요.',
    ],
  },
  {
    id: 'future-archaeologist',
    title: '미래에서 온 도시 고고학자',
    description:
      '100년 뒤의 탐험가가 되어, 지금의 일상을 설명할 작은 단서를 수집해 보세요.',
    duration: 'short',
    minutes: 60,
    estimatedCost: 0,
    quests: [
      '동네의 오래된 간판이나 건물 외관을 찾아보세요.',
      '미래의 사람에게 설명하고 싶은 흔적 3개를 기록하세요.',
      '사진이나 메모로 짧은 발굴 일지를 완성해 보세요.',
    ],
  },
  {
    id: 'parallel-day',
    title: '평행세계의 나를 만나기',
    description:
      '다른 동네에 사는 나의 오후는 어떨까요? 가까운 동네에서 잠깐 새로운 일상을 살아보세요.',
    duration: 'half',
    minutes: 180,
    estimatedCost: 10000,
    quests: [
      '가까운 곳에서 한 번도 걸어보지 않은 동네를 골라보세요.',
      '산책하며 내가 살고 싶은 풍경을 찾아보세요.',
      '잠깐 쉬면서 평행세계의 나에게 편지 한 장을 써보세요.',
    ],
  },
  {
    id: 'sound-map',
    title: '귀로 그리는 동네 지도',
    description:
      '눈에 보이는 풍경 대신 소리를 따라, 반나절의 작은 탐험을 떠나요.',
    duration: 'half',
    minutes: 120,
    estimatedCost: 0,
    quests: [
      '편안하고 안전한 산책길을 정해보세요.',
      '서로 다른 소리 5개를 듣고 짧게 적어보세요.',
      '소리를 들은 순서로 나만의 지도를 그려보세요.',
    ],
  },
  {
    id: 'local-expedition',
    title: '우리 동네, 첫 번째 여행',
    description:
      '오늘만큼은 처음 방문한 여행자처럼. 가까운 곳에서 하루만의 여행기를 만들어 보세요.',
    duration: 'day',
    minutes: 300,
    estimatedCost: 15000,
    quests: [
      '평소 지나치던 공개된 거리 세 곳을 골라보세요.',
      '각 거리에서 새로운 풍경을 하나씩 발견해 보세요.',
      '예산 안에서 점심을 먹고 여행자처럼 잠깐 쉬어가세요.',
      '기억하고 싶은 장면으로 오늘의 엽서를 만들어 보세요.',
    ],
  },
];

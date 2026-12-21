import {
  Compass,
  Sparkles,
  Search,
  Pencil,
  Leaf,
  Mountain,
  KeyRound,
  Users,
} from 'lucide-react';

export const traits = [
  {
    name: '탐험가',
    modifier: '낯선 길을 찾는',
    icon: Compass,
    description: '낯선 골목이나 처음 내려보는 역에서 새로운 발견을 즐겨요.',
    idea: '한 번도 걷지 않은 가까운 골목에서 나만의 이정표 세 개 찾기',
  },
  {
    name: '몽상가',
    modifier: '상상에 날개를 다는',
    icon: Sparkles,
    description:
      '익숙한 풍경에 다른 세계를 겹쳐 보고, 일상에서 이야기를 발견해요.',
    idea: '평행세계의 내가 사는 동네라고 상상하며 그곳에서 엽서 쓰기',
  },
  {
    name: '탐구자',
    modifier: '질문을 따라가는',
    icon: Search,
    description:
      '늘 보던 물건이나 장소에서도 오래 따라가고 싶은 질문을 발견해요.',
    idea: '동네의 오래된 간판 하나를 골라 이름과 유래 조사하기',
  },
  {
    name: '창작자',
    modifier: '아이디어를 빚는',
    icon: Pencil,
    description: '떠오른 아이디어를 손으로 만들어 볼 때 즐거움을 느껴요.',
    idea: '동네에서 본 세 장면으로 가상의 작은 잡지 만들기',
  },
  {
    name: '감상가',
    modifier: '순간을 수집하는',
    icon: Leaf,
    description:
      '빛과 소리, 공기의 온도처럼 지나치기 쉬운 순간에 마음이 머물러요.',
    idea: '산책하며 들은 소리 다섯 가지로 나만의 소리 지도 그리기',
  },
  {
    name: '도전가',
    modifier: '한계에 도전하는',
    icon: Mountain,
    description:
      '처음 해보는 활동에 몸을 움직이고 작은 목표를 이루는 게 즐거워요.',
    idea: '가까운 산책로에서 아직 걸어보지 않은 오르막 코스 완주하기',
  },
  {
    name: '추리자',
    modifier: '단서를 쫓는',
    icon: KeyRound,
    description: '흩어진 단서를 연결하고 숨은 규칙을 발견하는 과정에 몰입해요.',
    idea: '거리에서 반복해서 보이는 기호를 모아 공통점 찾아보기',
  },
  {
    name: '교류자',
    modifier: '사람을 잇는',
    icon: Users,
    description: '함께 보고 서로 다른 감상을 주고받을 때 경험이 더 풍성해져요.',
    idea: '친구와 각자 좋아하는 동네 풍경을 하나씩 골라 서로 안내하기',
  },
] as const;

export const interests = [
  {
    prompt:
      '어느 날, 아무런 계획 없이 하루가 생겼어요. 무엇이 가장 기대되나요?',
    options: [
      { trait: 0, support: [5, 1], label: '한 번도 가보지 않은 곳으로 떠나기' },
      { trait: 1, support: [4, 3], label: '상상 속 세계에 푹 빠져보기' },
      { trait: 2, support: [0, 6], label: '모르던 분야에 대해 알아보기' },
      { trait: 3, support: [2, 5], label: '손으로 무언가 만들어보기' },
    ],
  },
  {
    prompt: '낯선 골목에서 오래된 건물을 발견했어요. 어떤 생각이 드나요?',
    options: [
      { trait: 2, support: [6, 4], label: '이 건물에는 어떤 역사가 있을까?' },
      { trait: 1, support: [4, 3], label: '영화 속 장소처럼 상상해 보고 싶다' },
      {
        trait: 4,
        support: [1, 3],
        label: '빛과 분위기가 예뻐서 감상하고 싶다',
      },
      { trait: 0, support: [2, 6], label: '이 골목 끝에는 무엇이 있을까?' },
    ],
  },
  {
    prompt: '네 개의 문 너머에 서로 다른 세계가 있어요. 어느 문을 열까요?',
    options: [
      { trait: 0, support: [5, 7], label: '끝없이 이어지는 낯선 도시' },
      { trait: 1, support: [0, 6], label: '현실의 법칙이 통하지 않는 세계' },
      { trait: 4, support: [0, 1], label: '아름다운 빛으로 가득한 숲' },
      { trait: 6, support: [2, 5], label: '풀리지 않은 수수께끼의 방' },
    ],
  },
  {
    prompt: '처음 보는 체험 공간에 들어왔어요. 가장 먼저 해보고 싶은 것은?',
    options: [
      { trait: 3, support: [5, 2], label: '직접 새로운 물건 만들어보기' },
      { trait: 5, support: [0, 7], label: '몸을 움직이는 새로운 도전' },
      { trait: 6, support: [2, 5], label: '숨겨진 장치와 규칙 알아내기' },
      { trait: 7, support: [5, 4], label: '함께 온 사람과 재미있는 활동하기' },
    ],
  },
  {
    prompt: '작은 상자에서 정체불명의 물건을 발견했어요.',
    options: [
      { trait: 2, support: [6, 0], label: '이 물건의 실제 용도를 조사한다' },
      {
        trait: 1,
        support: [3, 3],
        label: '물건에 얽힌 가상의 이야기를 만든다',
      },
      {
        trait: 6,
        support: [2, 5],
        label: '여러 단서를 조합해 정체를 추리한다',
      },
      {
        trait: 3,
        support: [1, 6],
        label: '다른 물건과 조합해 새로운 것을 만든다',
      },
    ],
  },
  {
    prompt: '가까운 곳으로 나들이를 간다면 어떤 순간이 가장 좋을까요?',
    options: [
      { trait: 0, support: [4, 1], label: '처음 보는 풍경을 발견했을 때' },
      { trait: 4, support: [1, 0], label: '바람과 소리, 햇살이 완벽할 때' },
      { trait: 5, support: [6, 2], label: '어려운 활동을 성공했을 때' },
      { trait: 7, support: [4, 3], label: '함께 웃고 이야기를 나눌 때' },
    ],
  },
  {
    prompt: '오늘의 활동이 끝났어요. 어떤 기억이 남으면 좋겠나요?',
    options: [
      { trait: 3, support: [2, 7], label: '내가 직접 만들어낸 특별한 무언가' },
      {
        trait: 4,
        support: [1, 7],
        label: '오랫동안 기억하고 싶은 아름다운 순간',
      },
      { trait: 2, support: [0, 6], label: '이전에는 몰랐던 흥미로운 사실' },
      { trait: 7, support: [1, 4], label: '함께 경험한 재미있는 이야기' },
    ],
  },
  {
    prompt: '어떤 초대장이 가장 궁금한가요?',
    options: [
      { trait: 0, support: [1, 6], label: '아무도 모르는 목적지로의 초대' },
      { trait: 6, support: [5, 2], label: '제한 시간 안에 해결하는 비밀 미션' },
      { trait: 5, support: [0, 7], label: '한 번도 해본 적 없는 신체적 도전' },
      { trait: 1, support: [3, 7], label: '다른 세계의 인물이 되어보는 하루' },
    ],
  },

  {
    prompt: '동네 축제에 왔어요. 어디부터 가볼까요?',
    options: [
      { trait: 5, support: [7, 3], label: '즉석에서 안무를 배워 함께 춤추기' },
      {
        trait: 7,
        support: [3, 4],
        label: '작가와 이야기하며 수공예품 구경하기',
      },
      {
        trait: 2,
        support: [6, 4],
        label: '옛 사진을 보며 동네의 변화 알아보기',
      },
      {
        trait: 4,
        support: [1, 2],
        label: '악기 소리에 귀 기울이며 공연 즐기기',
      },
    ],
  },
  {
    prompt: '친구가 여행 사진을 보내왔어요. 가장 하고 싶은 건?',
    options: [
      {
        trait: 6,
        support: [2, 0],
        label: '간판과 풍경을 보고 어디인지 맞히기',
      },
      { trait: 3, support: [4, 7], label: '사진으로 친구에게 줄 엽서 만들기' },
      {
        trait: 7,
        support: [5, 0],
        label: '친구에게 여행 중 가장 신났던 일 물어보기',
      },
      { trait: 0, support: [5, 4], label: '사진 속 전망대까지 걸어갈 길 찾기' },
    ],
  },
  {
    prompt: '주말에 새로운 요리를 해봐요. 어떤 과정이 가장 재밌을까요?',
    options: [
      {
        trait: 2,
        support: [0, 6],
        label: '조리법에 따라 맛이 달라지는 이유 알아보기',
      },
      { trait: 5, support: [3, 7], label: '친구와 시간 안에 한 상 차리기' },
      {
        trait: 3,
        support: [1, 7],
        label: '친구를 떠올리며 나만의 메뉴 만들기',
      },
      { trait: 6, support: [2, 5], label: '맛만 보고 비밀 양념 맞히기' },
    ],
  },
  {
    prompt: '저녁 시간이 한 시간 남았어요. 뭘 하고 싶나요?',
    options: [
      { trait: 7, support: [0, 3], label: '친구와 다음 나들이 코스 짜기' },
      { trait: 4, support: [1, 7], label: '친구가 추천한 음악을 들으며 쉬기' },
      {
        trait: 1,
        support: [3, 4],
        label: '좋아하는 영화의 다른 결말 상상하기',
      },
      {
        trait: 5,
        support: [6, 7],
        label: '친구와 보드게임 최고 기록에 도전하기',
      },
    ],
  },
] as const;

export const preferences = [
  {
    name: '새로움',
    descriptions: [
      '익숙한 것에 작은 변화를 주는 걸 좋아해요.',
      '예상하지 못한 새로운 경험도 반가워해요.',
    ],
    prompt: '새로운 경험을 선택할 때 어느 쪽에 가까운가요?',
    options: [
      '좋아하는 것에서 조금만 벗어나고 싶다',
      '완전히 예상하지 못한 것도 좋다',
    ],
  },
  {
    name: '계획성',
    descriptions: [
      '하루를 어떻게 보낼지 미리 계획해요.',
      '도착해서 그때그때 마음 가는 대로 정해요.',
    ],
    prompt: '하루의 목적지만 정해졌다면?',
    options: [
      '어떻게 보낼지 미리 알고 싶다',
      '도착해서 무엇이든 결정하고 싶다',
    ],
  },
  {
    name: '활동성',
    descriptions: [
      '차분히 관찰하거나 생각할 때 더 잘 몰입해요.',
      '몸을 움직이며 직접 해 볼 때 더 잘 몰입해요.',
    ],
    prompt: '어떤 활동을 할 때 더 몰입하나요?',
    options: ['가만히 관찰하거나 생각하는 활동', '움직이고 직접 체험하는 활동'],
  },
  {
    name: '몰입 방식',
    descriptions: [
      '목표를 정하지 않고 자유롭게 즐기는 걸 좋아해요.',
      '미션을 하나씩 해낼 때 뿌듯해요.',
    ],
    prompt: '새로운 하루를 즐기는 가장 좋은 방법은?',
    options: [
      '정해진 목표 없이 자유롭게 즐기기',
      '미션과 목표를 하나씩 달성하기',
    ],
  },
] as const;

export const originalCount = 8;
export function isLegacy(answers: readonly number[]) {
  return answers.length === originalCount + preferences.length;
}

// 보조 성향이 같으면 그 성향에 2점, 다르면 각각 1점.
type Choice = (typeof interests)[number]['options'][number];
function points(choice: Choice, index: number) {
  return choice.trait === index
    ? 3
    : choice.support.filter((t) => t === index).length;
}

const maxima = traits.map((_, i) =>
  interests.reduce(
    (sum, q) => sum + Math.max(...q.options.map((o) => points(o, i))),
    0,
  ),
);
const original = interests.slice(0, originalCount);

export function rankTraits(answers: readonly number[]) {
  const legacy = isLegacy(answers);
  const items = legacy ? original : interests;
  const picks = items.map((q, i) => q.options[answers[i]]);
  return traits
    .map((trait, index) => {
      const weights = picks.map((o) =>
        legacy ? Number(o.trait === index) : points(o, index),
      );
      const count = weights.reduce<number>((sum, w) => sum + w, 0);
      const maximum = legacy
        ? original.filter((q) => q.options.some((o) => o.trait === index))
            .length
        : maxima[index];
      const primary = picks.filter((o) => o.trait === index).length;
      const last = weights.lastIndexOf(legacy ? 1 : 3);
      return {
        ...trait,
        count,
        maximum,
        ratio: count / maximum,
        primary,
        last,
        latest: weights.map(Boolean).lastIndexOf(true),
      };
    })
    .sort(
      (a, b) =>
        b.count * a.maximum - a.count * b.maximum ||
        b.primary - a.primary ||
        b.last - a.last ||
        b.latest - a.latest,
    );
}

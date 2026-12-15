import { interests, rankTraits } from '../personality/questions';
import { catalog } from './catalog';
import {
  occasions,
  type Occasion,
  toExperience,
} from '../../app/explore/occasions';
import { events, type Filters } from './filters';
import type { Experience } from '@/types/experience';

function isIndoor(venue: (typeof catalog)[number]['venue']) {
  return (
    venue === 'home' ||
    venue === 'book' ||
    venue === 'museum' ||
    venue === 'studio'
  );
}
const missions = {
  탐험가: [
    '처음 눈에 띈 곳에서 시작해요.',
    '오늘 처음 발견한 것을 하나 기록해요.',
  ],
  몽상가: [
    '오늘의 장면에 어울리는 주인공을 떠올려요.',
    '이 순간이 영화라면 어떤 제목을 붙일까요?',
  ],
  연구자: [
    '궁금한 점 하나를 메모해요.',
    '새로 알게 된 사실을 한 줄로 정리해요.',
  ],
  창작자: [
    '마음에 드는 색이나 단어를 하나 골라요.',
    '오늘 본 장면을 떠올리며 작은 그림이나 짧은 글을 남겨요.',
  ],
  감상가: [
    '잠깐 멈춰 주변의 소리에 귀 기울여요.',
    '가장 오래 기억하고 싶은 순간을 골라요.',
  ],
  도전가: [
    '처음 10분은 알림을 끄고 집중해요.',
    '한 번 더 해 보고 싶은 부분을 다시 시도해요.',
  ],
  추리자: [
    '시작 전에 어떤 결과가 나올지 예상해요.',
    '예상과 달랐던 점과 그 이유를 찾아요.',
  ],
  교류자: [
    '이 경험을 소개하고 싶은 사람을 떠올려요.',
    '친한 사람에게 오늘의 발견을 한 줄로 전해요.',
  ],
};
const occasionMatch: Record<
  Occasion['id'],
  [Filters['event'], Filters['companion']]
> = {
  awards: ['연말 모임', 'friends'],
  tree: ['크리스마스', 'partner'],
  cake: ['생일', 'family'],
  moon: ['생일', 'alone'],
  sun: ['새해', 'alone'],
  letter: ['졸업식', 'friends'],
  record: ['기념일', 'partner'],
  flower: ['봄나들이', 'family'],
};
function suitsPlace(indoor: boolean, f: Filters) {
  if (f.place !== 'random') return indoor === (f.place === 'indoor');
  return indoor || (f.weather !== 'rain' && f.weather !== 'snow');
}
const weatherTips = {
  sun: '햇살이 드는 곳에서 오늘의 색 하나를 골라요.',
  cloud: '흐린 날의 부드러운 빛을 사진으로 남겨요.',
  rain: '잠깐 빗소리에 귀를 기울여요.',
  snow: '따뜻한 곳에서 눈 내리는 풍경을 한 문장으로 남겨요.',
};
export function recommend(
  filters: Filters,
  answers: number[] | null,
  seen: string[],
  saved: Experience[],
) {
  const personal = filters.match !== 'random';
  const profile = personal && answers ? rankTraits(answers) : null;
  const [first, second] =
    profile?.map((t) => t.name) ?? (personal ? [filters.trait] : []);
  const prefs = personal ? answers?.slice(interests.length) : undefined;
  const event = filters.event;
  const special = occasions.filter((item) => {
    const [day, who] = occasionMatch[item.id];
    return (
      event === day &&
      (filters.companion === 'random' || filters.companion === who) &&
      (filters.duration === 'short' || filters.duration === 'random') &&
      filters.budget !== 'high' &&
      suitsPlace(item.id !== 'flower', filters)
    );
  });
  const pool = catalog.filter(
    (a) =>
      (filters.duration === 'random' || filters.duration === a.duration) &&
      suitsPlace(isIndoor(a.venue), filters) &&
      (filters.budget === 'random' ||
        (filters.budget === 'low'
          ? a.estimatedCost <= 10000
          : a.estimatedCost > 10000)) &&
      (filters.companion === 'random' ||
        !a.company ||
        a.company === filters.companion ||
        (a.company === 'group' && filters.companion !== 'alone')),
  );
  const total = special.length + pool.length;
  if (!total) return null;
  const remaining = total - (seen.length % total) - 1;
  const viewed = seen.length >= total ? seen.slice(-1) : seen;
  const occasion = special.find((o) => !viewed.includes(o.title));
  if (occasion) {
    const experience = toExperience(occasion);
    return { experience, free: false, remaining, total };
  }
  const fresh = pool.filter((a) => !viewed.includes(a.title));
  const options = fresh.length ? fresh : pool;
  const previous = catalog.find((x) => x.title === seen.at(-1))?.primary;
  const scored = options
    .map((a) => {
      const style =
        prefs?.filter((v, i) => Number(a.style[i]) === v).length ?? 0;
      const affinity = first
        ? (a.primary === first ? 40 : a.secondary === first ? 20 : 0) +
          (a.secondary === second ? 25 : a.primary === second ? 15 : 0) +
          style * 5 +
          (saved.some((s) => s.title === a.title) ? 0 : 10) +
          (a.primary !== previous ? 5 : 0)
        : 0;
      const novelty =
        filters.novelty === 'random'
          ? 0
          : (filters.novelty - 50) * (a.style[0] === '1' ? 1 : -1);
      const weather =
        filters.weather === 'sun' && !isIndoor(a.venue)
          ? 25
          : filters.weather === 'cloud' && isIndoor(a.venue)
            ? 12
            : 0;
      const score =
        affinity * (filters.match === 'mixed' ? 0.45 : 1) +
        novelty +
        weather +
        Math.random() * (filters.match === 'mixed' ? 60 : 8);
      return { a, score };
    })
    .sort((x, y) => y.score - x.score);
  if (!scored.length) return null;
  const { a } = scored[0];
  const lead = first === a.secondary ? first : a.primary;
  const accent =
    second && second !== lead
      ? second
      : lead === a.primary
        ? a.secondary
        : a.primary;
  const free = prefs?.[3] === 0;
  const description = [
    event === 'random' ? '' : event,
    isIndoor(a.venue) ? '실내' : '야외',
    lead + ' × ' + accent,
  ]
    .filter(Boolean)
    .join(' · ');
  const experience: Experience = {
    id: [
      a.title,
      lead,
      accent,
      filters.companion,
      free,
      event,
      filters.weather,
    ].join('/'),
    title: a.title,
    description,
    duration: a.duration,
    minutes: a.minutes,
    estimatedCost: a.estimatedCost,
    quests: [
      event === 'random' ? '' : events[event],
      ...(a.steps ?? [missions[lead][0]]),
      filters.weather === 'random' ? '' : weatherTips[filters.weather],
      a.steps || filters.companion === 'random'
        ? ''
        : {
            alone: '혼자만의 속도로, 가장 끌리는 부분에 시간을 더 써요.',
            friends: '친구들과 각자 가장 재미있던 순간을 하나씩 나눠요.',
            partner: '서로의 베스트 장면을 맞혀 봐요.',
            family: '가족이 돌아가며 다음에 하고 싶은 일을 골라요.',
          }[filters.companion],
      a.steps ? '' : missions[accent][1],
    ].filter(Boolean),
  };
  return {
    experience,
    free,
    remaining,
    total,
  };
}

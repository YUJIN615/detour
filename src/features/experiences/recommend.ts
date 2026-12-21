import { preferences, rankTraits } from '../personality/questions';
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
  const prefs = personal ? answers?.slice(-preferences.length) : undefined;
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
      // 기존 도감 기록과 같은 ID를 유지해요.
      lead === '탐구자' ? '연구자' : lead,
      accent === '탐구자' ? '연구자' : accent,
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
    quests: [...a.steps],
    ...(event === 'random' ? {} : { eventTip: events[event] }),
  };
  return {
    experience,
    free,
    remaining,
    total,
  };
}

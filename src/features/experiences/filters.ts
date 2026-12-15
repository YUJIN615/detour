import type { PlanContext } from '@/types/experience';
import type { traits } from '../personality/questions';

export const events = {
  기념일: '처음 이 날을 기념하게 된 이야기를 한 줄로 남겨요.',
  생일: '생일 주인공의 올해 소원 하나를 담은 사진을 찍어요.',
  크리스마스: '오늘의 장면을 크리스마스 카드로 만들어 고마운 사람에게 보내요.',
  '연말 모임':
    '올해 가장 많이 웃었던 순간을 떠올리고 한 해를 대표할 별명을 지어요.',
  새해: '새해에 다시 해 보고 싶은 경험을 달력에 적어요.',
  졸업식: '졸업 후에도 기억하고 싶은 장면에 짧은 축하 문구를 붙여요.',
  봄나들이: '오늘 발견한 봄의 색 세 가지를 사진으로 남겨요.',
};
export type Filters = PlanContext & {
  match: 'random' | 'mixed' | 'close';
  trait?: (typeof traits)[number]['name'];
  place: 'random' | 'indoor' | 'outdoor';
  novelty: 'random' | number;
  budget: 'random' | 'low' | 'high';
  weather: 'random' | 'sun' | 'cloud' | 'rain' | 'snow';
  event: 'random' | keyof typeof events;
};
export const optional = {
  place: 'random',
  novelty: 'random',
  budget: 'random',
  weather: 'random',
  event: 'random',
} as const;

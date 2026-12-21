export type Duration = 'short' | 'half' | 'day';
export type Companion = 'alone' | 'friends' | 'partner' | 'family';

export interface Experience {
  id: string;
  title: string;
  description: string;
  duration: Duration;
  minutes: number;
  estimatedCost: number;
  quests: string[];
  eventTip?: string;
  // 우연에 맡기기에서 저장한 활동: 단계를 하나씩 공개해요.
  mystery?: boolean;
}

export interface PlanContext {
  duration: Duration | 'random';
  companion: Companion | 'random';
}

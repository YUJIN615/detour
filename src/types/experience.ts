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
}

export interface PlanContext {
  duration: Duration | 'random';
  companion: Companion | 'random';
}

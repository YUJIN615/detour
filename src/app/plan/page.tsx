import type { Metadata } from 'next';
import { Planner } from '@/features/experiences/planner';

export const metadata: Metadata = { title: '나만의 하루 만들기' };
export default function PlanPage() {
  return <Planner />;
}

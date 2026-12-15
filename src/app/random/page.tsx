import type { Metadata } from 'next';
import { Planner } from '@/features/experiences/planner';

export const metadata: Metadata = { title: '우연에 맡기기' };
export default function RandomPage() {
  return <Planner random />;
}

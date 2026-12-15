import type { Metadata } from 'next';
import { PersonalityQuiz } from '@/features/personality/quiz';

export const metadata: Metadata = { title: '탐험 성향 테스트' };

export default function ProfilePage() {
  return <PersonalityQuiz />;
}

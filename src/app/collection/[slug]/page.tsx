import type { Metadata } from 'next';
import { Entry } from '@/features/experiences/entry';

export const metadata: Metadata = { title: '활동 기록' };
export default async function EntryPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  return <Entry key={slug} slug={slug} />;
}

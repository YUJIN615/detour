import type { Metadata } from 'next';
import { Collection } from '@/features/experiences/collection';

export const metadata: Metadata = { title: '경험 도감' };
export default function CollectionPage() {
  return <Collection />;
}

import type { Metadata } from 'next';
import { Explore } from './explore';

export const metadata: Metadata = { title: '탐색' };
export default function ExplorePage() {
  return <Explore />;
}

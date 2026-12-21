import type { Metadata, Viewport } from 'next';
import { AppShell } from '@/components/app-shell';
import './globals.css';

export const metadata: Metadata = {
  title: {
    default: 'DETOUR — 익숙한 하루에서, 조금 다른 길로.',
    template: '%s | DETOUR',
  },
  description:
    '멀리 떠나지 않아도 괜찮아요. 내 성향과 오늘의 기분에 맞는, 일상 속 작은 모험을 발견하세요.',
  applicationName: 'DETOUR',
};

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  viewportFit: 'cover',
  themeColor: '#f6f4eb',
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="ko">
      <body>
        <AppShell>{children}</AppShell>
      </body>
    </html>
  );
}

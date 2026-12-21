'use client';

import Link from 'next/link';
import { useEffect } from 'react';
import { usePathname } from 'next/navigation';
import { BookOpen, Compass, Home, UserRound } from 'lucide-react';
import { runIdMigration } from '@/features/experiences/journal';

const navigation = [
  { href: '/', label: '홈', icon: Home },
  { href: '/explore', label: '탐색', icon: Compass },
  { href: '/collection', label: '경험 도감', icon: BookOpen },
  { href: '/profile', label: 'MY', icon: UserRound },
];

export function AppShell({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  useEffect(() => {
    try {
      runIdMigration();
    } catch {
      // 브라우저 저장소를 쓸 수 없으면 조용히 넘어가요.
    }
  }, []);
  const activePath = pathname.startsWith('/collection/')
    ? '/collection'
    : pathname;
  return (
    <div className="app-shell">
      <a className="skip-link" href="#main">
        본문으로 바로가기
      </a>
      <header className="site-header">
        <Link href="/" className="brand mono" aria-label="DETOUR 홈">
          DETOUR
        </Link>
        <Link
          href="/profile"
          className="header-profile"
          aria-label="마이페이지"
        >
          <UserRound size={16} strokeWidth={1.8} aria-hidden="true" />
        </Link>
      </header>
      <main id="main">{children}</main>
      <nav className="bottom-nav" aria-label="주요 메뉴">
        {navigation.map(({ href, label, icon: Icon }) => (
          <Link
            key={href}
            href={href}
            className={activePath === href ? 'nav-item active' : 'nav-item'}
            aria-current={activePath === href ? 'page' : undefined}
          >
            <Icon size={20} strokeWidth={1.7} aria-hidden="true" />
            <span>{label}</span>
          </Link>
        ))}
      </nav>
    </div>
  );
}

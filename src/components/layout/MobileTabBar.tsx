'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Home, FolderOpen, Wrench, ScanLine, User } from 'lucide-react';
import type { LucideIcon } from 'lucide-react';

type TabIconName = 'home' | 'files' | 'tools' | 'scanner' | 'profile';

const TAB_ICONS: Record<TabIconName, LucideIcon> = {
  home: Home,
  files: FolderOpen,
  tools: Wrench,
  scanner: ScanLine,
  profile: User,
};

const SIDE_TABS = [
  { href: '/', label: 'Home', icon: 'home' as const, match: (path: string) => path === '/' },
  { href: '/files', label: 'Files', icon: 'files' as const, match: (path: string) => path.startsWith('/files') },
  { href: '/tools', label: 'Tools', icon: 'tools' as const, match: (path: string) => path.startsWith('/tools') },
  { href: '/profile', label: 'Profile', icon: 'profile' as const, match: (path: string) => path.startsWith('/profile') },
];

const FAB_SIZE = 58;

function TabLink({
  href,
  label,
  icon,
  active,
}: {
  href: string;
  label: string;
  icon: TabIconName;
  active: boolean;
}) {
  const Icon = TAB_ICONS[icon];

  return (
    <Link href={href} className="flex min-h-12 flex-1 flex-col items-center gap-0.5 pb-1 pt-1">
      <Icon size={22} className={active ? 'text-[var(--primary)]' : 'text-slate-600'} aria-hidden />
      <span
        className={[
          'text-[11px]',
          active ? 'font-semibold text-[var(--primary)]' : 'font-medium text-slate-600',
        ].join(' ')}
      >
        {label}
      </span>
    </Link>
  );
}

export function MobileTabBar() {
  const pathname = usePathname();
  const scannerActive = pathname.startsWith('/scanner');
  const leftTabs = SIDE_TABS.slice(0, 2);
  const rightTabs = SIDE_TABS.slice(2);

  return (
    <nav
      className="fixed inset-x-0 bottom-0 z-50 border-t border-[var(--border)] bg-white pb-[max(env(safe-area-inset-bottom),8px)] pt-2 lg:hidden"
      aria-label="Mobile navigation"
    >
      <div className="relative mx-auto flex max-w-lg items-end">
        {leftTabs.map(tab => (
          <TabLink
            key={tab.href}
            href={tab.href}
            label={tab.label}
            icon={tab.icon}
            active={tab.match(pathname)}
          />
        ))}

        <div className="flex flex-1 justify-center" style={{ minWidth: FAB_SIZE + 24 }} aria-hidden />

        {rightTabs.map(tab => (
          <TabLink
            key={tab.href}
            href={tab.href}
            label={tab.label}
            icon={tab.icon}
            active={tab.match(pathname)}
          />
        ))}

        <div className="pointer-events-none absolute inset-x-0 bottom-[max(env(safe-area-inset-bottom),8px)] flex flex-col items-center">
          <Link
            href="/scanner"
            className={[
              'pointer-events-auto -mt-7 flex items-center justify-center rounded-2xl border-4 border-white shadow-lg shadow-indigo-200/70 transition active:scale-95',
              scannerActive ? 'bg-[var(--primary-dark)]' : 'bg-[var(--primary)]',
            ].join(' ')}
            style={{ width: FAB_SIZE, height: FAB_SIZE }}
            aria-label="Scan document"
          >
            <ScanLine size={28} color="#ffffff" aria-hidden />
          </Link>
          <span
            className={[
              'pointer-events-none mt-1 text-[11px]',
              scannerActive ? 'font-semibold text-[var(--primary)]' : 'font-medium text-slate-600',
            ].join(' ')}
          >
            Scan
          </span>
        </div>
      </div>
    </nav>
  );
}

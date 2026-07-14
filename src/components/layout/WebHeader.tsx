'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useEffect, useRef, useState } from 'react';
import { ChevronDown, Files, Menu, ScanLine, User, X } from 'lucide-react';
import { AppLogo } from '@/components/icons/AppLogo';
import { ToolIcon } from '@/components/icons/ToolIcon';
import { ALL_TOOLS, CONVERT_TOOLS, PRIMARY_NAV_TOOLS } from '@/lib/tools';
import type { ToolId } from '@/lib/tools';

function NavDropdown({
  label,
  items,
  active,
}: {
  label: string;
  items: { title: string; href: string; toolId?: ToolId }[];
  active?: boolean;
}) {
  const [open, setOpen] = useState(false);
  const closeTimer = useRef<ReturnType<typeof setTimeout> | null>(null);

  const show = () => {
    if (closeTimer.current) {
      clearTimeout(closeTimer.current);
      closeTimer.current = null;
    }
    setOpen(true);
  };

  const hide = () => {
    closeTimer.current = setTimeout(() => setOpen(false), 120);
  };

  useEffect(() => {
    return () => {
      if (closeTimer.current) clearTimeout(closeTimer.current);
    };
  }, []);

  return (
    <div className="relative" onMouseEnter={show} onMouseLeave={hide}>
      <button
        type="button"
        className={['header-nav-link', active || open ? 'is-active' : ''].join(' ')}
        aria-expanded={open}
        aria-haspopup="true"
      >
        {label}
        <ChevronDown
          size={14}
          className={`opacity-50 transition ${open ? 'rotate-180' : ''}`}
          aria-hidden
        />
      </button>

      <div
        className={[
          'absolute left-0 top-full z-50 pt-2 transition-all duration-200',
          open ? 'visible translate-y-0 opacity-100' : 'invisible -translate-y-1 opacity-0 pointer-events-none',
        ].join(' ')}
      >
        <div className="w-[min(100vw-2rem,300px)] rounded-xl border border-[var(--border)] bg-white p-2 shadow-[var(--shadow-lg)]">
          <p className="px-3 pb-1 pt-2 text-[10px] font-bold uppercase tracking-widest text-[var(--text-secondary)]">
            {label}
          </p>
          <div className="max-h-[min(60vh,360px)] overflow-y-auto">
            {items.map(item => (
              <Link
                key={item.href}
                href={item.href}
                className="flex items-center gap-3 rounded-lg border-l-2 border-transparent px-3 py-2.5 text-sm font-medium text-[var(--text)] transition hover:border-[var(--primary)] hover:bg-[var(--primary-tint)] hover:text-[var(--primary)]"
              >
                {item.toolId ? (
                  <span className="tool-card__icon h-7 w-7 shrink-0">
                    <ToolIcon toolId={item.toolId} size={16} />
                  </span>
                ) : (
                  <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-md bg-[var(--surface-alt)] text-[10px] font-bold text-[var(--primary)]">
                    {item.title.charAt(0)}
                  </span>
                )}
                {item.title}
              </Link>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

function navLinkClass(active: boolean) {
  return ['header-nav-link', active ? 'is-active' : ''].filter(Boolean).join(' ');
}

function mobileNavLinkClass(active: boolean) {
  return ['header-mobile-link rounded-lg px-3 py-2.5 text-sm font-semibold', active ? 'is-active' : '']
    .filter(Boolean)
    .join(' ');
}

const CONVERT_ITEMS = CONVERT_TOOLS.map(tool => ({
  title: tool.title,
  href: tool.href,
  toolId: tool.id,
}));

const ALL_TOOL_ITEMS = ALL_TOOLS.map(tool => ({
  title: tool.title,
  href: tool.id === 'scanToPdf' ? '/scanner' : tool.href,
  toolId: tool.id,
}));

export function WebHeader() {
  const pathname = usePathname();
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    setMenuOpen(false);
  }, [pathname]);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const convertActive = CONVERT_TOOLS.some(tool => pathname === tool.href);
  const toolsActive =
    pathname.startsWith('/tools') && !PRIMARY_NAV_TOOLS.some(tool => pathname === tool.href);

  return (
    <header
      className={[
        'site-header sticky top-0 z-50 transition-[box-shadow,background,border-color] duration-300',
        scrolled ? 'is-scrolled' : '',
      ].join(' ')}
    >
      <div className="mx-auto flex h-16 max-w-7xl items-center gap-4 px-4 sm:h-[68px] sm:px-6 lg:px-8">
        <Link href="/" className="group shrink-0">
          <AppLogo size="md" variant="header" />
        </Link>

        <nav className="header-nav-pill hidden min-w-0 flex-1 items-center justify-center gap-0.5 xl:flex">
          <Link href="/" className={navLinkClass(pathname === '/')}>
            Home
          </Link>
          {PRIMARY_NAV_TOOLS.map(tool => (
            <Link key={tool.id} href={tool.href} className={navLinkClass(pathname === tool.href)}>
              {tool.title}
            </Link>
          ))}
          <NavDropdown label="Convert" items={CONVERT_ITEMS} active={convertActive} />
          <NavDropdown label="All Tools" items={ALL_TOOL_ITEMS} active={toolsActive} />
          <Link href="/about" className={navLinkClass(pathname === '/about')}>
            About
          </Link>
        </nav>

        <div className="ml-auto flex items-center gap-2 sm:gap-2.5">
          <Link
            href="/files"
            className="header-icon-btn hidden lg:inline-flex"
            aria-label="Files"
          >
            <Files size={18} aria-hidden />
          </Link>

          <Link href="/scanner" className="header-cta hidden sm:inline-flex">
            <ScanLine size={16} aria-hidden />
            Scan
          </Link>

          <ProfileAvatarLink active={pathname === '/profile'} />

          <div className="xl:hidden">
            <button
              type="button"
              className="header-icon-btn"
              aria-label={menuOpen ? 'Close menu' : 'Open menu'}
              aria-expanded={menuOpen}
              onClick={() => setMenuOpen(value => !value)}
            >
              {menuOpen ? <X size={20} aria-hidden /> : <Menu size={20} aria-hidden />}
            </button>
          </div>
        </div>
      </div>

      {menuOpen && (
        <div className="border-t border-[var(--border)] bg-white px-4 py-4 shadow-lg xl:hidden">
          <nav className="flex flex-col gap-1">
            <Link
              href="/scanner"
              className="header-cta mb-2 inline-flex w-full justify-center"
              onClick={() => setMenuOpen(false)}
            >
              <ScanLine size={16} aria-hidden />
              Scan to PDF
            </Link>

            <Link href="/" className={mobileNavLinkClass(pathname === '/')}>
              Home
            </Link>
            <Link href="/files" className={mobileNavLinkClass(pathname.startsWith('/files'))}>
              Files
            </Link>

            {PRIMARY_NAV_TOOLS.map(tool => (
              <Link
                key={tool.id}
                href={tool.href}
                className={mobileNavLinkClass(pathname === tool.href)}
              >
                {tool.title}
              </Link>
            ))}

            <p className="px-3 pt-4 text-[10px] font-bold uppercase tracking-widest text-[var(--text-secondary)]">
              Convert
            </p>
            {CONVERT_TOOLS.map(tool => (
              <Link
                key={tool.id}
                href={tool.href}
                className="header-mobile-sub-link flex items-center gap-3 rounded-lg px-3 py-2 text-sm"
                onClick={() => setMenuOpen(false)}
              >
                <span className="tool-card__icon h-6 w-6">
                  <ToolIcon toolId={tool.id} size={14} />
                </span>
                {tool.title}
              </Link>
            ))}

            <p className="px-3 pt-4 text-[10px] font-bold uppercase tracking-widest text-[var(--text-secondary)]">
              All Tools
            </p>
            {ALL_TOOLS.map(tool => (
              <Link
                key={tool.id}
                href={tool.id === 'scanToPdf' ? '/scanner' : tool.href}
                className="header-mobile-sub-link flex items-center gap-3 rounded-lg px-3 py-2 text-sm"
                onClick={() => setMenuOpen(false)}
              >
                <span className="tool-card__icon h-6 w-6">
                  <ToolIcon toolId={tool.id} size={14} />
                </span>
                {tool.title}
              </Link>
            ))}

            <Link href="/about" className={mobileNavLinkClass(pathname === '/about')}>
              About
            </Link>
          </nav>
        </div>
      )}
    </header>
  );
}

function ProfileAvatarLink({ active, className = '' }: { active: boolean; className?: string }) {
  return (
    <Link
      href="/profile"
      className={[
        'header-icon-btn',
        active ? 'is-active' : '',
        className,
      ].join(' ')}
      aria-label="Profile"
      aria-current={active ? 'page' : undefined}
    >
      <User size={18} aria-hidden />
    </Link>
  );
}
